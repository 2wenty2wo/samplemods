import assert from 'node:assert/strict';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { markReadme, readmeForEntry } from './readme-cache.js';
import {
	TITLE,
	parseListedBuilds,
	scanEntry,
	scanFlags,
	formatIssueBody,
	syncFirmwareIssue
} from './firmware-watch.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const script = path.join(root, 'scripts', 'firmware-watch.js');

assert.deepEqual(
	parseListedBuilds('1.3.0.12, 1.4.0.7 (v0.6.6+), 1.4.0.8 (v0.8.0+)'),
	['1.3.0.12', '1.4.0.7', '1.4.0.8']
);

const base = {
	id: 'demo',
	section: 'apps',
	record: { firmware: '1.3.0.12', repo: 'owner/demo' }
};

const noFirmware = { ...base, record: { repo: base.record.repo } };
assert.deepEqual(
	scanEntry(noFirmware, { readme: 'Requires firmware 1.4.0.8.' }).map((f) => f.build),
	['1.4.0.8'],
	'entry without a firmware field gets scanned'
);

assert.deepEqual(
	scanEntry(base, {
		readme: 'Works on 1.4.0.8\nTested on MPC Sample 1.4.0.7\nRequires stock OS 1.5.0.1 and 1.5.0.2'
	}).map((f) => f.build),
	['1.4.0.7', '1.4.0.8', '1.5.0.1', '1.5.0.2'],
	'compatibility context identifies builds without the word firmware'
);

assert.deepEqual(
	scanEntry(base, {
		releases: [{ tag: 'v1.4.0', body: 'MPC Sample plug-in v1.4.0 works on MPC Sample.' }]
	}),
	[],
	'plug-in release tag is not a four-part firmware build'
);

assert.deepEqual(
	scanEntry(base, {
		readme: 'Requires firmware 1.4.0.8 for Developer Mode.\nAlso see 1.5.0.1 elsewhere.',
		releases: []
	}).map((f) => f.build),
	['1.4.0.8'],
	'line with firmware 1.4.0.8 missing from entry gets flagged'
);

assert.deepEqual(
	scanEntry(
		{ ...base, record: { ...base.record, firmware: '1.3.0.12, 1.4.0.8 (v1+)' } },
		{ readme: 'Requires firmware 1.4.0.8.', releases: [] }
	),
	[],
	'build already listed is not flagged'
);

assert.deepEqual(
	scanEntry(base, {
		readme: 'MPC Sample app version 1.4.0.8 released today.',
		releases: []
	}),
	[],
	'a product name alone does not make an app version a firmware build'
);

assert.deepEqual(
	scanEntry(
		{ ...noFirmware, record: { ...noFirmware.record, firmware_ignore: ['1.4.0.8'] } },
		{ readme: 'Works on 1.4.0.8.', releases: [] }
	),
	[],
	'firmware_ignore works without a firmware field'
);

const releaseFlag = scanEntry(base, {
	readme: '',
	releases: [
		{
			tag: 'v2',
			published_at: '2026-02-01T00:00:00Z',
			html_url: 'https://github.com/owner/demo/releases/tag/v2',
			body: 'Works on firmware 1.4.0.8'
		},
		{
			tag: 'v1',
			published_at: '2026-01-01T00:00:00Z',
			html_url: 'https://github.com/owner/demo/releases/tag/v1',
			body: 'Mentions firmware 1.4.0.8 first'
		}
	]
});
assert.equal(releaseFlag.length, 1);
assert.equal(releaseFlag[0].build, '1.4.0.8');
assert.equal(releaseFlag[0].earliestRelease.tag, 'v1');
assert.match(releaseFlag[0].quote, /firmware 1\.4\.0\.8/);

const flags = scanFlags(
	[
		base,
		{ id: 'skip', section: 'guides', record: { website: 'https://example.com' } }
	],
	{
		demo: { readme: 'Needs firmware 1.4.0.8\n', releases: [] },
		skip: { readme: 'Another mod works on firmware 1.9.0.1', releases: [] }
	}
);
assert.deepEqual(flags.map((f) => f.id), ['demo']);

