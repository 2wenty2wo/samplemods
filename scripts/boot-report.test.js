import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as yaml from 'js-yaml';
import { parseBootReport, editBootReport, syncBootReport } from './boot-report.js';

const entries = [
	{ id: 'player', section: 'apps', record: { name: 'Player' } },
	{ id: 'sampleboot', section: 'tools', record: { firmware: '1.3.0.12, 1.4.0.8' } },
	{ id: 'mpselector', section: 'tools', record: { firmware: '1.4.0.8' } },
	{ id: 'hs-boot', section: 'tools', record: { firmware: '1.3.0.12, 1.4.0.8' } },
	{ id: 'atb', section: 'tools', record: { firmware: '1.4.0.8' } }
];
const fields = { Entry: 'https://samplemods.com/app/player/', Launcher: 'SampleBoot', Firmware: '1.4', 'Entry version': '_No response_', 'Launcher version': '1.0', Result: 'Booted', Notes: '_No response_' };
const body = (changes = {}) => Object.entries({ ...fields, ...changes }).map(([key, value]) => `### ${key}\n\n${value}`).join('\n\n');
const report = parseBootReport(body(), entries);
assert.equal(report.id, 'player');
assert.equal(report.fields['Entry version'], '');
for (const Entry of ['player', '/app/player/', 'https://samplemods.com/mod/player/?ref=test#notes']) {
	assert.equal(parseBootReport(body({ Entry }), entries).id, 'player');
}
for (const changes of [
	{ Entry: '../player' }, { Entry: 'https://other.example/app/player/' }, { Entry: '$(echo secret)' },
	{ Entry: 'missing' }, { Entry: 'sampleboot' }, { Launcher: 'constructor' },
	{ Firmware: 'Not sure' }, { Firmware: '1.4.0.8' }, { Result: 'maybe' },
	{ Launcher: 'MP Selector', Firmware: '1.3' }
]) assert.throws(() => parseBootReport(body(changes), entries));
assert.throws(() => parseBootReport(`${body()}\n\n### Firmware\n\n1.3`, entries), /only one Firmware/);
assert.equal(parseBootReport(body({ Launcher: 'MP Selector' }), entries).launcherId, 'mpselector');
const launcherForm = yaml.load(readFileSync(new URL('../.github/ISSUE_TEMPLATE/boot-report.yml', import.meta.url), 'utf8'));
const launcherOptions = launcherForm.body.find((field) => field.id === 'launcher').attributes.options;
assert.ok(launcherOptions.includes('Antonio the Bouncer'), 'ATB is selectable in the public report form');
for (const Launcher of launcherOptions) {
	assert.ok(parseBootReport(body({ Launcher }), entries).launcherId, `form launcher ${Launcher} is accepted by the parser`);
}
const atbReport = parseBootReport(body({ Launcher: 'Antonio the Bouncer' }), entries);
assert.equal(atbReport.launcherId, 'atb');
assert.equal(parseBootReport(body({ Launcher: 'Antonio the Bouncer', Result: "Didn't boot" }), entries).result, "Didn't boot");
assert.throws(() => parseBootReport(body({ Launcher: 'Antonio the Bouncer', Firmware: '1.3' }), entries), /does not list firmware 1.3/);
assert.throws(() => parseBootReport(body({ Launcher: 'Antonio the Bouncer', Entry: 'atb' }), entries), /rather than the launcher itself/);

