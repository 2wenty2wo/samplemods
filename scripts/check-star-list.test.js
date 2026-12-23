import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import * as yaml from 'js-yaml';
import { readEntries } from './catalog.js';
import { submissionReview, compareRepositories, formatIssueBody, readStarList, syncIssue, repoId, guessSection, guessName, guessFields, catalogTagVocabulary, draftEntry, descriptionFromReadme, guessBasedOn, formatPullRequestBody, syncPullRequest, validateDraft } from './check-star-list.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const starListScript = path.join(root, 'scripts', 'check-star-list.js');

const liveEntries = readEntries();
assert.equal(new Set(liveEntries.map((entry) => entry.id)).size, liveEntries.length);
assert.deepEqual(compareRepositories(liveEntries.map(({ record }) => ({ nameWithOwner: record.repo })), liveEntries.map(({ record }) => record)), { missing: [], extra: [] });

const starred = [
	{ nameWithOwner: 'Owner/Present', description: 'Present', stargazerCount: 1 },
	{ nameWithOwner: 'Owner/New', description: 'New\n**tool**', stargazerCount: 12 }
];
const catalog = [{ repo: 'owner/present' }, { repo: 'Owner/Removed' }];
const result = compareRepositories(starred, catalog);
assert.deepEqual(result.missing, [starred[1]]);
assert.deepEqual(result.extra, [catalog[1]]);
assert.deepEqual(compareRepositories(starred, [...catalog, { name: 'External', website: 'https://example.com' }]), result);
assert.deepEqual(compareRepositories([], [{ website: 'https://example.com' }]), { missing: [], extra: [] });
assert.deepEqual(compareRepositories([], []), { missing: [], extra: [] });
assert.deepEqual(compareRepositories([{ nameWithOwner: '2wenty2wo/SampleMods' }], []), { missing: [], extra: [] });
assert.deepEqual(compareRepositories([{ nameWithOwner: 'Owner/Catalog' }], [], 'owner/catalog'), { missing: [], extra: [] });
assert.deepEqual(compareRepositories([starred[0], starred[0]], [catalog[0]]), { missing: [], extra: [] });

// Renamed upstream: catalog still has the old nameWithOwner, github.json has canonical full_name.
const renamedStarred = [
	{ nameWithOwner: 'hdslave/hdslave-Synths-and-Drum-Machines', description: 'pack', stargazerCount: 5, databaseId: 1466411311 }
];
const renamedCatalog = [{ repo: 'hdslave/hdslave-MPCSample-Synths-and-Drum-Machines' }];
const renamedGithub = {
	'hdslave/hdslave-MPCSample-Synths-and-Drum-Machines': {
		full_name: 'hdslave/hdslave-Synths-and-Drum-Machines',
		database_id: 1466411311
	}
};
assert.deepEqual(
	compareRepositories(renamedStarred, renamedCatalog, '2wenty2wo/samplemods', renamedGithub),
	{ missing: [], extra: [] },
	'star list new name matches catalog via snapshot full_name'
);
assert.deepEqual(
	compareRepositories(
		[{ nameWithOwner: 'other/name', description: 'x', stargazerCount: 1, databaseId: 1466411311 }],
		renamedCatalog,
		'2wenty2wo/samplemods',
		renamedGithub
	),
	{ missing: [], extra: [] },
	'star list databaseId matches catalog snapshot database_id'
);
assert.deepEqual(
	compareRepositories(renamedStarred, renamedCatalog),
	{ missing: renamedStarred, extra: renamedCatalog },
	'without github snapshots a rename still looks missing'
);

// Firmware fork only linked from another entry's downloads[] — already covered, no draft.
const downloadCovered = [
	{ nameWithOwner: 'ZootedandRebooted/GRIDZILLA-1.4', description: '🟢 READY TO DOWNLOAD', stargazerCount: 3 }
];
const downloadCatalog = [{
	repo: 'ZootedandRebooted/GRIDZILLA',
	downloads: [
		{ label: 'Download for firmware 1.3', url: 'https://github.com/ZootedandRebooted/GRIDZILLA/releases/latest' },
		{ label: 'Download for firmware 1.4.0.8', url: 'https://github.com/ZootedandRebooted/GRIDZILLA-1.4/releases/latest' }
	]
}];
assert.deepEqual(
	compareRepositories(downloadCovered, downloadCatalog),
	{ missing: [], extra: [] },
	'starred repo linked only via downloads[] is not missing'
);

assert.equal(
	guessName({ full_name: 'ZootedandRebooted/GRIDZILLA-1.4', description: '🟢 READY TO DOWNLOAD: firmware 1.4 build' }, '# GRIDZILLA — FIRMWARE 1.4').name,
	'GRIDZILLA — FIRMWARE 1.4',
	'emoji/status description prefix falls back to README H1'
);
assert.equal(
	guessName({ full_name: 'owner/ready-pack', description: 'READY TO DOWNLOAD — something' }).name,
	'Ready Pack',
	'status prefix without README falls back to repo name'
);

const body = formatIssueBody(result, 'https://github.com/stars/owner/lists/mods');
assert.match(body, /- \[ \] \[Owner\/New\]\(https:\/\/github.com\/Owner\/New\): New \\\*\\\*tool\\\*\\\* · ★12/);
assert.match(body, /In catalog but not in star list/);
assert.match(body, /Owner\/Removed/);
assert.match(formatIssueBody(result, 'https://example.com/list', { 'owner/new': 'https://github.com/owner/catalog/pull/1' }), /Review PR.*\/pull\/1/);