const body = formatIssueBody(flags, '2wenty2wo/samplemods');
assert.match(body, /Firmware builds mentioned upstream/);
assert.match(body, /- \[ \] `demo` \(apps\) — `1\.4\.0\.8`/);
assert.match(body, /> Needs firmware 1\.4\.0\.8/);
assert.match(body, /Confirm the maker states support/);
assert.match(body, /firmware_ignore/);
const incompatibility = scanEntry(base, { readme: 'Does not work on 1.4.0.8.' });
assert.match(formatIssueBody(incompatibility, '2wenty2wo/samplemods'), /Possible incompatibility/);
assert.equal(TITLE, 'Firmware mentions to review');

const classify = (readme, entry = base) => scanEntry(entry, { readme }).map(f => [f.build, f.kind]);
const linked = 'Tested on [firmware 1.4.0.8](https://example.org/fw).';
const stableHardware = 'Tested on hardware with firmware 1.4.0.8, no crashes.';
assert.deepEqual([classify(linked), classify(stableHardware)], [
	[['1.4.0.8', 'Tested']], [['1.4.0.8', 'Hardware tested']]
]);
assert.deepEqual(classify(stableHardware, { ...base, record: { firmware: '1.4.0.8' } }), []);
assert.deepEqual(classify('Tested on firmware [**1.4.0.8**](../docs/(1.5.0.1)) in QEMU without crashes.'), [['1.4.0.8', 'Emulator tested']]);
assert.deepEqual(classify('Firmware [details](https://example.org/1.4.0.8) and [notes](firmware-1.5.0.1).'), []);
assert.deepEqual(classify('Firmware 1.4.0.8: zero crashes, but fails to boot.'), [['1.4.0.8', 'Possible incompatibility']]);
assert.deepEqual(classify('Firmware 1.4.0.8 crashes on launch.'), [['1.4.0.8', 'Possible incompatibility']]);
assert.deepEqual(classify('Firmware 1.4.0.0 crashes on launch.'), [['1.4.0.0', 'Possible incompatibility']]);
assert.deepEqual(classify('Firmware 1.4.0.8: loading preset 0 crashes the app.'), [['1.4.0.8', 'Possible incompatibility']]);
assert.deepEqual(classify('Firmware 1.4.0.8: pad 0 crashes.'), [['1.4.0.8', 'Possible incompatibility']]);
assert.deepEqual(classify('Verified on firmware 1.4.0.8: no more crashes.'), [['1.4.0.8', 'Tested']]);
assert.deepEqual(classify('Verified on firmware 1.4.0.8: no longer crashes.'), [['1.4.0.8', 'Tested']]);
assert.deepEqual(classify('Verified on firmware 1.4.0.8: never crashes.'), [['1.4.0.8', 'Tested']]);
assert.deepEqual(classify('Verified on firmware 1.4.0.8: 0 crashes.'), [['1.4.0.8', 'Tested']]);
assert.deepEqual(classify('Verified on firmware 1.4.0.8: no longer fails to load.'), [['1.4.0.8', 'Tested']]);
for (const [sentence, kind] of [
	['Tested working on firmware 1.4.0.8.', 'Tested'],
	['Verified on physical MPC Sample hardware with firmware 1.4.0.8.', 'Hardware tested'],
	['Tested in the MPC Sample emulator on firmware 1.4.0.8.', 'Emulator tested'],
	['Virtual MPC Sample: successfully booted firmware 1.4.0.8.', 'Emulator tested'],
	['Firmware 1.4.0.8 verified in QEMU. No physical unit tested.', 'Emulator tested'],
	['In the MPC Sample emulator on firmware 1.4.0.8 with SampQOL, four effects loaded as inserts.', 'Emulator tested'],
	['Firmware 1.4.0.8 emulator image available.', 'Needs review'],
	['Not tested in the emulator on firmware 1.4.0.8.', 'Needs review'],
	['Firmware 1.4.0.8 failed to boot in the emulator.', 'Possible incompatibility'],
	['Firmware 1.4.0.8 support removed.', 'Possible incompatibility'],
	['Works on firmware 1.4.0.8.', 'Support stated'],
	['Install via SampleBoot on firmware 1.4.0.8.', 'Installation note'],
	['Requires firmware **1.4.0.8**.', 'Requirement'],
	['Host simulator passed on firmware 1.4.0.8.', 'Needs review'],
	['Planned support for firmware 1.4.0.8.', 'Needs review']
]) assert.deepEqual(classify(sentence), [['1.4.0.8', kind]], sentence);
assert.deepEqual(classify('Requires firmware 1.4 or newer.'), [['1.4+', 'Requirement']]);
assert.deepEqual(classify('Needs firmware 1.4.0 or later.', { ...base, record: { firmware: '1.4.0+' } }), []);
assert.deepEqual(classify('Firmware 1.4.0.8 works; firmware 1.5.0.1 is unsupported.'), [['1.4.0.8','Support stated'],['1.5.0.1','Possible incompatibility']]);
assert.deepEqual(classify('Firmware 1.3.0.12 no longer supported.'), [['1.3.0.12','Possible incompatibility']]);
assert.deepEqual(classify('Firmware 1.4.0.8 is unsupported.', { ...base, record: { firmware_ignore: ['1.4.0.8'] } }), []);
assert.deepEqual(classify('Firmware test `research/dsb-1.4.0.7-trial/lab/` and https://x.test/firmware/1.4.0.8\n```sh\nfirmware 1.4.0.7\n```\n<!-- firmware 1.4.0.9 -->\nFirmware: demo-1.4.0.8.zip'), []);
assert.deepEqual(classify('Firmware 1.4.0.8', { ...base, section: 'plugins', record: { hosts: ['app'] } }), []);
const conflict = scanEntry(base, { readme: 'Tested on firmware 1.4.0.8 in QEMU.', releases: [{ tag: 'r2', body: 'Firmware 1.4.0.8 is not supported.' }] });
assert.equal(conflict[0].kind, 'Possible incompatibility');
assert.equal(conflict[0].source.tag, 'r2');
assert.match(formatIssueBody(conflict, 'owner/catalog'), /conflicting evidence/i);
assert.match(formatIssueBody(scanEntry(base, { readme: 'Tested on firmware 1.4.0.8 in QEMU.' }), 'owner/catalog'), /Emulator tested/);
const rootReadme = 'Echo Pro is beta. Echo Pro works on firmware 1.4.0.8.';
const echo = { name: 'Echo', repo: 'maker/shared', downloads: [{ release_prefix: 'Echo-', asset_pattern: '*-mpc.zip' }] };
const file = { ...base.record, downloads: [{ path: 'demo-*-mpc.zip' }] };
const suite = { ...base.record, downloads: [...echo.downloads, ...file.downloads] };
assert.deepEqual(classify(rootReadme, { ...base, record: suite }), [['1.4.0.8', 'Support stated']]);
for (const record of [echo, file, { ...base.record, release_prefix: 'Demo-' }]) {
	assert.deepEqual(scanEntry({ ...base, record }, { readme: rootReadme }), []);
}
for (const download of [{ path: 'demo-*-mpc.zip' }, { release_prefix: 'Demo-v', asset_pattern: '*-mpc.zip' }]) {
	const record = { ...base.record, downloads: [download] };
	const releases = ['Other-v1.0.0', 'Demo-voice-2.0.0', 'Demo-v1.0.0'].map(tag => ({ tag, body: 'Works on firmware 1.4.0.8' }));
	const mentions = scanEntry({ ...base, record }, { readme: rootReadme, releases });
	assert.deepEqual(mentions.flatMap(x => x.evidence.map(e => e[3])), download.path ? [] : ['Demo-v1.0.0']);
}
const selected = { ...base, record: { ...file, readme_path: 'demo/README.md' } };
const cached = markReadme(selected.record.readme_path, 'Demo works on firmware 1.4.0.8.');
assert.deepEqual(classify(readmeForEntry(cached, selected.record.readme_path), selected), [['1.4.0.8', 'Support stated']]);
assert.deepEqual(classify(readmeForEntry(rootReadme, selected.record.readme_path), selected), []);
assert.deepEqual(scanEntry({ ...base, record: { release_prefix: 'Demo-' } }, { releases: [{ tag: 'Other-1', body: 'Works on firmware 1.4.0.8' }] }), []);
assert.match(scanEntry(base, {readme: 'word '.repeat(65) + 'firmware 1.4.0.8'})[0].quote, /1\.4\.0\.8/);

