import assert from 'node:assert/strict';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {
	TITLE,
	parseListedBuilds,
	scanEntry,
	scanFlags,
	formatIssueBody,
	syncFirmwareIssue,
	isPositiveSupport,
	partitionFlags,
	mergeFirmware,
	parseFirmwareField,
	applyFirmwareUpdate,
	draftFirmwarePullRequest,
	syncFirmwarePullRequests,
	planFirmwareActions,
	formatDryRun,
	formatSyncSummary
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

assert.equal(isPositiveSupport('Requires firmware 1.4.0.8 for Developer Mode.'), true);
assert.equal(isPositiveSupport('Supported stock firmware: 1.3.0.12, 1.4.0.7 and 1.4.0.8.'), true);
assert.equal(isPositiveSupport('Tested on 1.4.0.8'), true);
assert.equal(isPositiveSupport('Does not work on 1.4.0.7.'), false);
assert.equal(isPositiveSupport('Mentions firmware 1.4.0.8 in passing.'), false);
assert.equal(isPositiveSupport('Crashes on firmware 1.4.0.8.'), false, 'crash claims are not affirmative');
assert.equal(isPositiveSupport('Support for firmware 1.4.0.8 is planned.'), false, 'planned support is not affirmative');
assert.equal(isPositiveSupport(''), false);

const crashFlags = scanEntry(base, { readme: 'Crashes on firmware 1.4.0.8.' });
assert.deepEqual(partitionFlags(crashFlags).auto, [], 'crash line → issue only');
assert.equal(partitionFlags(crashFlags).review.length, 1);

const plannedFlags = scanEntry(base, { readme: 'Support for firmware 1.4.0.8 is planned.' });
assert.deepEqual(partitionFlags(plannedFlags).auto, [], 'planned support → issue only');
assert.equal(partitionFlags(plannedFlags).review.length, 1);

const foundOsLine = 'An Akai MPC Sample on firmware 1.3.0.12, 1.4.0.7 or 1.4.0.8. Found OS has been tested on 1.4.0.8 only; the runtime under it starts on all three.';
assert.equal(isPositiveSupport(foundOsLine), true);
const foundOsEntry = { id: 'found-os', section: 'apps', record: { name: 'Found OS' } };
const foundOsFlags = scanEntry(foundOsEntry, { readme: foundOsLine });
assert.deepEqual(foundOsFlags.map((flag) => flag.build), ['1.3.0.12', '1.4.0.7', '1.4.0.8']);
const foundOsPartition = partitionFlags(foundOsFlags);
assert.equal(foundOsPartition.auto.length, 3);
assert.equal(foundOsPartition.review.length, 0);
assert.equal(
	draftFirmwarePullRequest(foundOsEntry, foundOsPartition.auto).firmware,
	'1.3.0.12, 1.4.0.7, 1.4.0.8',
	'Found OS requirements line → PR with all three builds'
);

const testedFlags = scanEntry(base, { readme: 'Tested on 1.4.0.8' });
assert.deepEqual(testedFlags.map((flag) => flag.build), ['1.4.0.8']);
assert.equal(partitionFlags(testedFlags).auto.length, 1, 'Tested on → PR');
assert.equal(partitionFlags(testedFlags).review.length, 0);

const positiveFlags = scanEntry(base, {
	readme: 'Supported stock firmware: 1.3.0.12, 1.4.0.7 and 1.4.0.8.'
});
assert.deepEqual(positiveFlags.map((flag) => flag.build), ['1.4.0.7', '1.4.0.8']);
const positivePartition = partitionFlags(positiveFlags);
assert.equal(positivePartition.auto.length, 2);
assert.equal(positivePartition.review.length, 0);
const positiveDraft = draftFirmwarePullRequest(base, positivePartition.auto);
assert.equal(positiveDraft.branch, 'auto/firmware-demo');
assert.equal(positiveDraft.firmware, '1.3.0.12, 1.4.0.7, 1.4.0.8');
assert.match(applyFirmwareUpdate('name: Demo\nfirmware: 1.3.0.12\n', positiveDraft.firmware, positiveDraft.quote), /# "Supported stock firmware/);
assert.match(applyFirmwareUpdate('name: Demo\nfirmware: 1.3.0.12\n', positiveDraft.firmware, positiveDraft.quote), /firmware: 1\.3\.0\.12, 1\.4\.0\.7, 1\.4\.0\.8/);
assert.equal(mergeFirmware('1.3.0.12', ['1.4.0.8', '1.4.0.7']), '1.3.0.12, 1.4.0.7, 1.4.0.8');
assert.equal(
	mergeFirmware('1.3.0.12, 1.4.0.7 (v1.0.4+)', ['1.4.0.8']),
	'1.3.0.12, 1.4.0.7 (v1.0.4+), 1.4.0.8',
	'merge keeps annotations on existing builds'
);
assert.equal(parseFirmwareField('name: Demo\nfirmware: 1.3.0.12, 1.4.0.7 (v1.0.4+) # note\n'), '1.3.0.12, 1.4.0.7 (v1.0.4+)');
assert.equal(parseFirmwareField('name: Demo\n'), null);

const yamlBefore = [
	'name: Demo',
	'author: owner',
	'install: sd-card',
	'firmware: 1.3.0.12',
	'runs_on: [device]',
	''
].join('\n');
const yamlAfter = applyFirmwareUpdate(yamlBefore, '1.3.0.12, 1.4.0.8', 'Requires firmware 1.4.0.8.');
assert.match(yamlAfter, /^name: Demo$/m);
assert.match(yamlAfter, /^author: owner$/m);
assert.match(yamlAfter, /^install: sd-card$/m);
assert.match(yamlAfter, /^runs_on: \[device\]$/m);
assert.match(yamlAfter, /# "Requires firmware 1\.4\.0\.8\."\nfirmware: 1\.3\.0\.12, 1\.4\.0\.8/);
assert.equal(
	applyFirmwareUpdate('name: Demo\n', '1.4.0.8', 'Tested on 1.4.0.8'),
	'name: Demo\n# "Tested on 1.4.0.8"\nfirmware: 1.4.0.8\n'
);

assert.equal(
	draftFirmwarePullRequest(base, positivePartition.auto, {
		existingFirmware: '1.3.0.12, 1.4.0.7'
	}).firmware,
	'1.3.0.12, 1.4.0.7, 1.4.0.8',
	'draft can merge into fetched firmware that is ahead of the local checkout'
);
assert.equal(draftFirmwarePullRequest(base, []), null);
assert.throws(
	() => draftFirmwarePullRequest({ id: 'Bad_ID', section: 'apps', record: {} }, positivePartition.auto),
	/Refusing firmware PR/
);

const negativeFlags = scanEntry(base, { readme: 'Does not work on 1.4.0.7.' });
assert.deepEqual(negativeFlags.map((flag) => flag.build), ['1.4.0.7']);
const negativePartition = partitionFlags(negativeFlags);
assert.equal(negativePartition.auto.length, 0, 'Does not work on → issue only');
assert.equal(negativePartition.review.length, 1);
assert.match(formatIssueBody(negativePartition.review, '2wenty2wo/samplemods'), /Possible incompatibility/);

assert.deepEqual(
	scanEntry(
		{ ...base, record: { ...base.record, firmware: '1.3.0.12, 1.4.0.7, 1.4.0.8' } },
		{ readme: 'Supported stock firmware: 1.3.0.12, 1.4.0.7 and 1.4.0.8.' }
	),
	[],
	'already-listed builds produce nothing'
);

const originalFetch = globalThis.fetch;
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
		if (method === 'GET') return reply(issue?.state === 'open' ? [issue] : []);
		if (method === 'POST' && url.endsWith('/issues')) {
			issue = { number: 11, state: 'open', ...data, labels: data.labels.map((name) => ({ name })) };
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
	const prCalls = [];
	const apiCalls = [];
	const entriesById = new Map([[base.id, base]]);
	let yamlText = 'name: Demo\nauthor: owner\nfirmware: 1.3.0.12\n';
	let branchExists = false;
	let contentsMissing = false;
	const api = async (endpoint, _token, method = 'GET', body) => {
		apiCalls.push([method, endpoint, body]);
		if (endpoint.includes('/git/ref/heads/auto/firmware-demo')) {
			if (branchExists) return { object: { sha: 'branchsha' } };
			const error = new Error('missing');
			error.status = 404;
			throw error;
		}
		if (endpoint.includes('/git/ref/heads/main')) return { object: { sha: 'mainsha' } };
		if (endpoint.includes('/contents/') && method === 'GET') {
			if (contentsMissing) {
				const error = new Error('missing file');
				error.status = 404;
				throw error;
			}
			return { sha: 'filesha', content: Buffer.from(yamlText).toString('base64') };
		}
		if (method === 'POST' && endpoint.endsWith('/git/refs')) return {};
		if (method === 'PUT' && endpoint.includes('/contents/')) {
			const written = Buffer.from(body.content, 'base64').toString('utf8');
			assert.match(written, /firmware: 1\.3\.0\.12(?:, 1\.4\.0\.7)?, 1\.4\.0\.8/);
			assert.match(written, /# "Requires firmware 1\.4\.0\.8\."/);
			assert.match(written, /^name: Demo$/m);
			assert.match(written, /^author: owner$/m);
			return {};
		}
		return {};
	};
	const ghOk = (args) => {
		prCalls.push(args);
		if (args[0] === 'pr' && args[1] === 'list') return '[]';
		if (args[0] === 'pr' && args[1] === 'create') return 'https://github.com/owner/catalog/pull/99\n';
		throw new Error(`unexpected gh ${args.join(' ')}`);
	};
	const opened = await syncFirmwarePullRequests(
		'pr-token',
		'owner/catalog',
		entriesById,
		[{
			id: 'demo',
			section: 'apps',
			build: '1.4.0.8',
			quote: 'Requires firmware 1.4.0.8.',
			source: { type: 'readme' }
		}],
		{ api, gh: ghOk }
	);
	assert.equal(opened.length, 1);
	assert.equal(opened[0].firmware, '1.3.0.12, 1.4.0.8');
	assert.ok(prCalls.some((args) => args.includes('pr') && args.includes('create')));
	assert.ok(apiCalls.some(([method, endpoint]) => method === 'PUT' && endpoint.includes('/contents/')));
	assert.ok(apiCalls.some(([method, endpoint]) => method === 'POST' && endpoint.endsWith('/git/refs')));

	// Local checkout is stale; fetched YAML already has 1.4.0.7.
	yamlText = 'name: Demo\nauthor: owner\nfirmware: 1.3.0.12, 1.4.0.7\n';
	apiCalls.length = 0;
	prCalls.length = 0;
	const staleOpened = await syncFirmwarePullRequests(
		'pr-token',
		'owner/catalog',
		entriesById,
		[{
			id: 'demo',
			section: 'apps',
			build: '1.4.0.8',
			quote: 'Requires firmware 1.4.0.8.',
			source: { type: 'readme' }
		}],
		{ api, gh: ghOk }
	);
	assert.equal(staleOpened.length, 1);
	assert.equal(staleOpened[0].firmware, '1.3.0.12, 1.4.0.7, 1.4.0.8', 'merge into fetched YAML, not local record');
	const stalePut = apiCalls.find(([method, endpoint]) => method === 'PUT' && endpoint.includes('/contents/'));
	assert.match(Buffer.from(stalePut[2].content, 'base64').toString('utf8'), /firmware: 1\.3\.0\.12, 1\.4\.0\.7, 1\.4\.0\.8/);

	// Existing branch: reuse ref, do not create a new one.
	branchExists = true;
	yamlText = 'name: Demo\nauthor: owner\nfirmware: 1.3.0.12\n';
	apiCalls.length = 0;
	prCalls.length = 0;
	const branchOpened = await syncFirmwarePullRequests(
		'pr-token',
		'owner/catalog',
		entriesById,
		[{
			id: 'demo',
			section: 'apps',
			build: '1.4.0.8',
			quote: 'Requires firmware 1.4.0.8.',
			source: { type: 'readme' }
		}],
		{ api, gh: ghOk }
	);
	assert.equal(branchOpened.length, 1);
	assert.ok(!apiCalls.some(([method, endpoint]) => method === 'POST' && endpoint.endsWith('/git/refs')));
	branchExists = false;

	contentsMissing = true;
	apiCalls.length = 0;
	prCalls.length = 0;
	const missingFile = await syncFirmwarePullRequests(
		'pr-token',
		'owner/catalog',
		entriesById,
		[{
			id: 'demo',
			section: 'apps',
			build: '1.4.0.8',
			quote: 'Requires firmware 1.4.0.8.',
			source: { type: 'readme' }
		}],
		{ api, gh: ghOk }
	);
	assert.equal(missingFile.length, 0, 'skip when entry YAML is missing on the remote');
	contentsMissing = false;

	const missingEntry = await syncFirmwarePullRequests(
		'pr-token',
		'owner/catalog',
		new Map(),
		[{
			id: 'demo',
			section: 'apps',
			build: '1.4.0.8',
			quote: 'Requires firmware 1.4.0.8.',
			source: { type: 'readme' }
		}],
		{ api, gh: ghOk }
	);
	assert.equal(missingEntry.length, 0, 'skip flags with no matching catalog entry');

	prCalls.length = 0;
	const skipped = await syncFirmwarePullRequests(
		'pr-token',
		'owner/catalog',
		entriesById,
		[{
			id: 'demo',
			section: 'apps',
			build: '1.4.0.8',
			quote: 'Requires firmware 1.4.0.8.',
			source: { type: 'readme' }
		}],
		{
			api() { throw new Error('must not call api when a PR is already open'); },
			gh(args) {
				prCalls.push(args);
				if (args[0] === 'pr' && args[1] === 'list') {
					return JSON.stringify([{ url: 'https://github.com/owner/catalog/pull/98' }]);
				}
				throw new Error('must not create when a PR is already open');
			}
		}
	);
	assert.equal(skipped.length, 0, 'already-open firmware PR is left untouched');

	// Remote YAML already has the merged firmware + quote comment → no contents PUT.
	yamlText = 'name: Demo\nauthor: owner\n# "Requires firmware 1.4.0.8."\nfirmware: 1.3.0.12, 1.4.0.8\n';
	apiCalls.length = 0;
	prCalls.length = 0;
	const noopWrite = await syncFirmwarePullRequests(
		'pr-token',
		'owner/catalog',
		entriesById,
		[{
			id: 'demo',
			section: 'apps',
			build: '1.4.0.8',
			quote: 'Requires firmware 1.4.0.8.',
			source: { type: 'readme' }
		}],
		{ api, gh: ghOk }
	);
	assert.equal(noopWrite.length, 1);
	assert.ok(!apiCalls.some(([method]) => method === 'PUT'), 'unchanged YAML skips the contents write');
} finally {
	globalThis.fetch = originalFetch;
}

const planned = planFirmwareActions(
	[
		{ id: 'demo', section: 'apps', record: { name: 'Demo', firmware: '1.3.0.12' } },
		{ id: 'crashy', section: 'mods', record: { name: 'Crashy', firmware: '1.3.0.12' } }
	],
	{
		demo: { readme: 'Tested on 1.4.0.8\n', releases: [] },
		crashy: { readme: 'Crashes on firmware 1.4.0.7.\n', releases: [] }
	},
	'owner/catalog'
);
assert.equal(planned.autoDrafts.length, 1);
assert.equal(planned.autoDrafts[0].branch, 'auto/firmware-demo');
assert.equal(planned.review.length, 1);
assert.match(planned.body, /crashy/);
assert.match(
	formatDryRun(planned.autoDrafts, planned.review, planned.body),
	/Ready PR `auto\/firmware-demo`[\s\S]*Firmware builds mentioned upstream/
);
assert.equal(formatDryRun([], [], ''), 'Dry run: no firmware mentions to review.');
assert.equal(formatSyncSummary([{ url: 'https://example.com/1' }], []), 'opened 1 firmware PR; closed or cleared review issue.');
assert.equal(
	formatSyncSummary([{ url: 'a' }, { url: 'b' }], [{ id: 'x' }]),
	'opened 2 firmware PRs; synced review issue (1 flag).'
);
assert.equal(formatSyncSummary([], [{ id: 'x' }, { id: 'y' }]), 'synced review issue (2 flags).');
assert.match(
	draftFirmwarePullRequest(
		{ id: 'demo', section: 'apps', record: { firmware: '1.3.0.12' } },
		[{ id: 'demo', section: 'apps', build: '1.4.0.8', quote: 'Tested on 1.4.0.8' }]
	).title,
	/Add firmware 1\.4\.0\.8 to demo/
);
assert.match(
	draftFirmwarePullRequest(
		{ id: 'demo', section: 'apps', record: { name: 'Demo', firmware: '1.3.0.12' } },
		[
			{ id: 'demo', section: 'apps', build: '1.4.0.7', quote: 'Tested on 1.4.0.7' },
			{ id: 'demo', section: 'apps', build: '1.4.0.8', quote: 'Tested on 1.4.0.8' }
		]
	).title,
	/Add firmware 1\.4\.0\.7, 1\.4\.0\.8 to Demo/
);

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
