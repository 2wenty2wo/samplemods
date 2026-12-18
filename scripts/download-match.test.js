import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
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

test('repair preserves a version marker without confusing it with a product ending in V', async () => {
	const marked = { ...input, row: { ...input.row, path: 'downloads/tape-fx-V*-mpc.zip' },
		old: { ...input.old, url: file('tape-fx-V', '1.9.0', 'b'.repeat(40)).download_url } };
	const renamed = file('TapeFX-V');
	assert.equal((await match(marked, [renamed])).result?.row.path, 'downloads/TapeFX-V*-mpc.zip');
	assert.equal((await match(marked, [file('TapeFXV-')])).result, null);
	assert.equal((await match(marked, [next])).result, null);
});

test('repair stays in the original folder and keeps the exact package suffix', async () => {
	const rootFile = f => ({ ...f, name: f.name.replace('-mpc.zip', '-portable.zip'),
		download_url: f.download_url.replace('/downloads/', '/').replace('-mpc.zip', '-portable.zip') });
	const root = { ...input, row: { ...input.row, path: 'tape-fx-*-portable.zip' },
		old: { ...input.old, url: rootFile({ ...next, download_url: input.old.url }).download_url } };
	const { urls, result } = await match(root, [rootFile(next), file('TapeFX-', '4.0.0')]);
	assert.equal(urls.at(-1), `${api}/contents?ref=${sha}`);
	assert.equal(result?.row.path, 'TapeFX-*-portable.zip');
	assert.equal(result.url, rootFile(next).download_url);
	assert.equal((await match(root, [next])).result, null);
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

test('explicit Akai release packages never enter automatic repair', async () => {
	const row = { ...tagged.row, asset_pattern: 'Maker-Tape-FX-*-akai-vst2.zip' };
	const old = { ...tagged.old, url: tagged.old.url.replace('-mpc.zip', '-akai-vst2.zip') };
	assert.deepEqual(await match({ ...tagged, row, old }, [release()]), { result: null, inspected: [], urls: [] });
});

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

test('matches a reordered bundle by exact name and stable per-effect version', async () => {
	const echo = { ...baseline, name: 'Echo', version: '2.0.0' };
	const bundle = { ...input, section: 'knob-fx', baseline: [baseline, echo] };
	assert.equal((await match(bundle, [next], [echo, current])).result?.url, next.download_url);
	for (const controls of [current, [current, current], [current, echo, { ...echo, name: 'Extra' }],
		[current, { ...echo, name: 'ECHO' }], [current, { ...echo, architectures: ['ARM32'] }],
		[current, { ...echo, version: '1.99.0' }], [current, { ...echo, version: '2.1.0-rc' }]]) {
		assert.equal((await match(bundle, [next], controls)).result, null);
	}
	for (const invalid of [[baseline, baseline], [baseline, { ...echo, version: '2.0.0-beta' }], []]) {
		assert.deepEqual((await match({ ...bundle, baseline: invalid })).urls, []);
	}
});

const bytes = Buffer.from('PK\x03\x04archive');
const digest = data => `sha256:${createHash('sha256').update(data).digest('hex')}`;
const blob = data => createHash('sha1').update(`blob ${data.length}\0`).update(data).digest('hex');
const moved = file('TapeFX-', input.old.version);
const retagged = release('TapeFX-v', input.old.version);

async function move(section, data, source, fingerprint, download = () => new Response(bytes)) {
	const requests = [];
	let inspected = false;
	const fetcher = async (url, options) => {
		if (url === api) return Response.json(metadata);
		if (url === `${api}/commits?per_page=1`) return Response.json([{ sha }]);
		if (url === `${api}/contents/downloads?ref=${sha}` || url === `${api}/releases?per_page=100`) return Response.json([source]);
		requests.push({ url: String(url), options });
		return download(requests.length);
	};
	const result = await findReplacement({ ...data, section, baseline: null, old: { ...data.old, fingerprint } },
		fetcher, () => { inspected = true; });
	assert.equal(inspected, false);
	for (const { options } of requests) {
		assert.equal(options.credentials, 'omit');
		assert.equal(new Headers(options.headers).has('authorization'), false);
		assert.ok(options.signal instanceof AbortSignal);
	}
	return { result, requests };
}

test('non-FX moves verify the actual Git blob or release ZIP, without plugin inspection', async () => {
	for (const section of ['apps', 'games', 'mods', 'plugins', 'tools']) {
		const path = await move(section, input, { ...moved, sha: blob(bytes) }, blob(bytes));
		assert.equal(path.result?.url, moved.download_url);
		assert.deepEqual(path.requests.map(r => r.url), [moved.download_url]);
	}
	const target = 'https://release-assets.githubusercontent.com/asset';
	const asset = await move('tools', tagged, retagged, digest(bytes),
		n => n === 1 ? Response.redirect(target, 302) : new Response(bytes));
	assert.equal(asset.result?.url, retagged.assets[0].browser_download_url);
	assert.deepEqual(asset.requests.map(r => [r.url, r.options.redirect]), [[asset.result.url, 'manual'], [target, 'error']]);
});

test('rejects conflicting candidate metadata, unsupported sections, weak fingerprints and version changes before download', async () => {
	const conflict = { ...retagged, assets: [{ ...retagged.assets[0], digest: digest(Buffer.from('other')) }] };
	for (const args of [['tools', input, { ...moved, sha }, blob(bytes)], ['tools', tagged, conflict, digest(bytes)],
		['other', input, moved, blob(bytes)], ['apps', tagged, retagged, '123:date'], ['games', input, moved, undefined],
		['mods', input, moved, digest(bytes)], ['plugins', tagged, retagged, blob(bytes)],
		['tools', input, next, blob(bytes)], ['apps', tagged, release(), digest(bytes)],
		['tools', input, { ...moved, download_url: 'https://other.invalid/file' }, blob(bytes)]]) {
		assert.deepEqual(await move(...args), { result: null, requests: [] });
	}
});

test('never trusts metadata alone, raw SHA1, or a matching digest on a non-ZIP', async () => {
	const fake = Buffer.from('PK-not-a-zip');
	const raw = createHash('sha1').update(bytes).digest('hex');
	for (const args of [[input, moved, raw], [input, { ...moved, sha: blob(fake) }, blob(fake)],
		[tagged, retagged, digest(fake)], [tagged, retagged, digest(fake), () => new Response(fake)]]) {
		const check = await move('tools', ...args);
		assert.equal(check.requests.length, 1);
		assert.equal(check.result, null);
	}
});

test('rejects untrusted or credentialed redirects, failed requests and oversized bodies', async () => {
	for (const response of [Response.redirect('https://user@release-assets.githubusercontent.com/file', 302),
		Response.redirect('https://other.invalid/file', 302), new Response(null, { status: 404 }),
		new Response(bytes, { headers: { 'content-length': '8388609' } }), new Response(Buffer.alloc(8388609))]) {
		const check = await move('apps', tagged, retagged, digest(bytes), n => n === 1 ? response : new Response(bytes));
		assert.equal(check.result, null);
		assert.equal(check.requests.length, 1);
	}
});

test('the repair reader checks the ARM64 header of every bundle member', async () => {
	const data = { ...input, baseline: [baseline, { ...baseline, name: 'Echo' }] };
	for (const mode of ['valid', 'invalid']) {
		const archive = execFileSync('python3', ['-B', '-c', `
from test_plugin import ARM64, bundle, effect, json, sys
entries = []
for name in ['Echo', 'Tape FX']:
    manifest = dict(effect(name), version='1.10.0')
    entries.append((name + '/plugin.json', json.dumps(manifest)))
    binary = b'not ELF' if name == 'Tape FX' and sys.argv[1] == 'invalid' else ARM64
    entries.append((name + '/VST/demo.so', binary))
sys.stdout.buffer.write(bundle(entries))`, mode], { cwd: new URL('.', import.meta.url) });
		const result = await findReplacement(data, async url => {
			if (url === next.download_url) return new Response(archive);
			return Response.json(url === api ? metadata : url === `${api}/commits?per_page=1` ? [{ sha }] : [next]);
		});
		assert.equal(result?.url ?? null, mode === 'valid' ? next.download_url : null);
	}
});