assert.equal(repoId('Owner/MPC_Example.Toolkit'), 'mpc-example-toolkit');
assert.equal(repoId('Café__Test!!'), 'cafe-test');
assert.equal(repoId('___'), '');
for (const [text, section] of [['DOOM emulator', 'games'], ['a handbook', 'guides'], ['Rust SDK', 'dev'], ['Windows desktop companion', 'tools'], ['own interface groovebox', 'apps'], ['firmware enhancement', 'mods'], ['CLAP plug-in for Melodee', 'plugins']]) {
	assert.equal(guessSection(text).section, section);
}
assert.equal(guessSection('small project', ['toolkit']).section, 'dev');
assert.equal(guessSection('small project', [], 'User manual').section, 'guides');
assert.equal(guessSection('desktop tool', [], 'Includes game documentation').section, 'tools', 'metadata beats incidental README keywords');
const metadata = { full_name: 'Owner/space-game', description: 'a rhythm game\nfor the MPC Sample!', homepage: 'https://example.com', topics: [] };
const draft = draftEntry(metadata, 'Runs from an SD card.');
assert.equal(draft.section, 'games');
assert.equal(draft.branch, 'auto/add-space-game');
assert.equal(draft.path, 'data/games/space-game/game.yaml');
assert.deepEqual(yaml.load(draft.yaml), { name: 'Space Game', description: 'A rhythm game for the MPC Sample.', repo: 'Owner/space-game', author: 'Owner', website: 'https://example.com', runs_on: ['device'], install: 'sd-card', audience: ['player', 'musician'] });
assert.equal(draftEntry(metadata, '', new Set(['space-game'])), null, 'IDs collide across all sections');
const fallback = draftEntry({ full_name: 'owner/unknown', description: null });
assert.equal(yaml.load(fallback.yaml).description, 'TODO: describe');
assert.ok(!Object.hasOwn(yaml.load(fallback.yaml), 'install'));
const pullBody = formatPullRequestBody(draft, 'https://example.com/list', { passed: false, output: 'schema <bad> & invalid' });
assert.match(pullBody, /\*\*GUESS\*\*/);
assert.match(pullBody, /description\/topics: game/);
assert.match(pullBody, /- \[ \] Section correct/);
assert.match(pullBody, /screenshots\/01-\*\.png/);
assert.match(pullBody, /failed; this PR is a draft/);
assert.match(pullBody, /schema &lt;bad&gt; &amp; invalid/);
for (const field of ['section', 'name', 'description', 'install', 'runs_on', 'audience', 'tags']) assert.ok(pullBody.includes(`**${field}**:`), field);
for (const item of ['Name correct', 'Install & runs on correct', 'Audience correct']) assert.ok(pullBody.includes(`- [ ] ${item}`), item);

const toolkit = draftEntry({ full_name: 'tarikcampos/MPC-Sample-Toolkit',
	description: 'An open-source toolkit for editing, generating and managing Akai MPC Sample (.xpj) projects.',
	topics: ['akai', 'akai-mpc', 'audio', 'midi', 'mpc', 'mpc-sample', 'music-production', 'opensource', 'python', 'reverse-engineering', 'sample-editor', 'sampler']
}, '# MPC Sample Toolkit (MPCTK)\nPySide6 desktop application for macOS.');
assert.equal(toolkit.section, 'tools');
assert.deepEqual(toolkit.record.runs_on, ['desktop']);
assert.equal(toolkit.record.install, 'desktop');
assert.deepEqual(toolkit.record.audience, ['musician']);
assert.deepEqual(toolkit.record.tags, ['midi', 'python', 'reverse-engineering', 'sample-editor']);
assert.match(toolkit.evidence.runs_on, /pyside6/);

const kitMaker = draftEntry({ full_name: 'WorldLinkStudio/mpcsample', homepage: 'https://mpcsample.app',
	description: 'MPC Sample Kit Maker — web and desktop Akai MPC sample pad player.',
	topics: ['akai', 'drum-kit', 'drum-machine', 'drums', 'electron', 'mpc', 'mpc-sample', 'react', 'vite', 'web-audio']
}, '# MPC Sample\nElectron React Vite. Direct SD card workflow support.');
assert.equal(kitMaker.record.name, 'MPC Sample');
assert.equal(kitMaker.section, 'tools');
assert.deepEqual(kitMaker.record.runs_on, ['browser', 'desktop']);
assert.equal(kitMaker.record.install, 'desktop');
assert.deepEqual(kitMaker.record.audience, ['musician']);
assert.match(kitMaker.evidence.name, /README H1/);

const gridzilla = draftEntry({ full_name: 'ZootedandRebooted/GRIDZILLA',
	description: 'GRIDZILLA 1.2 for MPC Sample — installation package, user guide and video.', topics: []
}, 'Runs from an SD card. Copy autorun.');
assert.equal(gridzilla.section, 'mods', 'a bundled user guide does not make a device mod a guide');
assert.equal(gridzilla.record.install, 'sd-card');
assert.deepEqual(gridzilla.record.runs_on, ['device']);

