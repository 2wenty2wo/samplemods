import assert from 'node:assert/strict';
import { test } from 'node:test';
import { findReplacement } from './download-match.js';

const repo = 'maker/fx';
const api = `https://api.github.com/repos/${repo}`;
const metadata = { id: 42, full_name: repo, private: false, archived: false, disabled: false };
const sha = 'a'.repeat(40);
const file = (prefix, version = '1.10.0', ref = sha) => {
	const name = `${prefix}${version}-mpc.zip`;
	return { name, size: 50, type: 'file', download_url: `https://raw.githubusercontent.com/${repo}/${ref}/downloads/${name}` };
};
const baseline = { name: 'Tape FX', version: '1.9.0', architectures: ['ARM64'] };
const current = { ...baseline, version: '1.10.0' };
const input = { repo, number: 42, baseline, row: { label: 'Tape FX', path: 'downloads/tape-fx-*-mpc.zip' },
	old: { held: true, version: '1.9.0', url: file('tape-fx-', '1.9.0', 'b'.repeat(40)).download_url } };
const next = file('TapeFX-');
async function match(data = input, source = [next], controls = current, meta = metadata, head = sha) {
	const calls = [], inspected = [];
	const fetcher = async (url, options) => {
		calls.push({ url, options });
		const body = url === api ? meta : url === `${api}/commits?per_page=1` ? [{ sha: head }] : source;
		return body instanceof Response ? body : Response.json(body);
	};
	const result = await findReplacement(data, fetcher, (url, request, repair) => {
		inspected.push({ url, request, repair });
		return controls;
	});
	for (const { options } of calls) {
		assert.equal(options.redirect, 'error');
		assert.ok(options.signal instanceof AbortSignal);
		assert.equal(new Headers(options.headers).has('authorization'), false);
	}
	if (result) assert.deepEqual(inspected, [{ url: result.url, request: fetcher, repair: true }]);
	return { result, inspected, urls: calls.map(c => c.url) };
}

test('pins the latest numeric version of one renamed path at HEAD', async () => {
	const { result, urls } = await match(input, [file('TapeFX-', '1.9.1'), next, file('Other-')]);
	assert.deepEqual(urls, [api, `${api}/commits?per_page=1`, `${api}/contents/downloads?ref=${sha}`]);
	assert.deepEqual(result, { row: { label: 'Tape FX', path: 'downloads/TapeFX-*-mpc.zip' },
		url: next.download_url, version: '1.10.0' });
});

function release(tag = 'TapeFX-v', version = '1.10.0', stem = 'Maker-TapeFX-', assetVersion = version) {
	const tag_name = tag + version;
	const name = `${stem}${assetVersion}-mpc.zip`;
	return { tag_name, draft: false, prerelease: false, assets: [{ name, state: 'uploaded', size: 50,
		browser_download_url: `https://github.com/${repo}/releases/download/${tag_name}/${name}` }] };
}
const tag = 'Tape-FX-v';
const previous = release(tag, '1.9.0', 'Maker-Tape-FX-');
const tagged = { ...input, row: { label: 'Tape FX', release_prefix: tag, asset_pattern: '*-mpc.zip' },
	old: { ...input.old, url: previous.assets[0].browser_download_url } };

test('preserves a working wildcard on a renamed release channel', async () => {
	const build = release('tape_fx-');
	const { result, urls } = await match(tagged, [release('Else-v'), build, release(tag, '1.8.0'),
		{ ...release(tag, '2.0.0'), draft: true }, { ...release(tag, '3.0.0'), prerelease: true }]);
	assert.deepEqual(urls, [api, `${api}/releases?per_page=100`]);
	assert.deepEqual(result, { row: { ...tagged.row, release_prefix: 'tape_fx-' },
		url: build.assets[0].browser_download_url, version: '1.10.0' });
});

test('repairs a literal asset prefix without changing the release channel or pinning a version', async () => {
	const row = { ...tagged.row, asset_pattern: 'Maker-Tape-FX-*-mpc.zip' };
	const build = release(tag, '1.9.0');
	const { result } = await match({ ...tagged, row }, [build], baseline);
	assert.deepEqual(result, { row: { ...row, asset_pattern: 'Maker-TapeFX-*-mpc.zip' },
		url: build.assets[0].browser_download_url, version: '1.9.0' });
});

async function reject(...args) {
	const { result, inspected } = await match(...args);
	assert.equal(result, null);
	assert.deepEqual(inspected, []);
}

