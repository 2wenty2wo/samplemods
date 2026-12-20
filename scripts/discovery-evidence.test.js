import assert from 'node:assert/strict';
import test from 'node:test';
import { assess } from './discovery-evidence.js';
import { request } from './check-star-list.js';

const repo = 'maker/echo';
const support = 'Runs on the Akai MPC Sample.';
const readme = text => ({ encoding: 'base64', content: Buffer.from(text).toString('base64') });
const asset = (name = 'Echo-MPC-Sample.zip') => ({
	name, size: 123, state: 'uploaded',
	browser_download_url: `https://github.com/${repo}/releases/download/v1/${name}`
});
const stable = { draft: false, prerelease: false, tag_name: 'v1', assets: [asset()] };

const treeEndpoint = `repos/${repo}/git/trees/HEAD?recursive=1`;
async function check(doc, release, fetchImpl = assert.fail, tree) {
	const calls = [];
	const result = await assess(repo, async endpoint => {
		calls.push(endpoint);
		if (endpoint === treeEndpoint) return tree;
		return endpoint.endsWith('/readme') ? doc : release;
	}, fetchImpl);
	const expected = [`repos/${repo}/readme`, `repos/${repo}/releases/latest`];
	if (tree !== undefined) expected.push(treeEndpoint);
	assert.deepEqual(calls, expected);
	return result;
}

const blob = path => ({ path, type: 'blob', mode: '100644', size: 123 });
const files = (...tree) => ({ truncated: false, tree });

test('missing release with a Sample mention surfaces committed MPC ZIP names for review only', async () => {
	for (const paths of [['releases/delay-1.0.0-mpc.zip'], ['dist/pad-mpc.zip', 'dist/pad-send-mpc.zip'],
		['downloads/FX_v1.0.0_MPC.zip'], ['echo-mpc-sample.zip']]) {
		const tree = files(...paths.map(blob));
		assert.equal(await check(readme('MPC Sample knob mappings'), null, assert.fail, tree),
			'Waiting — committed MPC ZIP found, review package and support');
	}
	assert.equal(await check(readme(support), null, assert.fail, files()), 'Waiting — no stable release');
});

test('committed hints require regular files and complete evidence, not an archive download', async () => {
	const doc = readme(support);
	const file = blob('dist/echo-mpc.zip');
	const invalid = files(...['desktop-mpc.zip', 'echo-beta-mpc.zip', '../echo-mpc.zip', 'echo-MPC-X.zip'].map(blob),
		...[{ mode: '120000' }, { type: 'tree' }, { size: 0 }, { size: '123' }, { path: null }]
			.map(change => ({ ...file, ...change })));
	assert.equal(await check(doc, null, assert.fail, invalid), 'Waiting — no stable release');
	for (const tree of [null, {}, { ...files(file), truncated: true }]) {
		assert.equal(await check(doc, null, assert.fail, tree), 'Waiting — evidence unavailable');
	}
	assert.equal(await check(readme('MPC Sample is incompatible.'), null), 'Waiting — MPC Sample incompatibility stated');
});

test('recursive tree reads cap streamed metadata and set a timeout', async t => {
	const fetch = t.mock.method(globalThis, 'fetch', () => new Response(JSON.stringify({ padding: 'x'.repeat(2 * 1024 * 1024) })));
	await assert.rejects(request(treeEndpoint, 'fixture'), /Body over/);
	assert.ok(fetch.mock.calls[0].arguments[1].signal instanceof AbortSignal);
	fetch.mock.mockImplementation(() => Response.json(files()));
	assert.deepEqual(await request(treeEndpoint, 'fixture'), files());
});

const zip = () => new Response(new Uint8Array([80, 75, 3, 4]), { status: 206 });

test('distinguish explicit device exclusions from missing or conflicting support claims', async () => {
	for (const text of ['It is an instrument. It does not run on the MPC Sample.',
		'The MPC Sample is not supported.', 'The MPC **Sample** is not supported.',
		'The MPC Sample does not load instruments.',
		'- **MPC Sample**: it loads, but its small screen is not supported.', 'Incompatible with Akai MPC Sample.']) {
		assert.equal(await check(readme(text), stable), 'Waiting — MPC Sample incompatibility stated');
		assert.equal(await check(null, { ...stable, body: text }), 'Waiting — MPC Sample incompatibility stated');
	}
	for (const text of ['> The MPC Sample is not supported.', '```\nMPC Sample is not supported.\n```',
		'The MPC Sample is not supported?', 'MPC Sample is not supported by another plugin.', 'MPC Sample is untested.',
		'Supports MPC Sample. Other plugin: no. It does not run on the MPC Sample.',
		'MPC Sample: external screen is not supported. Built-in screen works.']) {
		assert.equal(await check(readme(text), stable), 'Waiting — MPC Sample support unclear');
	}
	assert.equal(await check(readme(support), { ...stable, body: 'The MPC Sample is not supported.' }), 'Waiting — MPC Sample support unclear');
	assert.match(await check(readme(support), stable, zip), /^Ready — /);
});