assert.equal(guessSection('A Rust SDK library', [], 'Build using Windows and Qt').section, 'dev');
assert.equal(guessName({ full_name: 'owner/slug' }, '# **Friendly Name**').name, 'Friendly Name');
assert.equal(guessName({ full_name: 'owner/slug', description: 'Two-channel effect: twelve modes' }, '# Cool Effect').name, 'Cool Effect', 'README H1 beats repository description');
assert.equal(guessName({ full_name: 'owner/beat-lab', description: 'Beat Lab - MIDI controls' }).name, 'Beat Lab', 'falls back to repository name, never description');
assert.equal(guessName({ full_name: 'owner/slug', description: 'A tool for MIDI: controls' }, '# Better Name').name, 'Better Name');

// Deterministic Knob FX defaults, catalog tag vocabulary filtering (never `ai`), and licence-derived price/source.
const inlineCatalog = [
	{ id: 'fx-a', record: { tags: ['vst', 'effect', 'delay', 'ai'] } },
	{ id: 'fx-b', record: { tags: ['reverb', 'knob-fx'] } }
];
const vocab = catalogTagVocabulary(inlineCatalog);
assert.ok(vocab.has('vst') && vocab.has('delay') && !vocab.has('ai'), 'catalog vocabulary excludes ai');

const knobFxDraft = draftEntry(
	{
		full_name: 'example/echo-box',
		description: 'Stereo delay for standalone hardware: three taps and filter.',
		topics: ['akai-mpc', 'mpc-plugin', 'vst2', 'ai', 'delay', 'vst'],
		license: { spdx_id: 'MIT' }
	},
	'# Echo Box\nRuns as Knob FX with Custom Plug-In Support. Build on Windows or macOS.',
	new Set(),
	inlineCatalog
);
assert.equal(knobFxDraft.section, 'knob-fx');
assert.equal(knobFxDraft.record.name, 'Echo Box');
assert.equal(knobFxDraft.record.firmware, '1.4.0+');
assert.deepEqual(knobFxDraft.record.runs_on, ['device']);
assert.equal(knobFxDraft.record.install, 'sd-card');
assert.deepEqual(knobFxDraft.record.tags, ['delay', 'vst']);
assert.equal(knobFxDraft.record.price, 'free');
assert.equal(knobFxDraft.record.source, 'open');
const knobFxBody = formatPullRequestBody(knobFxDraft, 'https://example.com/list', { passed: true, output: '' });
for (const field of ['firmware', 'price', 'source']) assert.ok(knobFxBody.includes(`**${field}**:`), field);

const noLicenseDraft = draftEntry(
	{
		full_name: 'example/closed-box',
		description: 'A Knob FX insert effect.',
		topics: ['mpc-plugin', 'vst2', 'ai'],
		license: { spdx_id: 'NOASSERTION' }
	},
	'# Closed Box\nCustom Plug-In Support.',
	new Set(),
	inlineCatalog
);
assert.ok(!Object.hasOwn(noLicenseDraft.record, 'tags'), 'out-of-vocabulary and ai topics are omitted');
assert.ok(!Object.hasOwn(noLicenseDraft.record, 'price'), 'NOASSERTION licence does not set price');
assert.ok(!Object.hasOwn(noLicenseDraft.record, 'source'), 'NOASSERTION licence does not set source');
assert.ok(!guessFields({ topics: ['react', 'vite'] }, '', 'tools').fields.runs_on, 'browser build dependencies need a live homepage');
const browser = guessFields({ homepage: 'https://example.com', description: 'Browser web MIDI app', topics: ['akai', 'akai-mpc', 'music', 'open-source', 'midi', 'midi'] }, '', 'tools');
assert.deepEqual(browser.fields.runs_on, ['browser']);
assert.equal(browser.fields.install, 'none');
assert.deepEqual(browser.fields.tags, ['midi']);
assert.equal(guessFields({}, 'Requires Boot Thingy', 'apps').fields.install, 'boot-thingy');
assert.equal(guessFields({}, 'SD card autorun with a web installer', 'mods').fields.install, 'web-installer');
const handbook = draftEntry({ full_name: 'owner/handbook', description: 'A handbook for the MPC Sample' }, 'SD card autorun documentation for Windows.');
assert.equal(handbook.section, 'guides');
assert.deepEqual(handbook.record.runs_on, ['docs']);
assert.equal(handbook.record.install, 'none');
assert.deepEqual(handbook.record.audience, ['curious']);

const melodeeCatalog = [
	{ id: 'melodee-chip', record: { name: 'Melodee Chip', repo: 'someone/melodee-chip' } },
	{ id: 'melodee-sample', record: { name: 'Melodee', repo: 'keremimo/melodee-sample' } }
].sort((a, b) => a.id.localeCompare(b.id));

const foundOsReadme = [
	'# Found OS',
	'',
	"Found OS runs on the Akai MPC Sample in place of Akai's app, started from the microSD card.",
	'',
	'Found OS started from Melodee by Kerem Kilic (Ellic Studio), as it stood on 2026-11-25 (commit c14eec5), and has been changed by Sample Found from there.'
].join('\n');
const foundOs = draftEntry(
	{ full_name: 'samplefound/found-os', description: null, topics: [] },
	foundOsReadme,
	new Set(),
	melodeeCatalog
);
assert.equal(foundOs.section, 'apps', 'in place of Akai\'s app → apps');
assert.match(foundOs.record.description, /in place of Akai/i);
assert.notEqual(foundOs.record.description, 'TODO: describe');
assert.deepEqual(foundOs.record.based_on, ['melodee-sample']);
assert.match(foundOs.evidence.based_on, /Melodee/);
assert.match(foundOs.evidence.description, /README/);

