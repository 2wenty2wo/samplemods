import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { git } from './publish-repairs.js';
import { releaseRepair } from './release-repair.js';

const repo = 'maker/projects';
const base = `https://github.com/${repo}/releases`;
const api = `https://api.github.com/repos/${repo}`;
const info = { id: 42, full_name: repo, private: false, archived: false, disabled: false };
const entry = { record: { repo, release_prefix: 'Echo-box-v' } };
const tag = 'echo_box-V1.10.0';
const url = `${base}/tag/${tag}`;
const name = 'EchoBox-1.10.0-mpc.zip';
const asset = { name, state: 'uploaded', size: 123, browser_download_url: `${base}/download/${tag}/${name}` };
const cached = (tag, day = 1) => ({ tag, published_at: `2026-01-0${day}T00:00:00Z`, prerelease: false, html_url: `${base}/tag/${tag}` });
const release = (tag_name, day) => ({ ...cached(tag_name, day), tag_name, draft: false, assets: [asset] });
const meta = { database_id: 42, full_name: repo, archived: false, releases: [cached(tag, 2)] };
const old = { ...meta, releases: [cached('Echo-box-v1.9.0')] };

function history(t, ...snapshots) {
	const root = mkdtempSync(join(tmpdir(), 'release-repair-'));
	t.after(() => rmSync(root, { recursive: true, force: true }));
	mkdirSync(join(root, 'data'));
	git(root, 'init', '-q');
	for (const snapshot of [...snapshots, meta]) {
		writeFileSync(join(root, 'data/github.json'), JSON.stringify({ [repo]: snapshot }));
		git(root, 'add', 'data/github.json');
		git(root, '-c', 'user.name=test', '-c', 'user.email=test@example.org', 'commit', '-qm', 'snapshot');
	}
	return root;
}

function live(releases = [release(tag, 2)], repository = info, signature = 'PK\x03\x04') {
	return async (target, options) => {
		assert.ok(options.signal instanceof AbortSignal);
		assert.equal(options.credentials, 'omit');
		if (releases.some(row => row.assets?.some(file => file.browser_download_url === target))) {
			assert.equal(options.headers.Range, 'bytes=0-3');
			return new Response(signature, { status: 206 });
		}
		assert.equal(options.redirect, 'error');
		assert.ok(!options.headers?.Authorization);
		if (target === api) return Response.json(repository);
		assert.equal(target, `${api}/releases?per_page=100`);
		return Response.json(releases);
	};
}

test('repairs a named channel only after verifying the public product ZIP', async t => {
	const root = history(t, old, { ...meta, releases: [] });
	assert.deepEqual(await releaseRepair(root, entry, meta, live()), { prefix: 'echo_box-V', url });
});

test('requires uninterrupted same-repository history and a stable whole channel', async t => {
	for (const snapshots of [[], [old, { ...meta, database_id: 99 }], [old, { ...meta, full_name: 'maker/other' }],
		[{ ...old, releases: [{ ...old.releases[0], prerelease: true }] }],
		[{ ...old, releases: [cached('Echo-box-v1.9.1-beta')] }]]) {
		assert.equal(await releaseRepair(history(t, ...snapshots), entry, meta, live()), null);
	}
	for (const release_prefix of ['Echo-', 'Echo-box-v1.9.0', 'v']) {
		assert.equal(await releaseRepair(history(t, old), { record: { repo, release_prefix } }, meta, live()), null);
	}
});

test('requires active public repository identity and a complete public release page', async t => {
	const root = history(t, old);
	for (const change of [{ id: 1 }, { private: true }, { visibility: 'internal' }, { archived: true },
		{ disabled: true }, { full_name: 'maker/other' }]) {
		assert.equal(await releaseRepair(root, entry, meta, live(undefined, { ...info, ...change })), null);
	}
	assert.equal(await releaseRepair(root, entry, meta, async () => new Response('', { status: 403 })), null);
	assert.equal(await releaseRepair(root, entry, meta, live(Array(100).fill(release(tag)))), null);
	assert.equal(await releaseRepair(root, entry, meta, live([])), null);
});