assert.deepEqual(classify('MPC Sample on firmware 1.3.0.12 (on another firmware JIANT does not start).'), []);
assert.deepEqual(classify('Firmware 1.4.0.8 has not been tested on hardware.'), [['1.4.0.8', 'Needs review']]);
assert.deepEqual(classify('Firmware 1.4.0.8: emulator test passed, not tested on hardware.'), [['1.4.0.8', 'Emulator tested']]);
assert.deepEqual(classify('Firmware 1.4.0.8 is not working.'), [['1.4.0.8', 'Possible incompatibility']]);
assert.deepEqual(classify('Firmware 1.4.0.8 is no longer supported but firmware 1.5.0.2 works.'), [['1.4.0.8','Possible incompatibility'], ['1.5.0.2','Support stated']]);
assert.deepEqual(classify('Tested working on 1.4.0.8 in the emulator.'), [['1.4.0.8', 'Emulator tested']]);
assert.deepEqual(classify('Firmware 1.4.0.8 or later required.'), [['1.4.0.8', 'Requirement']]);
assert.deepEqual(classify('Requires firmware 1.4.0+.'), [['1.4.0+', 'Requirement']]);
assert.deepEqual(classify('Needs firmware 1.4 or later.', { ...base, record: { firmware: '1.4.0+' } }), []);
assert.deepEqual(classify('Firmware 1.4.0.8: not compatible with hardware. Tested on 1.5.0.3.'), [['1.4.0.8','Possible incompatibility'],['1.5.0.3','Tested']]);
assert.deepEqual(classify('Firmware 1.4.0.8 was only tested on emulator.'), [['1.4.0.8','Emulator tested']]);
assert.deepEqual(classify('Firmware 1.4.0.8 setup: emulator build, hardware testing pending.'), [['1.4.0.8','Needs review']]);
assert.deepEqual(classify('Firmware 1.4.0.8: not yet tested in QEMU.'), [['1.4.0.8','Needs review']]);