test('flag probable research matches without excluding device projects or general papers', async () => {
	for (const text of ['Tube MPC paper', 'Model predictive control for robotics', 'Parametric QPs',
		'Privacy-preserving sample alignment for vertical federated learning', 'Massively parallel algorithms']) {
		assert.equal(await check(readme(text), null), 'Waiting — likely unrelated research');
		assert.equal(await check(readme(text), stable), 'Waiting — likely unrelated research');
		assert.equal(await check(readme(text + ' and MIDI'), null), 'Waiting — no stable release');
		assert.match(await check(readme(text), { ...stable, body: support }, zip), /^Ready — /);
	}
	assert.equal(await check(readme('Research paper about MPC'), null), 'Waiting — no stable release');
});

test('partially bolded release support overrides research keywords in the README', async () => {
	const release = { ...stable, body: 'Supports MPC **Sample**.' };
	assert.match(await check(readme('Model predictive control'), release, zip), /^Ready — /);
});

test('a bolded plural in the README does not block affirmative release notes', async () => {
	assert.match(await check(readme('**MPC Sample**s'), { ...stable, body: support }, zip), /^Ready — /);
});

test('a bold issue number stays in the roadmap until a real heading starts a new section', async () => {
	const roadmap = '## Roadmap\n**#42: Device compatibility**\nSupports MPC Sample.';
	assert.equal(await check(readme(roadmap), stable, zip), 'Waiting — MPC Sample support unclear');
	assert.match(await check(readme(`${roadmap}\n## Compatibility\nSupports MPC Sample.`), stable, zip), /^Ready — /);
});

test('explicit support and a signed ZIP prefix are ready; stop after four bytes', async () => {
	let cancelled = false;
	let calls = 0;
	const result = await check(readme(support), stable, (url, options) => {
		assert.equal(++calls, 1);
		assert.equal(url, asset().browser_download_url);
		assert.equal(options.credentials, 'omit');
		assert.equal(options.redirect, 'manual');
		assert.deepEqual(options.headers, { Range: 'bytes=0-3' });
		assert.ok(options.signal instanceof AbortSignal);
		return new Response(new ReadableStream({
			start(controller) {
				controller.enqueue(Uint8Array.of(80));
				controller.enqueue(Uint8Array.of(75, 3, 4, 99));
			},
			cancel() { cancelled = true; }
		}));
	});
	assert.match(result, /^Ready — /);
	assert.ok(cancelled);
});

test('only affirmative maker claims count; contradictory notes veto support', async () => {
	for (const text of [null, 'MPC plugin', 'MPC Sample', 'Supports MPC Sample libraries',
		'Not compatible with MPC Sample.', 'May work on MPC Sample.', 'Does it run on MPC Sample?',
		'Warning: built for MPC Sample.', 'Thanks to Echo for MPC Sample.',
		'## Credits\nRuns on MPC Sample.', 'Fork of a tool designed for MPC Sample.',
		'OtherTool supports MPC Sample.', '> Supports MPC Sample.', 'Supports MPC Sample? @someone']) {
		assert.equal(await check(text && readme(text), stable), 'Waiting — MPC Sample support unclear', text);
	}
	assert.match(await check({ ...readme(support), encoding: 'none' }, stable), /^Waiting — /);
	for (const body of ['MPC Sample not supported.', 'Dropped support for MPC Sample.',
		'MPC Sample support removed.', 'Removed support for the Akai MPC Sample.', 'MPC Sample support was dropped.']) {
		assert.equal(await check(readme(support), { ...stable, body }), 'Waiting — MPC Sample support unclear', body);
	}
});

for (const body of ['Support for MPC Sample has been removed.', 'MPC Sample support discontinued.']) {
	test(`latest release overrides README: ${body}`, async () => {
		assert.equal(await check(readme(support), { ...stable, body }, zip), 'Waiting — MPC Sample support unclear');
	});
}

test('explicit Knob FX support and canonical mixed-case GitHub URL', async () => {
	const file = asset('Demo-1.0.0-MPC.zip');
	file.browser_download_url = file.browser_download_url.replace(repo, 'Maker/Echo');
	const release = { ...stable, assets: [file] };
	for (const text of ['A delay effect for the Akai MPC Sample (as a Knob FX) and other MPCs.',
		'Echo runs on the MPC Sample as Knob FX. Requires 1.4.']) {
		assert.match(await check(readme(text), release, zip), /^Ready — /);
	}
	assert.match(await check(readme('OtherTool runs on the MPC Sample as Knob FX.'), release), /^Waiting — /);
});

test('release notes can provide support without a README', async () => {
	for (const body of ['Supports **MPC Sample**.', 'Built for the MPC Sample.',
		'MPC Sample is supported.', 'This plugin runs on MPC Sample.', 'Compatible with Akai MPC Sample']) {
		assert.match(await check(null, { ...stable, body }, zip), /^Ready — /, body);
	}
});