assert.deepEqual(
	guessBasedOn(
		'Found OS started from [Melodee](https://github.com/keremimo/melodee-sample).',
		melodeeCatalog
	)?.ids,
	['melodee-sample'],
	'URL lineage prefers melodee-sample over melodee-chip'
);
assert.deepEqual(
	guessBasedOn('Found OS started from Melodee by Kerem.', melodeeCatalog)?.ids,
	['melodee-sample'],
	'plain-text Melodee exact name beats Melodee Chip substring'
);
assert.equal(
	guessBasedOn('Based on Melodee by Alice.', [
		{ id: 'melodee-chip', record: { name: 'Melodee Chip', repo: 'someone/melodee-chip' } },
		{ id: 'melodee-extra', record: { name: 'Melodee Extra', repo: 'someone/melodee-extra' } }
	]),
	null,
	'ambiguous substring lineage returns null'
);

const pluginsReadme = 'MPC Sample: effects run as Knob FX (firmware 1.4.0 or later, MIDI Config → Dev Enhancements (Beta) → Custom Plug-In Support). Copy the folder to the SD card\'s VST2 Plugins folder.';
const mpcPlugins = draftEntry({ full_name: 'jnehring/mpc-plugins', description: '', topics: [] }, pluginsReadme);
assert.equal(mpcPlugins.section, 'knob-fx', 'Knob FX / Custom Plug-In Support → knob-fx');
assert.match(mpcPlugins.record.description, /Knob FX/i);
assert.notEqual(mpcPlugins.record.description, 'TODO: describe');
assert.equal(mpcPlugins.path, 'data/knob-fx/mpc-plugins/knob-fx.yaml');

assert.equal(
	guessSection('', [], 'Custom OS package that is still in BETA for Akai MPC Sample firmware 1.3.0.12').section,
	'apps',
	'Toxitron-style Custom OS README → apps'
);
assert.equal(
	guessSection('replacement OS for autorun launches', ['os'], 'Boots from autorun on the SD card.').section,
	'apps',
	'OS topic plus autorun → apps'
);
assert.equal(
	guessSection('', [], 'This build replaces the stock firmware UI on device.').section,
	'apps',
	'replaces the stock firmware UI → apps'
);

assert.equal(descriptionFromReadme('# Title\n\n![badge](https://img.shields.io/x.svg)\n\nShort.\n\nA longer prose sentence about the project that should be kept.'), 'A longer prose sentence about the project that should be kept.');
assert.equal(descriptionFromReadme('<div>ignore</div>\n\n[link only](https://example.com)\n\n'), null);
assert.equal(
	descriptionFromReadme(`# Title\n\n${'Word '.repeat(60)}end.`).endsWith('…') || descriptionFromReadme(`# Title\n\n${'Word '.repeat(60)}First sentence ends here. Second should be cut.`).includes('First sentence'),
	true
);
const longProse = `${'Alpha words stay together for a while. '.repeat(8)}Tail.`;
assert.ok(descriptionFromReadme(`Intro\n\n${longProse}`).length <= 221);
assert.equal(guessBasedOn('Based on nothing-real-here by Alice.', [{ id: 'melodee-sample', record: { name: 'Melodee', repo: 'keremimo/melodee-sample' } }]), null);
assert.deepEqual(
	guessBasedOn('Forked from owner/unique-mod.', [{ id: 'unique-mod', record: { name: 'Unique Mod', repo: 'owner/unique-mod' } }])?.ids,
	['unique-mod']
);
assert.deepEqual(
	guessBasedOn('Started from cooltool by Bob.', [{ id: 'other-id', record: { name: 'Cool Tool App', repo: 'owner/cooltool' } }])?.ids,
	['other-id'],
	'repo suffix /cooltool ranks after exact name/id'
);
assert.deepEqual(
	guessBasedOn('Based on [Cool Tool](https://github.com/owner/cooltool) extras.', [{ id: 'cool-tool', record: { name: 'Cool Tool', repo: 'owner/cooltool' } }])?.ids,
	['cool-tool'],
	'based-on markdown link uses exact repo'
);
assert.match(descriptionFromReadme(`# Title\n\n${'abcdefghij '.repeat(30)}`), /…$/);
assert.match(
	formatPullRequestBody(
		draftEntry(
			{ full_name: 'samplefound/found-os', description: null, topics: [] },
			foundOsReadme,
			new Set(),
			melodeeCatalog
		),
		'https://example.com/list'
	),
	/\*\*based_on\*\*/
);