assert.deepEqual(classify('Tested in QEMU on firmware 1.3.0.12 (results.txt). MPC Sample firmware 1.4 is not supported yet.'), [['1.4','Possible incompatibility']]);
assert.deepEqual(classify('Not supported on firmware 1.4.'), [['1.4','Possible incompatibility']]);
assert.deepEqual(classify('Firmware 1.4.0.8 is not supported.'), [['1.4.0.8','Possible incompatibility']]);
assert.deepEqual(classify('Firmware 1.4.0.8: emulator test did not pass.'), [['1.4.0.8','Possible incompatibility']]);
assert.deepEqual(classify('Firmware 1.4.0.8 was tested but did not boot in QEMU.'), [['1.4.0.8','Possible incompatibility']]);
assert.deepEqual(classify('Firmware 1.4.0.8 verified in emulator but not on hardware.'), [['1.4.0.8','Emulator tested']]);
assert.deepEqual(classify('Firmware 1.4.0.8 has not been verified in the emulator.'), [['1.4.0.8','Needs review']]);
assert.deepEqual(classify('Not supported on 1.4.0.8.'), [['1.4.0.8','Possible incompatibility']]);
assert.deepEqual(classify('Tested on firmware 1.4.0.8, not supported on 1.5.0.1.'), [['1.4.0.8','Tested'],['1.5.0.1','Possible incompatibility']]);
assert.deepEqual(classify('Requires firmware 1.4.0.8 or newer.'), [['1.4.0.8','Requirement']]);
assert.deepEqual(classify('Tested on firmware 1.4.0.8/1.5.0.1.'), [['1.4.0.8','Tested'], ['1.5.0.1','Tested']]);
assert.deepEqual(classify('Firmware 1.4.0.8: version 1.5.0.1 of this plugin.'), [['1.4.0.8','Needs review']]);
assert.deepEqual(classify('Firmware 1.4.0.8: see `research/dsb-1.4.0.7-trial/lab/`.'), [['1.4.0.8','Needs review']]);
assert.deepEqual(classify('Firmware 1.4.0.8: Tested in emulator', { ...base, record: {status: 'removed'} }), []);
assert.deepEqual(classify('Firmware 1.4.0.8: Tested in emulator', { ...base, record: {status: 'archived'} }), []);
const originalFetch = globalThis.fetch;
assert.deepEqual(classify('Must be on firmware 1.3, not compatible with 1.4.'), [['1.4','Possible incompatibility']]);
assert.deepEqual(classify('Plugins are a firmware 1.4 feature: stock 1.3 cannot load them.'), []);
assert.deepEqual(classify('The scale of firmware 1.4 does not work with this app.'), []);
const reply = (data, status = 200) => ({ ok: status < 400, status, json: async () => data });
try {
	const writes = [];
	let issue = null;
	let label = false;
	globalThis.fetch = async (url, options) => {
		assert.equal(options.headers.Authorization, 'Bearer issue-token');
		const method = options.method ?? 'GET';
		const data = options.body && JSON.parse(options.body);
		if (method !== 'GET') writes.push([method, url, data]);
		if (url.includes('/labels/firmware-watch')) return reply({}, label ? 200 : 404);
		if (url.endsWith('/labels')) { label = true; return reply({}); }
		if (method === 'GET') return reply([{ title: TITLE, user: { login: 'someone' }, number: 12 }, ...(issue?.state === 'open' ? [issue] : [])]);
		if (method === 'POST' && url.endsWith('/issues')) {
			issue = { number: 11, user: { login: 'samplemods-bot[bot]' }, state: 'open', ...data, labels: data.labels.map((name) => ({ name })) };
		} else if (method === 'PATCH') {
			Object.assign(issue, data);
			if (data.labels) issue.labels = data.labels.map((name) => ({ name }));
		}
		return reply({});
	};

	await syncFirmwareIssue('issue-token', 'owner/catalog', flags, body);
	assert.equal(writes.length, 2, 'create one label and one issue');
	assert.equal(issue.title, TITLE);
	assert.equal(issue.labels[0].name, 'firmware-watch');

	await syncFirmwareIssue('issue-token', 'owner/catalog', flags, body);
	assert.equal(writes.length, 2, 'identical body must not create or update');

	issue.body = issue.body.replace('- [ ]', '- [x]');
	await syncFirmwareIssue('issue-token', 'owner/catalog', flags, body);
	assert.equal(writes.length, 2, 'a checked item stays checked');
	const changed = scanEntry(base, { readme: 'Verified on firmware 1.4.0.8 in emulator.' });
	await syncFirmwareIssue('issue-token', 'owner/catalog', changed, formatIssueBody(changed, 'owner/catalog'));
	assert.match(issue.body, /- \[ \] .*Emulator tested/);
	await syncFirmwareIssue('issue-token', 'owner/catalog', flags, body + '\nUpdated');
	assert.equal(writes.at(-1)[0], 'PATCH');
	const updatedCount = writes.length;
	await syncFirmwareIssue('issue-token', 'owner/catalog', flags, body + '\nUpdated');
	assert.equal(writes.length, updatedCount);

	await syncFirmwareIssue('issue-token', 'owner/catalog', [], '');
	assert.equal(issue.state, 'closed');
	assert.match(writes.at(-2)[2].body, /No firmware mentions/);
	const count = writes.length;
	await syncFirmwareIssue('issue-token', 'owner/catalog', [], '');
	assert.equal(writes.length, count, 'no repeated comments when no open issue remains');
} finally {
	globalThis.fetch = originalFetch;
}