test('rejects old, competing, unsupported and partially matched channels anywhere on the page', async t => {
	const root = history(t, old);
	for (const other of ['Echo-box-v1.8.0', 'ECHO-BOX-v1.8.0', 'echo_box-VPro-1.0.0', 'echo_box-V2.0.0-rc',
		'EchoBox-v2.0.0-test', 'echo_box-V01.0.0', 'echo_box-V1.11.0']) {
		assert.equal(await releaseRepair(root, entry, meta, live([release(tag, 2), release(other)])), null, other);
	}
	for (const change of [{ draft: true }, { prerelease: true }, { html_url: 'https://example.org/' }]) {
		assert.equal(await releaseRepair(root, entry, meta, live([{ ...release(tag, 2), ...change }])), null);
	}
	const newer = { ...old, releases: [cached('Echo-box-v1.11.0')] };
	assert.equal(await releaseRepair(history(t, newer), entry, meta, live()), null);
});

test('agrees with newest published build selection and the ten-release enrichment window', async t => {
	const root = history(t, old);
	const previous = 'echo_box-V1.8.0';
	const releases = [release(previous), release(tag, 2), release('other-v3.0.0')];
	const current = { ...meta, releases: [cached(previous), cached(tag, 2)] };
	assert.deepEqual(await releaseRepair(root, entry, current, live(releases)), { prefix: 'echo_box-V', url });
	for (const cachedRows of [[], [cached(previous, 3), cached(tag, 2)], [cached('echo_box-VPro-1.0.0'), cached(tag, 2)],
		[{ ...cached(tag), prerelease: true }], [cached(tag), ...old.releases]]) {
		assert.equal(await releaseRepair(root, entry, { ...meta, releases: cachedRows }, live()), null);
	}
	const others = Array.from({ length: 10 }, (_, i) => release(`other-v1.0.${i}`));
	assert.equal(await releaseRepair(root, entry, meta, live([...others, release(tag, 2)])), null);
});

test('requires one uploaded, canonical product ZIP with a real signature', async t => {
	const root = history(t, old);
	for (const assets of [[], [asset, asset], ...[{ name: 'Other-1.10.0.zip' }, { name: 'EchoBox-1.9.0.zip' },
		{ state: 'new' }, { size: 0 }, { browser_download_url: 'https://example.org/' }].map(change => [{ ...asset, ...change }])]) {
		assert.equal(await releaseRepair(root, entry, meta, live([{ ...release(tag, 2), assets }])), null);
	}
	assert.equal(await releaseRepair(root, entry, meta, live(undefined, info, 'html')), null);
});

test('allows a whole slash channel before v but never a pin or a partial name', async t => {
	const source = { ...old, releases: [cached('Echo-Box/v1.9.0')] };
	const root = history(t, source);
	const record = { repo, release_prefix: 'Echo-Box/' };
	assert.deepEqual(await releaseRepair(root, { record }, meta, live()), { prefix: 'echo_box-V', url });
	assert.equal(await releaseRepair(root, { record: { ...record, downloads: [] } }, meta, live()), null);
	assert.equal(await releaseRepair(root, { record }, { ...meta, database_id: 0 }, live()), null);
});

test('an undated historical release cannot hide a downgrade from v3 to v2', async t => {
	const root = history(t, { ...old, releases: [
		cached('Echo-box-v1.0.0', 1),
		{ ...cached('Echo-box-v1.1.0'), published_at: null },
		{ ...cached('Echo-box-v1.2.0'), published_at: 'unknown' },
		cached('Echo-box-v3.0.0', 3)
	] });
	const next = 'echo_box-V2.0.0';
	const zip = 'EchoBox-2.0.0-mpc.zip';
	const download = `${base}/download/${next}/${zip}`;
	const current = { ...meta, releases: [cached(next, 4)] };
	const fetcher = live([{ ...release(next, 4), assets: [{ ...asset, name: zip, browser_download_url: download }] }]);
	assert.equal(await releaseRepair(root, entry, current, fetcher), null);
});

test('rejects duplicate live tags and an invalid historical publication date', async t => {
	assert.equal(await releaseRepair(history(t, old), entry, meta, live([release(tag), release(tag)])), null);
	const invalid = { ...old, releases: [{ ...old.releases[0], published_at: null }] };
	assert.equal(await releaseRepair(history(t, invalid), entry, meta, live()), null);
});
