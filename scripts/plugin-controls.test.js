import assert from 'node:assert/strict';
import childProcess from 'node:child_process';
import { syncBuiltinESMExports } from 'node:module';
import { inspectControls, readZip, runInspections } from './plugin-controls.js';
import { packageKey, resolvePackages } from './downloads.js';
const repo = 'owner/demo';
const entry = { id: 'demo', section: 'knob-fx', record: { repo } };
const asset = { state: 'uploaded', name: 'Demo-MPC.zip', size: 20, id: 12,
	browser_download_url: `https://github.com/${repo}/releases/download/v1/Demo-MPC.zip` };
const release = { tag_name: 'v1', assets: [asset] };
let calls = 0;
const load = async () => ({ name: 'Demo', version: String(++calls), architectures: ['ARM32'],
	knobs: [calls === 1 ? 'A' : 'B'], shiftKnobs: [] });
const scan = (previous, fetch = load) => inspectControls([entry], {}, release, previous, { left: 8 }, fetch);
const first = await scan();
assert.equal(first.demo.latest.controls.name, 'Demo');
assert.deepEqual(await scan(first), first);
assert.equal(calls, 1);
asset.id++;
const next = await scan(first);
assert.equal(calls, 2);
assert.deepEqual(next.demo.latest.controls.changes, ['Normal 1: A → B']);
const deferred = await inspectControls([entry], {}, release, first, { left: 0 }, load);
assert.equal(deferred.demo?.latest.controls, undefined);
const failed = await scan(deferred, async () => { throw new Error('download'); });
assert.equal(failed.demo?.latest.controls, undefined);
const recovered = await scan(failed, async () => ({ ...next.demo.latest.controls, changes: [] }));
assert.deepEqual(recovered, next);
const loadC = async () => ({ ...first.demo.latest.controls, knobs: ['C'] });
const { fetch } = globalThis;
const { PATH } = process.env;
let downloads = 0;
try {
	globalThis.fetch = async () => new Response(`bad zip ${++downloads}`);
	process.env.PATH = '';
	const retry = await inspectControls([entry], {}, release, first, { left: 1 });
	process.env.PATH = PATH;
	const invalid = await inspectControls([entry], {}, release, retry, { left: 1 });
	assert.equal(downloads, 2);
	assert.equal(invalid.demo.latest.controls, null);
	const cached = await inspectControls([entry], {}, release, invalid, { left: 1 });
	assert.deepEqual(cached, invalid);
	assert.equal(downloads, 2);
	asset.id++;
	const restored = await scan(cached, loadC);
	assert.deepEqual(restored.demo.latest.controls.changes, ['Normal 1: A → C']);
} finally {
	globalThis.fetch = fetch;
	process.env.PATH = PATH;
}
// Exercise the real ZIP reader through GitHub's release redirect, without network I/O.
const zip = childProcess.execFileSync('python3', ['-B', '-c', `
from test_plugin import archive
import sys
sys.stdout.buffer.write(archive(dict(name='Demo', version='2', file32='VST/demo.so',
    knobs=[dict(label='Tone')], shiftKnobs=[dict(label='Gain')])))
`], { cwd: import.meta.dirname });
assert.equal(await readZip(asset.browser_download_url, async () => new Response(zip), true), null);
// Inspection accepts large sample libraries; repair keeps the smaller download budget.
const limit = 24 * 1024 * 1024;
const large = { ...asset, size: limit, digest: 'sha256:large' };
const stale = { demo: { latest: { fingerprint: large.digest, controls: null, inspectorVersion: 2 } } };
const padded = Buffer.alloc(limit);
zip.copy(padded, limit - zip.length);
const inspectLarge = (size, previous, budget) => inspectControls([entry], {},
	{ ...release, assets: [{ ...large, size }] }, previous, budget,
	url => readZip(url, async () => new Response(padded)));
const refreshed = await inspectLarge(limit, stale, { left: 1 });
assert.equal(refreshed.demo?.latest.controls?.name, 'Demo');
const remaining = { left: 1 };
assert.deepEqual(await inspectLarge(limit, refreshed, remaining), refreshed);
assert.deepEqual(await inspectLarge(limit + 1, null, remaining), {});
assert.equal(remaining.left, 1);
await assert.rejects(readZip(asset.browser_download_url, async () => new Response(padded), true), /size/);
await assert.rejects(readZip(asset.browser_download_url, async () => new Response(zip, {
	headers: { 'content-length': String(limit + 1) }
})), /download/);
await assert.rejects(readZip(asset.browser_download_url, async () => new Response(ReadableStream.from([padded, zip]))), /size/);