test('only one stable, uploaded, nonempty device ZIP with an exact URL qualifies', async () => {
	const url = asset().browser_download_url;
	for (const change of [{ draft: true }, { prerelease: true }, { tag_name: 'v2' },
		{ assets: null }, { assets: [] }, { assets: [asset(), asset('echo-mpc.zip')] },
		...['Echo.zip', 'notmpc.zip', 'mpc.zip.exe', 'mpc-source.zip', 'mpc-sample-desktop.zip',
			'mpc-macOS.zip', 'mpc-win64.zip', 'mpc-linux.zip', 'mpc-src.zip', 'mpc-x64.zip',
			'Echo-MPC-Live.zip', 'Echo-MPC-One.zip', 'Echo-MPC-X.zip', 'Echo-MPC-1000.zip',
			'mpc-beta.zip', '../mpc.zip'].map(name => ({ assets: [asset(name)] })),
		...[{ state: 'new' }, { size: 0 }, { size: '123' }, { name: 'Other-MPC.zip' },
			...[url.replace(repo, 'other/echo'), url.replace('github.com', 'github.com.evil'),
				url + '?redirect', url.replace('https:', 'http:'), url.replace('github', 'me@github')]
				.map(browser_download_url => ({ browser_download_url }))]
			.map(change => ({ assets: [{ ...asset(), ...change }] }))]) {
		assert.match(await check(readme(support), { ...stable, ...change }), /^Waiting — /);
	}
	for (const name of ['echo-MPC.zip', 'echo-mpc-sample.zip', 'echo-MPCSample_v1.ZIP']) {
		const assets = [asset('desktop.zip'), asset(name), asset('source.zip')];
		assert.match(await check(readme(support), { ...stable, assets }, url => {
			assert.equal(url, asset(name).browser_download_url);
			return zip();
		}), /^Ready — /);
	}
});

test('invalid repository paths never reach the API', async () => {
	for (const bad of ['owner/..', 'owner/repo?x', 'a/b/c', 'a/%2f']) {
		assert.match(await assess(bad, assert.fail, assert.fail), /^Waiting — /);
	}
});

test('only one manual redirect to the release asset host, without credentials', async () => {
	const target = 'https://release-assets.githubusercontent.com/file?sig=abc';
	for (const location of [target, target + '/second', null, '/other', 'blob:' + target, target.replace('https:', 'http:'),
		target.replace('.com', '.com.evil'), target.replace('.com', '.com:8080'), target.replace('//', '//u:***@')]) {
		let calls = 0;
		let cancelled = 0;
		const result = await check(readme(support), stable, (url, options) => {
			assert.equal(options.redirect, 'manual');
			assert.equal(options.credentials, 'omit');
			assert.deepEqual(options.headers, { Range: 'bytes=0-3' });
			if (++calls > 1) {
				assert.equal(calls, 2);
				assert.equal(url, location);
				if (location === target) return zip();
			}
			return new Response(new ReadableStream({ start(c) { c.enqueue(Uint8Array.of(0)); }, cancel() { cancelled++; } }), {
				status: 302, headers: location ? { Location: location } : {}
			});
		});
		assert.match(result, location === target ? /^Ready — / : /^Waiting — /);
		assert.equal(calls, location?.startsWith(target) ? 2 : 1);
		assert.equal(cancelled, calls - Number(location === target));
	}
});

test('missing, empty, truncated and fake ZIP responses wait', async () => {
	for (const response of [new Response(null, { status: 404 }), new Response(null),
		new Response('PK'), new Response('PK\x05\x06'), new Response('<html>')]) {
		assert.match(await check(readme(support), stable, () => response), /^Waiting — /);
	}
});

test('propagates API, transport, stream and transient HTTP failures', async () => {
	const fail = () => { throw new Error('offline'); };
	await assert.rejects(assess(repo, fail, assert.fail), /offline/);
	await assert.rejects(check(readme(support), stable, fail), /offline/);
	await assert.rejects(check(readme(support), stable, () => new Response(new ReadableStream({ pull: fail }))), /offline/);
	for (const status of [403, 408, 429, 503]) {
		await assert.rejects(check(readme(support), stable, () => new Response(null, { status })), /HTTP/);
	}
});

test('device-specific project descriptions count, unlike examples or attribution', async () => {
	for (const text of ['## Acknowledgements\nSupports MPC Sample.', '```\nRuns on MPC Sample.\n```',
		'<!--\nRuns on MPC Sample.\n-->', '## Warnings\nRuns on MPC Sample.',
		'Forked from Echo\nIt runs on MPC Sample.']) {
		assert.match(await check(readme(text), stable), /^Waiting — /, text);
	}
	for (const text of ['A synth for the MPC Sample.', 'Knob FX for Akai MPC Sample',
		'Adds support for MPC Sample.', 'Tested on the MPC Sample.', 'MPC Sample: supported']) {
		assert.match(await check(readme(text), stable, zip), /^Ready — /, text);
	}
});

test('submission evidence exceptions do not affect scheduled discovery', async () => {
	assert.match(await check(readme(support), { ...stable, assets: [asset('Echo-mpc-sdk.zip')] }), /no unambiguous MPC ZIP/);
	assert.match(await check(readme(`${support}\nThe MPC Sample has no screen.`), stable), /support unclear/);
});