const originalFetch = globalThis.fetch;
const reply = (data, status = 200) => ({ ok: status < 400, status, json: async () => data });
try {
	let queries = 0;
	const firstPage = Array.from({ length: 100 }, (_, i) => ({ nameWithOwner: `owner/repo-${i}` }));
	globalThis.fetch = async (url, options) => {
		assert.equal(options.headers.Authorization, 'Bearer list-token');
		const { variables } = JSON.parse(options.body);
		queries++;
		const second = Boolean(variables.after);
		const pageInfo = { hasNextPage: !second, endCursor: second ? null : 'next' };
		if (variables.user) return reply({ data: { user: { lists: {
				nodes: second ? [{ id: 'list-id', slug: 'mods' }] : Array.from({ length: 100 }, (_, i) => ({ id: `other-${i}`, slug: `other-${i}` })), pageInfo
		} } } });
		assert.equal(variables.id, 'list-id');
		return reply({ data: { node: { items: { nodes: second ? [starred[1]] : firstPage, pageInfo } } } });
	};
	assert.deepEqual(await readStarList('list-token', 'owner', 'mods'), [...firstPage, starred[1]]);
	assert.equal(queries, 4, 'both lists and items must paginate');
	globalThis.fetch = async () => reply({ errors: [{ type: 'FORBIDDEN', message: 'Resource not accessible by integration' }] });
	await assert.rejects(readStarList('bad', 'owner', 'mods'), /STAR_LIST_TOKEN.*classic.*fine-grained/);

	const writes = [];
	let issue = null;
	let label = false;
	globalThis.fetch = async (url, options) => {
		assert.equal(options.headers.Authorization, 'Bearer issue-token');
		const method = options.method;
		const data = options.body && JSON.parse(options.body);
		if (method !== 'GET') writes.push([method, url, data]);
		if (url.includes('/labels/star-list')) return reply({}, label ? 200 : 404);
		if (url.endsWith('/labels')) { label = true; return reply({}); }
		if (method === 'GET') return reply(issue?.state === 'open' ? [issue] : []);
		if (method === 'POST' && url.endsWith('/issues')) {
			issue = { number: 7, state: 'open', ...data, labels: data.labels.map((name) => ({ name })) };
		} else if (method === 'PATCH') {
			Object.assign(issue, data);
			if (data.labels) issue.labels = data.labels.map((name) => ({ name }));
		}
		return reply({});
	};
	await syncIssue('issue-token', 'owner/catalog', result, body);
	assert.equal(writes.length, 2, 'create one label and one issue');
	await syncIssue('issue-token', 'owner/catalog', result, body);
	assert.equal(writes.length, 2, 'identical results must not create or update issues');
	await syncIssue('issue-token', 'owner/catalog', result, body + '\nUpdated');
	assert.equal(writes.at(-1)[0], 'PATCH');
	const updatedCount = writes.length;
	await syncIssue('issue-token', 'owner/catalog', result, body + '\nUpdated');
	assert.equal(writes.length, updatedCount);
	await syncIssue('issue-token', 'owner/catalog', { missing: [], extra: [] }, '');
	assert.equal(issue.state, 'closed');
	assert.equal(writes.at(-2)[2].body, 'All starred repos are in the catalog.');
	const count = writes.length;
	await syncIssue('issue-token', 'owner/catalog', { missing: [], extra: [] }, '');
	assert.equal(writes.length, count, 'no repeated comments when no open issue remains');
} finally {
	globalThis.fetch = originalFetch;
}