test('rejects fixed, mixed, unproven and unsafe inputs before fetching', async () => {
	for (const change of [{ repo: 'owner/..' }, { number: null }, { row: { ...input.row, url: 'fixed' } },
		{ row: { ...tagged.row, ...input.row } }, { baseline: [baseline] }, { baseline: null },
		{ old: { ...input.old, version: '1.9.0-rc' } }, { old: { ...input.old, url: '' } }]) {
		const check = await match({ ...input, ...change });
		assert.equal(check.result, null);
		assert.deepEqual(check.urls, []);
	}
});

test('requires the same public active repository and successful API reads', async () => {
	for (const change of [{ id: 99 }, { full_name: 'other/fx' }, { private: true }, { archived: true },
		{ disabled: true }, { visibility: 'internal' }]) {
		await reject(input, [next], current, { ...metadata, ...change });
	}
	await reject(input, [next], current, metadata, 'main');
	await reject(input, new Response(null, { status: 403 }));
	await reject(input, new Response('not JSON'));
});

test('rejects unchanged, competing, downgraded, unstable or unverified files', async () => {
	for (const files of [[file('tape-fx-')], [next, next], [next, file('Tape_FX-', '1.9.1')],
		[next, file('tape-fx-')], [file('TapeFX-', '1.8.10')], [file('TapeFX-', '1.10.0-beta')],
		[file('TapeFX-', '01.10.0')], [file('TapeFX-', '1.10')], [file('TapeFX-macos-')],
		[file('TapeFX-', '1.10.0', 'main')], [{ ...next, size: 0 }], Array(1000).fill(next)]) {
		await reject(input, files);
	}
});

test('never falls back to an older release or guesses between selectors', async () => {
	const build = release();
	const [asset] = build.assets;
	for (const releases of [[], Array(101).fill(build), [release(tag)], [build, previous], [build, build],
		[release('TapeFX-v', '1.10.0-rc')], [release('TapeFX-v', '1.10.0', 'Maker-TapeFX-', '1.9.0')],
		[release('TapeFX-v', '1.10.0', 'Maker-TapeFX-win-')], [build, { ...release('TapeFX-v', '2.0.0'), assets: [] }],
		[{ ...build, assets: [asset, asset] }], [{ ...build, assets: [{ ...asset, state: 'new' }] }],
		[{ ...build, assets: [asset, { ...asset, name: 'another-1.10.0-mpc.zip' }] }],
		[{ ...build, assets: [{ ...asset, name: 'Maker-TapeFX-1.10.0-mac.zip' }] }]]) {
		await reject(tagged, releases);
	}
	for (const url of ['https://other.invalid/', tagged.old.url.replace('1.9.0-mpc', '2.0.0-mpc')]) {
		await reject({ ...tagged, old: { ...tagged.old, url } }, [build]);
	}
});

test('requires a successful single matching manifest with an ARM64 build', async () => {
	for (const controls of [null, [current], [current, baseline], { ...current, name: 'Tape Fx' },
		{ ...current, architectures: 'ARM64' }, { ...current, architectures: ['x86'] }, { ...current, version: '1.10.0-beta' }]) {
		const check = await match(input, [next], controls);
		assert.equal(check.result, null);
		assert.deepEqual(check.inspected.map(x => x.url), [next.download_url]);
	}
	assert.equal((await match(input, [next], { ...current, architectures: ['ARM32'] })).result, null);
});

test('allows a new release filename separator, but never changes to a conflicting asset', async () => {
	const row = { ...tagged.row, asset_pattern: 'Maker-Tape-FX-*-mpc.zip' };
	const build = release(tag, '1.10.0', 'Maker_TapeFX_');
	const data = { ...tagged, row };
	assert.deepEqual((await match(data, [build])).result, {
		row: { ...row, asset_pattern: 'Maker_TapeFX_*-mpc.zip' }, version: '1.10.0', url: build.assets[0].browser_download_url
	});
	const other = release(tag, '1.10.0', 'Maker-Tape-FX-pro-');
	await reject(data, [{ ...build, assets: [...build.assets, ...other.assets] }]);
	await reject(input, [file('TapeFX_')]);
});

test('rejects stale path evidence from a different product or repository', async () => {
	for (const url of [file('Other-', '1.9.0').download_url, input.old.url.replace(repo, 'other/fx')]) {
		await reject({ ...input, old: { ...input.old, url } });
	}
});