const source = '# Keep this comment\nname: Launcher\nfirmware: 1.3.0.12, 1.4.0.8\ncompatible:\n  - player # existing pair\ncompatible_firmware:\n  # Keep version evidence\n  player: ["1.3"] # keep inline\nrepo: owner/launcher\n';
const success = editBootReport(source, report, 10).text;
assert.ok(success.includes('# Keep version evidence\n  # Boot report #10\n  player: ["1.3", 1.4] # keep inline'));
assert.equal(success.replace('  # Boot report #10\n', '').replace('["1.3", 1.4]', '["1.3"]'), source);
assert.match(editBootReport(success, report, 10).message, /already recorded/);
const failure = { ...report, result: "Didn't boot" };
assert.equal(editBootReport(source, { ...failure, firmware: '1.3' }, 10).review, true);
assert.equal(editBootReport(source + 'no_boot:\n  player: [1.4]\n', report, 10).review, true);
const failed = editBootReport(source, failure, 10).text;
assert.deepEqual(yaml.load(failed).no_boot, { player: [1.4] });
assert.match(editBootReport(failed, failure, 10).message, /already recorded/);
assert.match(editBootReport('name: Launcher\n', failure, 10).message, /not listed/);
const importedFailure = editBootReport('name: Launcher\n', failure, 10, {}).text;
assert.deepEqual(yaml.load(importedFailure), { name: 'Launcher', compatible: ['player'], no_boot: { player: [1.4] } });
const inserted = editBootReport('name: Launcher\r\n# final comment', report, 10).text;
assert.ok(!/(?<!\r)\n/.test(inserted), 'CRLF preserved');
assert.ok(inserted.startsWith('name: Launcher\r\n# final comment\r\n'));
assert.deepEqual(yaml.load(inserted), { name: 'Launcher', compatible: ['player'], compatible_firmware: { player: [1.4] } });
const duplicateKeys = source.replace('compatible_firmware:', 'no_boot:\n  player: [1.3]\ncompatible_firmware:');
assert.deepEqual(yaml.load(editBootReport(duplicateKeys, report, 10).text).no_boot, { player: [1.3] }, 'edit stays inside the requested map');
assert.throws(() => editBootReport('compatible: [another]\n', report, 10), /formatting/);
assert.throws(() => editBootReport(source.replace('["1.3"] # keep inline', '\n    - 1.3'), report, 10), /one-line/);
assert.throws(() => editBootReport(source, { ...report, id: 'x\nmalicious: true' }, 10), /Invalid/);

function fixture({ issueBody = body(), text = source, pulls = [], branch = false, labels = ['boot-report'], compat = {}, earlier = [] } = {}) {
	const calls = [];
	const comments = [];
	const issue = { number: 10, state: 'open', body: issueBody, labels: labels.map((name) => ({ name })), user: { login: 'reporter' } };
	const api = async (url, token, method = 'GET', data) => {
		assert.equal(token, 'fixture-token');
		calls.push({ url, method, data });
		if (method === 'GET' && url.endsWith('/issues/10')) return issue;
		if (method === 'GET' && url.includes('/comments?')) return comments;
		if (method === 'GET' && url.includes('/issues?')) {
			assert.match(url, /state=all&labels=boot-report&creator=reporter&/);
			if (typeof earlier === 'function') return earlier(Number(url.match(/&page=(\d+)/)[1]));
			return url.endsWith("&page=1") ? [...earlier, issue] : [];
		}
		if (method === 'GET' && url.includes('/pulls?')) return pulls;
		if (method === 'GET' && url.endsWith('/git/ref/heads/auto/boot-report-10')) {
			if (branch) return { object: { sha: 'existing' } };
			throw Object.assign(new Error('Not found'), { status: 404 });
		}
		if (method === 'GET' && url.endsWith('/git/ref/heads/main')) return { object: { sha: 'main-sha' } };
		if (method === 'GET' && /\/contents\/data\/tools\/(?:sampleboot|mpselector|atb)\/tool\.yaml\?ref=main-sha$/.test(url)) return { encoding: 'base64', content: Buffer.from(text).toString('base64') };
		if (method === 'GET' && url.endsWith('/git/commits/main-sha')) return { tree: { sha: 'main-tree' } };
		if (method === 'GET' && url.endsWith('/labels/needs-review')) return { name: 'needs-review' };
		if (method === 'POST' && url.endsWith('/issues/10/comments')) { comments.push({ id: 1, body: data.body, user: { type: 'Bot' } }); return {}; }
		if (method === 'PATCH' && url.endsWith('/issues/comments/1')) { comments[0].body = data.body; return {}; }
		if (method === 'POST' && url.endsWith('/issues/10/labels')) return [];
		if (method === 'POST' && url.endsWith('/git/trees')) return { sha: 'next-tree' };
		if (method === 'POST' && url.endsWith('/git/commits')) return { sha: 'next-commit' };
		if (method === 'POST' && url.endsWith('/git/refs')) return {};
		if (method === 'POST' && url.endsWith('/pulls')) {
			const pull = { html_url: 'https://github.com/test/catalog/pull/20' }; pulls.push(pull); return pull;
		}
		throw new Error(`Unexpected API call: ${method} ${url}`);
	};
	return { calls, comments, issue, run: () => syncBootReport('fixture-token', 'test/catalog', 10, entries, { api, compat }) };
}