const target = 'https://release-assets.githubusercontent.com/demo.zip';
const requests = [];
const { spawnSync } = childProcess;
try {
	let location = 'https://release-assets.githubusercontent.com.example.org/demo.zip';
	globalThis.fetch = async (url, options) => {
		requests.push([String(url), options.redirect]);
		return String(url) === asset.browser_download_url ? Response.redirect(location, 302) : new Response(zip);
	};
	const inspect = previous => inspectControls([entry], {}, release, previous, { left: 1 });
	const rejected = await inspect();
	assert.deepEqual(requests, [[asset.browser_download_url, 'manual']]);
	assert.equal(rejected.demo.latest.controls, undefined);

	// Even parseable output from a failed process must be discarded, not cached.
	location = target;
	let maxBuffer;
	childProcess.spawnSync = (_, args, options) => {
		maxBuffer = options.maxBuffer;
		return { status: 1, stdout: JSON.stringify(first.demo.latest.controls) };
	};
	syncBuiltinESMExports();
	const retryable = await inspect(rejected);
	assert.equal(maxBuffer, 256 * 1024);
	assert.equal(retryable.demo.latest.controls, undefined);
	childProcess.spawnSync = spawnSync;
	syncBuiltinESMExports();
	requests.length = 0;
	const verified = await inspect(retryable);
	assert.deepEqual(requests, [[asset.browser_download_url, 'manual'], [target, 'error']]);
	assert.deepEqual(verified.demo.latest.controls, { name: 'Demo', version: '2', architectures: ['ARM32'],
		knobs: ['Tone'], shiftKnobs: ['Gain'], changes: [] });
} finally {
	globalThis.fetch = fetch;
	childProcess.spawnSync = spawnSync;
	syncBuiltinESMExports();
}
// Separate repositories share one budget. Even the last failure gets another turn.
const attempts = Array(26).fill(0);
const snapshots = [];
const warn = console.warn;
try {
	console.warn = () => {};
	for (let run = 0; run < 5; run++) {
		const budget = { left: 12, queue: [] };
		for (const i of attempts.keys()) {
			snapshots[i] = await inspectControls([entry], {}, release, snapshots[i], budget, async () => {
				attempts[i]++;
				if (i < 25) throw new Error('offline');
				return { ...next.demo.latest.controls };
			});
		}
		await runInspections(budget);
		assert.equal(attempts.reduce((a, b) => a + b), 12 * (run + 1));
		if (run === 2) assert.equal(snapshots[25].demo?.latest.controls.name, 'Demo');
	}
	assert.ok(attempts.slice(0, 25).every(n => n >= 2));
	assert.equal(attempts[25], 1);
} finally {
	console.warn = warn;
}
for (const assets of [[], [asset, asset]]) {
	const gap = await inspectControls([entry], {}, { ...release, assets }, first, { left: 1 }, load);
	assert.equal(gap.demo?.latest?.controls, undefined);
	const restored = await scan(gap, loadC);
	assert.deepEqual(restored.demo.latest.controls.changes, ['Normal 1: A → C']);
}
const selected = { ...entry, record: { repo, downloads: [{ path: 'demo.zip' }] } };
const previous = { demo: { 'demo.zip': first.demo.latest, 'deleted.zip': first.demo.latest } };
const missing = await inspectControls([selected], {}, release, previous, { left: 1 }, load);
assert.equal(missing.demo?.['demo.zip']?.controls, undefined);
assert.equal(missing.demo?.['deleted.zip'], undefined);
const found = await inspectControls([selected], { 'demo.zip': { url: 'v3' } }, release, missing, { left: 1 }, loadC);
assert.deepEqual(found.demo['demo.zip'].controls.changes, ['Normal 1: A → C']);
// A held download keeps the same fingerprint, but its controls are no longer verified.
const row = { release_prefix: 'Demo-v', asset_pattern: 'Demo-*-mpc.zip' };
const key = packageKey(row);
const bundle = { ...entry, record: { repo, downloads: [row] } };
function resolve(version, previous, count = 1) {
	const tag = `Demo-v${version}`;
	const name = `Demo-${version}-mpc.zip`;
	const file = { ...asset, name, id: version, browser_download_url: `https://github.com/${repo}/releases/download/${tag}/${name}` };
	return resolvePackages(repo, [row], previous, [{ tag_name: tag, assets: Array(count).fill(file) }], undefined, () => {});
}
const original = resolve('1.0.0');
const labels = await inspectControls([bundle], original, null, null, { left: 1 }, async () => ({ ...first.demo.latest.controls }));
for (const count of [0, 2]) {
	const held = resolve('2.0.0', original, count);
	assert.equal(held[key].url, original[key].url);
	assert.equal(held[key].held, true);
	const budget = { left: 1 };
	const hidden = await inspectControls([bundle], held, null, labels, budget, load);
	assert.equal(hidden.demo[key].controls, undefined);
	assert.equal(budget.left, 1);
	const resumed = await inspectControls([bundle], resolve('3.0.0', held), null, hidden, budget, loadC);
	assert.deepEqual(resumed.demo[key].controls.changes, ['Normal 1: A → C']);
}
// Follow each effect by name through expansion, reordering and contraction.
const effect = (name, label) => ({ name, knobs: [label], shiftKnobs: [] });
const pair = await scan(first, async () => [effect('Echo', 'Time'), effect('Demo', 'B')]);
assert.deepEqual(pair.demo.latest.controls.map(p => p.changes), [[], ['Normal 1: A → B']]);
asset.id++;
const reordered = await scan(pair, async () => [effect('Demo', 'C'), effect('Echo', 'Mix')]);
assert.deepEqual(reordered.demo.latest.controls.map(p => p.changes), [['Normal 1: B → C'], ['Normal 1: Time → Mix']]);
asset.id++;
const single = await scan(reordered, async () => effect('Echo', 'Wet'));
assert.deepEqual(single.demo.latest.controls.changes, ['Normal 1: Mix → Wet']);
// Only legacy negative results need another inspection with the bundle reader.
const legacy = { demo: { latest: { fingerprint: single.demo.latest.fingerprint, controls: null, baseline: pair.demo.latest.controls } } };
let retries = 0;
const reject = async () => { retries++; return null; };
const checked = await scan(legacy, reject);
assert.equal(retries, 1);
assert.deepEqual(checked.demo.latest.baseline, legacy.demo.latest.baseline);
assert.deepEqual(await scan(JSON.parse(JSON.stringify(checked)), reject), checked);
assert.deepEqual(await scan(single, reject), single);
assert.equal(retries, 1);
// A sole generic ZIP needs explicit release evidence, not just a Knob FX listing.
const file = name => ({ ...asset, name, browser_download_url: `https://github.com/${repo}/releases/download/v1/${name}` });
const suite = file('Roland-995-Alpha-0.1.0.zip');
const notes = { ...release, body: 'Roland 995 Alpha 0.1.0 includes 18 separate MPC Sample effects:',
	assets: [suite, file('README.txt')] };