try {
	const publicMeta = { ...metadata, private: false };
	const source = 'A synth for MPC Sample, run from an SD card.';
	const inspect = (md, release, meta = publicMeta) => submissionReview(meta, md, new Set(), [], release);
	const stable = async () => ({ tag_name: 'v1', draft: false, prerelease: false, body: 'Not tested on the MPC Sample.' });
	const report = (await inspect(source, stable)).join(' ');
	assert.match(report, /Suggested section: apps/);
	assert.match(report, /Release notes.*Not tested on the MPC Sample/);
	assert.match(report, /v1/);
	assert.match(report, /sd-card/);
	const unclear = (await inspect('MPC Sample support planned.', async () => null)).join(' ');
	assert.match(unclear, /Manual review.*support unclear/);
	assert.match(unclear, /README: MPC Sample support planned/);
	assert.match(unclear, /No stable release/);
	assert.deepEqual(await inspect(source, async () => { throw Error('sensitive failure'); }), ['Evidence unavailable — verify upstream manually.']);
	assert.deepEqual(await inspect(source, stable, { ...metadata, private: true }), []);
	let branch = false;
	let content = null;
	let pull = null;
	let validationCount = 0;
	let reviewCount = 0;
	let passed = true;
	let forbidden = false;
	const mutations = [];
	const ghCalls = [];
	let lastBodyFile;
	globalThis.fetch = async (url, options) => {
		assert.equal(options.headers.Authorization, 'Bearer write-token');
		const data = options.body && JSON.parse(options.body);
		if (options.method !== 'GET') mutations.push([url, data]);
		if (url.endsWith('/git/ref/heads/main')) return reply({ object: { sha: 'main-sha' } });
		if (url.includes('/git/ref/heads/auto/')) return reply({}, branch ? 200 : 404);
		if (url.includes('/contents/')) {
			if (options.method === 'GET') return reply(content ? { content: Buffer.from(content).toString('base64') } : {}, content ? 200 : 404);
			assert.equal(data.branch, 'auto/add-space-game');
			content = Buffer.from(data.content, 'base64').toString('utf8');
			return reply({});
		}
		if (url.endsWith('/git/refs')) {
			assert.equal(data.ref, 'refs/heads/auto/add-space-game');
			assert.equal(data.sha, 'main-sha');
			branch = true;
			return reply({});
		}
		if (url.endsWith('/labels/star-list')) return reply({});
		throw new Error(`Unexpected API call: ${url}`);
	};
	const hooks = {
		review: async () => {
			reviewCount++;
			return ['Verify: @example <img>'];
		},
		validate: async (candidate) => {
			validationCount++;
			assert.equal(candidate.yaml, content ?? draft.yaml);
			return { passed, output: passed ? 'All tests passed.' : 'schema <bad> & invalid' };
		},
		gh: (args, token) => {
			assert.equal(token, 'write-token');
			ghCalls.push(args);
			if (args[1] === 'list') return JSON.stringify(pull ? [{ url: pull }] : []);
			assert.equal(args[1], 'create');
			assert.equal(args[args.indexOf('--base') + 1], 'main');
			assert.equal(args[args.indexOf('--head') + 1], 'auto/add-space-game');
			assert.equal(args[args.indexOf('--label') + 1], 'star-list');
			assert.equal(args.includes('--draft'), !passed);
			lastBodyFile = args[args.indexOf('--body-file') + 1];
			const text = fs.readFileSync(lastBodyFile, 'utf8');
			assert.match(text, /\*\*GUESS\*\*/);
			assert.match(text, /Verify: &#64;example \\<img\\>/);
			if (!passed) assert.match(text, /schema &lt;bad&gt; &amp; invalid/);
			if (forbidden) throw Object.assign(new Error('HTTP 403'), { stderr: 'GitHub Actions is not permitted to create pull requests.' });
			pull = 'https://github.com/owner/catalog/pull/9';
			return pull + '\n';
		}
	};
	assert.equal(await syncPullRequest('write-token', 'owner/catalog', draft, 'https://example.com/list', hooks), 'https://github.com/owner/catalog/pull/9');
	assert.equal(mutations.length, 2, 'one branch and one YAML commit');
	assert.equal(validationCount, 1);
	assert.ok(!fs.existsSync(lastBodyFile), 'temporary PR body must be removed');
	await syncPullRequest('write-token', 'owner/catalog', draft, 'https://example.com/list', hooks);
	assert.equal(ghCalls.filter((args) => args[1] === 'create').length, 1, 'open PR must not be duplicated');
	assert.equal(reviewCount, 1, 'existing PR must not repeat evidence requests');
	assert.equal(content, draft.yaml);
	assert.equal(validationCount, 1, 'existing PR must not rerun validation or overwrite reviewed content');
	assert.equal(mutations.length, 2);
	pull = null;
	passed = false;
	content += '# Reviewer edits retained\n';
	await syncPullRequest('write-token', 'owner/catalog', draft, 'https://example.com/list', hooks);
	assert.equal(mutations.length, 2, 'retry must reuse the branch/file without overwriting it');
	pull = null;
	forbidden = true;
	await assert.rejects(syncPullRequest('write-token', 'owner/catalog', draft, 'https://example.com/list', hooks), /Allow GitHub Actions.*Settings > Actions > General > Workflow permissions/);
	assert.ok(!fs.existsSync(lastBodyFile), '403 must still remove the PR body file');
	await assert.rejects(syncPullRequest('write-token', 'owner/catalog', { ...draft, branch: 'main' }, 'https://example.com/list', hooks), /Refusing to write outside/);
} finally {
	globalThis.fetch = originalFetch;
}

const tempRoot = fs.realpathSync(os.tmpdir());
const validationWorkspace = fs.mkdtempSync(path.join(tempRoot, 'mpc-star-list-test-'));
try {
	fs.writeFileSync(path.join(validationWorkspace, 'package.json'), JSON.stringify({ scripts: { test: 'node -e "process.exit(0)"' } }));
	// GitHub can close idle connections while npm test runs. Let Node process those events.
	let yieldedDuringValidation = false;
	setImmediate(() => { yieldedDuringValidation = fs.existsSync(path.join(validationWorkspace, draft.path)); });
	assert.equal((await validateDraft(draft, validationWorkspace)).passed, true);
	assert.ok(yieldedDuringValidation, 'validation must not block socket cleanup');
	assert.ok(!fs.existsSync(path.join(validationWorkspace, draft.path)), 'successful validation must restore the catalog');
	fs.writeFileSync(path.join(validationWorkspace, 'package.json'), JSON.stringify({ scripts: { test: 'node -e "console.error(123);process.exit(1)"' } }));
	const failure = await validateDraft(draft, validationWorkspace);
	assert.equal(failure.passed, false);
	assert.match(failure.output, /123/);
	assert.ok(!fs.existsSync(path.join(validationWorkspace, draft.path)), 'failed validation must restore the catalog');
} finally {
	assert.equal(path.dirname(fs.realpathSync(validationWorkspace)), tempRoot);
	fs.rmSync(validationWorkspace, { recursive: true, force: true });
}

{
	const missingRepo = 'Owner/Brand-New-Sample-Tool';
	const fetchMock = `
let lookups = 0;
globalThis.fetch = async (url, options = {}) => {
  const body = options.body ? JSON.parse(options.body) : null;
  const href = String(url);
  const mode = process.env.PREVIEW_CASE;
  const ansi = '\\x1b[31mRed\\x1b[0m\\x07\\x9c';
  if (options.method !== 'GET' && !(href.endsWith('/graphql') && /^query\\b/.test(body?.query))) {
    throw new Error('Unexpected write: ' + href);
  }
  if (mode === 'list-error' || (mode === 'repo-error' && href.endsWith('/repos/${missingRepo}'))) throw new Error('Failed ' + ansi);
  const reply = (data, status = 200) => ({
    ok: status < 400,
    status,
    json: async () => data,
    text: async () => JSON.stringify(data)
  });
  if (href.includes('graphql') || (body && body.query)) {
    if (body?.variables?.user) {
      return reply({
        data: {
          user: {
            lists: {
              nodes: [{ id: 'list-1', slug: 'mpc-sample' }],
              pageInfo: { hasNextPage: false, endCursor: null }
            }
          }
        }
      });
    }
    return reply({
      data: {
        node: {
          items: {
            nodes: [{
              databaseId: 42,
              nameWithOwner: ${JSON.stringify(missingRepo)},
              description: 'A launcher tool for the Akai MPC Sample' + (mode ? ' Issue ' + ansi : ''),
              stargazerCount: 5
            }],
            pageInfo: { hasNextPage: false, endCursor: null }
          }
        }
      }
    });
  }
  if (href.endsWith('/repos/${missingRepo}')) {
    if (mode === 'missing') return reply({}, 404);
    if (mode === 'denied') return reply({}, 403);
    if (mode === 'offline' || mode === 'retry') {
      if (++lookups > 2) throw new Error('Too many attempts');
      if (mode === 'offline' || lookups === 1) throw new TypeError('fetch failed');
    }
    return reply({
      full_name: ${JSON.stringify(missingRepo)}, private: false,
      description: 'A launcher tool for the Akai MPC Sample' + (mode ? ' Draft ' + ansi : ''),
      topics: ['mpc-sample'],
      homepage: null
    });
  }
  if (mode === 'accepted' && href.endsWith('/readme')) {
    return reply({ content: Buffer.from('# Example ' + ansi + '\\nA synth for MPC Sample, run from an SD card.\\nFirmware 1.4.0.8 crashes ' + ansi).toString('base64') });
  }
  if (href.includes('/repos/${missingRepo}/readme') || href.endsWith('/releases/latest')) {
    if ((mode === 'retry-readme' && href.endsWith('/readme')) || (mode === 'retry-release' && href.endsWith('/releases/latest'))) {
      if (++lookups === 1) throw new TypeError('fetch failed');
      if (mode === 'retry-release') return reply({}, 403);
    }
    return reply({}, 404);
  }
  throw new Error('Unexpected star-list CLI fetch: ' + href);
};
`;
	const dry = spawnSync(
		process.execPath,
		['--import', `data:text/javascript,${encodeURIComponent(fetchMock)}`, starListScript, '--dry-run'],
		{
			encoding: 'utf8',
			cwd: root,
			env: {
				...process.env,
				STAR_LIST_TOKEN: 'tok',
				GITHUB_TOKEN: 'tok',
				GITHUB_REPOSITORY: '2wenty2wo/samplemods',
				STAR_LIST_USER: '2wenty2wo',
				STAR_LIST_SLUG: 'mpc-sample'
			}
		}
	);
	assert.equal(dry.status, 0, dry.stderr || dry.stdout);
	assert.match(dry.stdout, /missing: 1/);
	assert.match(dry.stdout, /Would open PR: Add .+/);
	assert.match(dry.stdout, /Branch: auto\/add-brand-new-sample-tool/);
	assert.match(dry.stdout, /repo: Owner\/Brand-New-Sample-Tool/);
	assert.match(dry.stdout, /\*\*GUESS\*\*/);
	assert.match(dry.stdout, /Dry run: no branch, PR or issue changes/);

	const runPreview = mode => spawnSync(process.execPath, ['--import', `data:text/javascript,${encodeURIComponent(fetchMock)}`, starListScript, '--preview-submissions'], {
		encoding: 'utf8', cwd: root, env: { ...process.env, PREVIEW_CASE: mode, STAR_LIST_TOKEN: 'tok', GITHUB_TOKEN: 'tok', GITHUB_REPOSITORY: 'owner/catalog' }
	});
	const missing = runPreview('missing');
	assert.equal(missing.status, 0, missing.stderr);
	assert.match(missing.stdout, /missing: 1/);
	assert.match(missing.stdout, /\[Owner\/Brand-New-Sample-Tool\].*repository unavailable/i);
	assert.doesNotMatch(missing.stdout, /Would open PR/);
	const denied = runPreview('denied');
	assert.equal(denied.status, 1);
	assert.match(denied.stderr, /HTTP 403/);
	const offline = runPreview('offline');
	assert.equal(offline.status, 1);
	assert.match(offline.stderr, /fetch failed/);
	for (const mode of ['retry', 'retry-readme']) {
		const recovered = runPreview(mode);
		assert.equal(recovered.status, 0, recovered.stderr);
		assert.match(recovered.stdout, /Held .*support unclear/);
	}
	const releaseDenied = runPreview('retry-release');
	assert.equal(releaseDenied.status, 1);
	assert.match(releaseDenied.stderr, /releases\/latest: HTTP 403/);
	const preview = runPreview('');
	assert.equal(preview.status, 0, preview.stderr);
	assert.match(preview.stdout, /Held .*support unclear/);
	assert.doesNotMatch(preview.stdout, /Would open PR/);
	assert.match(preview.stdout, /Dry run: no branch/);
	const accepted = runPreview('accepted');
	assert.equal(accepted.status, 0, accepted.stderr);
	assert.match(accepted.stdout, /Would open PR: Add .*\(apps\)/);
	assert.match(accepted.stdout, /Dry run: no branch, PR or issue changes/);
	assert.doesNotMatch(accepted.stdout, /[\x00-\x09\x0b-\x1f\x7f-\x9f]/);
	for (const phrase of ['Issue Red', 'Draft Red', 'crashes Red']) assert.ok(accepted.stdout.includes(phrase), phrase);
	for (const mode of ['repo-error', 'list-error']) {
		const failed = runPreview(mode);
		assert.equal(failed.status, 1);
		assert.equal(failed.stderr, (mode === 'repo-error' ? `${missingRepo}: ` : '') + 'Failed Red\n');
	}

	// Exercise the existing-PR log without a real gh executable or any GitHub writes.
	const existingMock = fetchMock + `
import childProcess from 'node:child_process';
import { syncBuiltinESMExports } from 'node:module';
childProcess.execFileSync = (cmd, args) => {
  if (cmd !== 'gh' || args.slice(0, 2).join(' ') !== 'pr list') throw new Error('Unexpected command');
  return JSON.stringify([{ url: 'https://github.com/owner/catalog/pull/7\\x1b[2J' }]);
};
syncBuiltinESMExports();
`;
	const existing = spawnSync(process.execPath, ['--import', `data:text/javascript,${encodeURIComponent(existingMock)}`, starListScript], {
		encoding: 'utf8', cwd: root, env: { ...process.env, PREVIEW_CASE: '', STAR_LIST_TOKEN: 'tok', GITHUB_TOKEN: 'tok', GITHUB_REPOSITORY: 'owner/catalog' }
	});
	assert.ok(existing.stdout.includes(`${missingRepo}: https://github.com/owner/catalog/pull/7\n`), existing.stderr);
	assert.equal(existing.status, 1, 'offline mock stops at issue sync');
	assert.match(existing.stderr, /Unexpected star-list CLI fetch: .*\/issues\?/);

	// Mock GitHub for both a retry and a new branch; capture the actual YAML upload.
	const creationMock = fetchMock + `
import childProcess from 'node:child_process';
import { syncBuiltinESMExports } from 'node:module';
import fs from 'node:fs';
const baseFetch = globalThis.fetch;
let releases = 0;
globalThis.fetch = async (url, options) => {
  if (!process.env.PREVIEW_CASE) {
    const reply = (data, status = 200) => ({ok: status === 200, status, json: async () => data});
    if (options.method === 'GET' && url.includes('/git/ref/heads/auto/')) return reply({}, 404);
    if (options.method === 'GET' && url.endsWith('/git/ref/heads/main')) return reply({object: {sha: 'main-sha'}});
    if (options.method === 'POST' && url.endsWith('/git/refs')) return reply({});
    if (options.method === 'PUT' && url.includes('/contents/')) {
      console.log('Uploaded YAML: ' + JSON.parse(options.body).content);
      return reply({});
    }
  }
  if (options.method === 'GET') {
    if (url.endsWith('/releases/latest')) releases++;
    if (url.includes('/git/ref/') || url.includes('/contents/') || url.endsWith('/labels/star-list'))
      return {ok:true, json: async () => ({content: Buffer.from('reviewed').toString('base64')})};
  }
  return baseFetch(url, options);
};
childProcess.execFile = (cmd, args, options, callback) => callback(null, 'ok', '');
childProcess.execFileSync = (cmd, args) => {
  if (cmd === 'gh' && args[1] === 'list') return '[]';
  if (cmd !== 'gh' || args[1] !== 'create' || releases !== 1) throw Error('Unexpected creation path');
  console.log(fs.readFileSync(args[args.indexOf('--body-file')+1], 'utf8'));
  return 'https://github.com/owner/catalog/pull/8';
};
syncBuiltinESMExports();
`;
	const runCreation = mode => spawnSync(process.execPath, ['--import', `data:text/javascript,${encodeURIComponent(creationMock)}`, starListScript], {
		encoding: 'utf8', cwd: root, env: { ...process.env, PREVIEW_CASE: mode, STAR_LIST_TOKEN: 'tok', GITHUB_TOKEN: 'tok', GITHUB_REPOSITORY: 'owner/catalog' }
	});
	const created = runCreation('accepted');
	assert.match(created.stdout, /Evidence for review.*Suggested section: apps/s, created.stderr);
	assert.match(created.stderr, /Unexpected star-list CLI fetch: .*\/issues\?/);
	const held = runCreation('');
	assert.match(held.stdout, /Evidence for review.*Manual review: MPC Sample support unclear/s, held.stderr);
	assert.match(held.stdout, /owner\/catalog\/pull\/8/);
	assert.match(held.stderr, /Unexpected star-list CLI fetch: .*\/issues\?/);
	const original = draftEntry({ full_name: missingRepo, description: 'A launcher tool for the Akai MPC Sample',
		topics: ['mpc-sample'], homepage: null, private: false }, '', new Set(), liveEntries);
	assert.deepEqual(held.stdout.match(/^Uploaded YAML: .*$/gm), [`Uploaded YAML: ${Buffer.from(original.yaml).toString('base64')}`]);

	const noToken = spawnSync(process.execPath, [starListScript], {
		encoding: 'utf8',
		cwd: root,
		env: {
			...process.env,
			STAR_LIST_TOKEN: '',
			GITHUB_TOKEN: '',
			GH_TOKEN: '',
			GITHUB_REPOSITORY: ''
		}
	});
	assert.notEqual(noToken.status, 0);
	assert.equal(
		noToken.stderr.trim(),
		'A GitHub token is required. Add a STAR_LIST_TOKEN repository secret containing a classic or fine-grained PAT with public read access to the user star list.'
	);
}

console.log(
	'Star-list checks passed: comparison, draft generation, PR idempotency, failed validation, permissions and cleanup, CLI dry-run.'
);

// readBody: responses with no stream (test doubles, some fetch shims) fall back to text() and keep the cap.
const { readBody } = await import('./check-star-list.js');
const textOnly = (text) => ({ headers: new Headers(), body: null, text: async () => text });
assert.equal(await readBody(textOnly('héllo'), 10), 'héllo');
await assert.rejects(readBody(textOnly('éééééé'), 10), /Body over 10 bytes/, 'cap counts bytes, not characters');