const happy = fixture({ issueBody: body({ Notes: '$(echo secret) @owner #999 <script>alert(1)</script>' }) });
assert.match(await happy.run(), /PR opened/);
const tree = happy.calls.find((call) => call.url.endsWith('/git/trees')).data;
assert.deepEqual(tree.tree.map((file) => file.path), ['data/tools/sampleboot/tool.yaml']);
assert.equal(tree.tree[0].content, success);
const pull = happy.calls.find((call) => call.method === 'POST' && call.url.endsWith('/pulls')).data;
assert.equal(pull.head, 'auto/boot-report-10');
assert.equal(pull.draft, false);
assert.match(pull.body, /^Closes #10/);
assert.ok(!pull.body.includes('@owner') && !pull.body.includes('<script>'), 'report text is escaped');
assert.match(pull.body, /Generated with \[Claude Code\]/);
assert.match(await happy.run(), /already exists/);
assert.equal(happy.calls.filter((call) => call.method === 'POST' && call.url.endsWith('/pulls')).length, 1);
assert.equal(happy.comments.length, 1, 'one bot reply is updated');
assert.ok(!happy.calls.some((call) => call.method === 'PATCH' && call.url.includes('/git/')));

const atb = fixture({ issueBody: body({ Launcher: 'Antonio the Bouncer' }), text: 'name: Antonio the Bouncer\nfirmware: 1.4.0.8\n' });
assert.match(await atb.run(), /PR opened/);
const atbTree = atb.calls.find((call) => call.url.endsWith('/git/trees')).data;
assert.deepEqual(atbTree.tree.map((file) => file.path), ['data/tools/atb/tool.yaml']);
assert.deepEqual(yaml.load(atbTree.tree[0].content).compatible_firmware, { player: [1.4] });

for (const options of [
	{ issueBody: body({ Firmware: 'Not sure' }) },
	{ text: success },
	{ text: source + 'no_boot:\n  player: [1.4]\n' },
	{ text: source, issueBody: body({ Result: "Didn't boot", Firmware: '1.3' }) },
	{ text: 'name: Launcher\n', issueBody: body({ Result: "Didn't boot" }) },
	{ pulls: [{ html_url: 'https://github.com/test/catalog/pull/21' }] },
	{ branch: true },
	{ labels: [] }
]) {
	const state = fixture(options);
	await state.run(); await state.run();
	assert.ok(state.comments.length <= 1, 'repeat triggers do not spam comments');
	assert.ok(!state.calls.some((call) => call.method !== 'GET' && /\/(?:git|pulls)(?:\/|$)/.test(call.url)), 'no branch or PR mutation');
}
const recent = new Date().toISOString();
const busy = fixture({ earlier: [1, 2, 3, 4, 5].map((number) => ({ number, state: 'closed', created_at: recent })) });
assert.match(await busy.run(), /5 or more other boot reports this week/, 'closed reports still count: their bot PRs stay open');
assert.ok(!busy.calls.some((call) => call.method !== 'GET' && /\/(?:git|pulls)(?:\/|$)/.test(call.url)), 'no branch or PR past the per-author cap');
const four = fixture({ earlier: [
	...[1, 2, 3, 4].map((number) => ({ number, created_at: recent })),
	{ number: 11, created_at: recent }, { number: 7, pull_request: {}, created_at: recent }, { number: 3, created_at: '2020-01-01T00:00:00Z' }
] });
assert.match(await four.run(), /PR opened/, 'later reports, PRs and reports older than a week do not count');
// 100 newer reports fill page 1; the 5 older ones this week on page 2 still count.
const paged = fixture({ earlier: (page) => page === 1
	? Array.from({ length: 100 }, (_, i) => ({ number: 200 + i, created_at: recent }))
	: [1, 2, 3, 4, 5].map((number) => ({ number, created_at: recent })) });
assert.match(await paged.run(), /5 or more other boot reports/, 'newer reports cannot push older ones off the first page');
const ghost = fixture();
ghost.issue.user = null;
assert.match(await ghost.run(), /PR opened/, 'a deleted account skips the cap instead of counting everyone');
assert.ok(!ghost.calls.some((call) => call.url.includes('/issues?')));
const conflict = fixture({ text: source + 'no_boot:\n  player: [1.4]\n' });
await conflict.run();
assert.ok(conflict.calls.some((call) => call.method === 'POST' && call.data?.labels?.includes('needs-review')));
const imported = fixture({ text: 'name: Launcher\n', issueBody: body({ Result: "Didn't boot" }), compat: { sampleboot: { entries: { player: {} } } } });
assert.match(await imported.run(), /PR opened/);
for (const [Launcher, launcherId, firmware, Firmware, row] of [
	['MP Selector', 'mpselector', '1.4.0.8', '1.4', { versions: '1.0' }],
	['SampleBoot', 'sampleboot', '1.3.0.12, 1.4.0.8', '1.3', { versions: '1.0' }],
	['SampleBoot', 'sampleboot', '1.3.0.12, 1.4.0.8', '1.4', { versions_1_4: '1.0' }]
]) {
	for (const Result of ['Booted', "Didn't boot"]) {
		const state = fixture({
			text: `name: Launcher\nfirmware: ${firmware}\n`, issueBody: body({ Launcher, Firmware, Result }),
			compat: { [launcherId]: { entries: { player: row } } }
		});
		assert.match(await state.run(), Result === 'Booted' ? /already recorded/ : /conflicts/);
		assert.equal(state.comments.length, 1, 'imported results receive a reply');
		assert.equal(state.calls.some((call) => call.data?.labels?.includes('needs-review')), Result === "Didn't boot");
		assert.ok(!state.calls.some((call) => call.method !== 'GET' && /\/(?:git|pulls)(?:\/|$)/.test(call.url)), 'imported results do not change YAML or open a PR');
	}
}
for (const versions_1_4 of [undefined, '', '-', 'Not yet']) {
	const state = fixture({
		text: 'name: Launcher\nfirmware: 1.3.0.12, 1.4.0.8\n', issueBody: body({ Result: "Didn't boot" }),
		compat: { sampleboot: { entries: { player: { versions: '1.0', versions_1_4 } } } }
	});
	assert.match(await state.run(), /PR opened/, 'unknown 1.4 evidence and a successful 1.3 boot do not conflict');
}
const longReport = fixture({ issueBody: body({ Notes: '#'.repeat(60000) }) });
await longReport.run();
assert.ok(longReport.calls.find((call) => call.method === 'POST' && call.url.endsWith('/pulls')).data.body.length < 10000);
console.log('Boot report checks passed: parser, minimal YAML edits, conflicts, imported pairs, safe branches and idempotent replies.');