const urls = [];
const probe = (overrides = {}, cache, reader = async url => {
	urls.push(url);
	return [effect('One', 'Tone'), effect('Two', 'Time')];
}) => inspectControls([entry], {}, { ...notes, ...overrides }, cache, { left: 1 }, reader);
for (const overrides of [{ body: null }, { body: 'MPC Sample demo' }, { draft: true }, { prerelease: true },
	{ assets: [suite, file('Other.ZIP')] }, { assets: [asset, asset] }, { assets: [file('../unsafe.zip')] },
	{ assets: [{ ...suite, browser_download_url: 'https://example.com/file.zip' }] }]) {
	assert.deepEqual(await probe(overrides), {});
}
const inspected = await probe();
assert.deepEqual(urls, [suite.browser_download_url]);
assert.deepEqual(inspected.demo.latest.controls.map(p => p.name), ['One', 'Two']);
assert.deepEqual(await probe({}, inspected), inspected);
await probe({ assets: [suite, asset] });
assert.deepEqual(urls, [suite.browser_download_url, asset.browser_download_url]);
// A generic ZIP must never publish a single manifest, even on a digest cache hit.
const unrelated = await probe({}, undefined, loadC);
assert.equal(unrelated.demo.latest.controls, null);
assert.deepEqual(await probe({}, unrelated), unrelated);
const hiddenSingle = await probe({}, single);
assert.equal(hiddenSingle.demo.latest.controls, null);
assert.deepEqual(urls, [suite.browser_download_url, asset.browser_download_url]);
// The same digest can be renamed back to a standard MPC ZIP.
assert.deepEqual(await scan(hiddenSingle, reject), single);
assert.equal(retries, 1);
// Do not retain unrelated labels from a fallback inspection in the public cache.
assert.doesNotMatch(JSON.stringify(unrelated), /Demo/);
for (const count of [0, 1, 33]) {
	const invalid = await probe({}, undefined, async () => Array.from({ length: count }, (_, i) => effect(String(i), 'A')));
	assert.equal(invalid.demo.latest.controls, null);
}
const standard = await scan(unrelated, loadC);
assert.equal(standard.demo.latest.controls.name, 'Demo');
const full = await probe({}, undefined, async () => Array.from({ length: 32 }, (_, i) => effect(String(i), 'A')));
assert.equal(full.demo.latest.controls.length, 32);
release.assets.push(asset);
assert.deepEqual(await scan(), {});
release.assets = [{ ...asset, browser_download_url: 'https://example.com/Demo-MPC.zip' }];
assert.deepEqual(await scan(), {});
assert.equal(calls, 2);
