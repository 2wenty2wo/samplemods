import assert from 'node:assert/strict';
import { classify } from './discovery-queue.js';

const row = repo => ({ repo, line: `- [ ] [${repo}](https://github.com/${repo}): candidate` });
const rows = ['owner/demo', 'owner/other', 'External product'].map(row);
const added = (...lines) => ({
	filename: 'data/apps/new/app.yaml', status: 'added', additions: lines.length,
	patch: `@@ -0,0 +1,${lines.length} @@\n+${lines.join('\n+')}`,
});
const file = added('repo: "Owner/Demo" # source');
const get = async endpoint => {
	if (endpoint === 'repos/site/catalog/pulls?state=open&per_page=100') return [{ number: 7 }];
	if (endpoint === 'repos/site/catalog/pulls/7/files?per_page=100') return [file, { ...file, filename: 'README.md', patch: '+repo: owner/other' }];
	throw new Error(endpoint);
};
const scanned = [];
const ready = async repo => { scanned.push(repo); return 'Ready — verified ZIP'; };
const check = (items, read = get, inspect = ready, previous = '', day = 0) =>
	classify(items, 'site/catalog', read, inspect, previous, day);
async function withFile(entry) {
	const calls = [];
	const body = await check(rows.slice(0, 2), async endpoint => {
		calls.push(endpoint);
		return endpoint.includes('/files?') ? [entry] : get(endpoint);
	}, async () => 'Ready — verified ZIP');
	assert.equal(calls.length, 2);
	return body;
}
const inline = await withFile(added('description: |', '  url: https://github.com/owner/other',
	'downloads: [{ label: ZIP, url: https://github.com/Owner/Demo/releases/latest }]'));
assert.match(inline, /### In progress — #7\n\n- .*owner\/demo/);
assert.match(inline, /### Ready — verified ZIP\n\n- .*owner\/other/);
const modified = { ...file, status: 'modified', patch: '@@ -1 +1,2 @@\n name: Demo\n+repo: owner/demo' };
assert.equal(await withFile(modified), `### Ready — verified ZIP\n\n${rows[0].line}\n${rows[1].line}`);
const website = '@@ -0,0 +1 @@\n+website: https://github.com/Owner/Demo\n\\ No newline at end of file';
assert.match(await withFile({ ...file, patch: website }), /### In progress — #7\n\n- .*owner\/demo/);
for (const invalid of [
	{ ...file, patch: undefined },
	{ ...file, patch: '+repo: owner/demo' },
	added('not a mapping'),
	added('- repo: owner/demo'),
	{ ...file, additions: 2 },
	{ ...file, patch: '@@ -0,0 +1,2 @@\n+repo: owner/demo' },
	{ ...file, patch: '@@ -0,0 +2 @@\n+repo: owner/demo' },
	{ ...file, patch: '@@ -0,0 +1 @@\n repo: owner/demo' },
	added('repo: owner/demo', 'description: ['),
	added('repo: owner/demo', 'description: !!js/function "function () {}"'),
	added('repo: owner/demo', `description: ${'x'.repeat(65536)}`),
]) {
	assert.equal(await withFile(invalid), `### Waiting — incomplete PR check\n\n${rows[0].line}\n${rows[1].line}`);
}
const result = await check(rows);
assert.deepEqual(scanned, ['owner/other']);
assert.match(result, /^### Ready — verified ZIP\n\n- .*owner\/other/);
assert.match(result, /### In progress — #7\n\n- .*owner\/demo/);
assert.match(result, /### Waiting .*\n\n- .*External product/);
assert.equal(await check(rows, get, ready, result), result);
assert.doesNotMatch(await check(rows, async () => { throw new Error('offline'); }), /### Ready/);
assert.doesNotMatch(await check(rows, async () => Array(11).fill({ number: 9 })), /### Ready/);
assert.match(await check(rows, async () => [], async () => { throw new Error('network'); }), /### Waiting/);
assert.match(await check(rows, async () => [], ready, result), /### Ready[^#]*owner\/demo/);
const many = Array.from({ length: 25 }, (_, i) => row(`owner/fx${i}`));
scanned.length = 0;
let body = '';
for (let day = 0; day < 3; day++) {
	body = await check(many, async () => [], ready, body, day);
	assert.equal(scanned.length, (day + 1) * 10);
}
assert.equal(new Set(scanned).size, 25);
assert.doesNotMatch(body, /### Waiting/);