const dry = spawnSync(process.execPath, [script, '--dry-run'], {
	encoding: 'utf8',
	cwd: root,
	env: { ...process.env, GITHUB_TOKEN: '', GITHUB_REPOSITORY: '' }
});
assert.equal(dry.status, 0, dry.stderr);
assert.match(
	dry.stdout,
	/Dry run: no firmware mentions to review\.|Firmware mentions to review/
);

const missingCreds = spawnSync(process.execPath, [script], {
	encoding: 'utf8',
	cwd: root,
	env: { ...process.env, GITHUB_TOKEN: '', GITHUB_REPOSITORY: '' }
});
assert.notEqual(missingCreds.status, 0);
assert.match(
	missingCreds.stderr,
	/GITHUB_TOKEN and GITHUB_REPOSITORY are required/
);

console.log(
	'Firmware-watch checks passed: scan rules, ignore, skip, create/update/close, dry-run CLI.'
);

// Upstream README text is quoted escaped: no live @mentions, links or images from the maker's repo.
const loud = formatIssueBody(scanEntry(base, { readme: 'Works on 1.4.0.8 @everyone see [here](https://evil.test) ![x](https://t.test/p.png)' }), '2wenty2wo/samplemods');
assert.ok(!loud.includes('@everyone') && !loud.includes('[here](') && !loud.includes('![x]('), 'quote is markdown-escaped');
assert.match(loud, /> .*1\.4\.0\.8/);
