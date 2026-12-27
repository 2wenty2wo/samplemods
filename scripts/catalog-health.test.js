import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import * as health from './catalog-health.js';

const a = { id: 'demo', section: 'apps', record: { repo: 'Maker/App' }, media: [] };
const gone = { ...a, id: 'gone', record: { repo: 'Maker/Gone', status: 'removed' } };
const observations = (failed, stale, old) => health.repoState([a, gone], new Set(failed), new Set(stale), old);
const first = observations(['Maker/App'], ['Maker/App', 'Maker/Gone']);
assert.deepEqual(first, { 'Maker/App': 1 });
const second = observations(['Maker/App'], ['Maker/App'], first);
assert.deepEqual(second, { 'Maker/App': 2, 'Maker/Gone': 'returned' });
assert.deepEqual(observations([], ['Maker/App', 'Maker/Gone'], second), second);
assert.deepEqual(observations([], [], second), { 'Maker/Gone': 'returned' });
assert.deepEqual(observations(['Maker/Gone'], ['Maker/Gone'], second), { 'Maker/Gone': 1 });

const entries = [a, gone, { ...a, id: 'other', record: { requires: ['gone'], hosts: ['lost'] } }];
const gh = { 'Maker/App': { full_name: 'Maker/New' } };
const report = (state, old, data = gh) => health.render(entries, data, state, () => '', old);
assert.doesNotMatch(report({ repos: first }), /404/);
const body = report({ repos: second });
assert.match(body, /Critical[\s\S]*404/);
assert.match(body, /reachable/);
assert.match(body, /removed.*gone/);
assert.match(body, /missing.*lost/);
assert.doesNotMatch(body, /renamed/);
const healthy = report({});
assert.match(healthy, /renamed.*Maker\/New/);
assert.match(healthy, /README/);
assert.match(healthy, /screenshot/);
assert.doesNotMatch(healthy, /logo/);
const mediaReport = (media, old, entry = a) => health.render([{ ...entry, media }], {}, {}, () => '', old);
// Previous report keys for this fixture, before logo reminders were retired.
const combinedTick = '- [X] demo — Optional: screenshot and logo <!-- health:151755acfe443a0328ca1e06 -->';
const logoTick = '- [x] demo — Optional: logo <!-- health:5956bc1fb0270e9eccbd871e -->';
const migrated = mediaReport([], combinedTick);
assert.match(migrated, /\[x\].*Optional: screenshot <!--/);
assert.equal(mediaReport(['logo.webp'], migrated), migrated);
assert.equal(mediaReport(['screenshots/01.webp'], combinedTick), '');
assert.match(mediaReport([], logoTick), /\[ \].*Optional: screenshot/);
assert.match(mediaReport([], combinedTick, { ...a, record: { repo: 'Other/App' } }), /\[ \].*Optional: screenshot/);
const checked = healthy.replaceAll('[ ]', '[x]');
assert.equal(report({}, checked), checked);
assert.match(report({}, checked, { 'Maker/App': { full_name: 'Maker/Next' } }), /\[ \].*Maker\/Next/);
assert.doesNotMatch(report({}, checked, { 'Maker/App': { full_name: 'demo\n@everyone' } }), /@everyone/);

const suite = { ...a, record: { repo: 'Maker/App', downloads: [{ path: 'downloads/a-*-mpc.zip' }] } };
const copy = { ...suite, id: 'copy' };
const other = { ...a, id: 'separate', record: { repo: 'maker/app', release_prefix: 'other-' } };
const scoped = (releases, latest_release) => health.render([other], { 'maker/app': { releases, latest_release } }, {}, () => 'ok');
assert.match(scoped([{tag:'new-1'}], {tag:'new-2'}), /Release prefix/);
assert.doesNotMatch(scoped([{tag:'new-1'}], {tag:'other-2'}), /Release prefix/);
assert.match(scoped([{tag:'new-1'}]), /Release prefix/);
assert.doesNotMatch(scoped([{tag:'other-1'}]), /Release prefix/);
const suiteReport = packages => health.render([suite, copy, other], { 'Maker/App': { packages } }, {}, () => 'ok');
assert.match(suiteReport({}), /button omitted/);
assert.match(suiteReport({}), /overlap.*demo/);
assert.doesNotMatch(suiteReport({}), /separate.*overlap/);
assert.match(suiteReport({ 'downloads/a-*-mpc.zip': { held: true } }), /last good/);
assert.doesNotMatch(suiteReport({ 'downloads/a-*-mpc.zip': { url: 'x' } }), /button omitted|last good/);
assert.equal(health.render([gone], {}, {}, () => ''), '');
assert.throws(() => health.render(Array(800).fill(a), {}, {}, () => ''), /too large/);

const title = 'Catalog Health Report';
const trusted = { title, user: { login: 'samplemods-bot[bot]' }, number: 42, state: 'open', body: checked };
const fake = { ...trusted, user: { login: 'someone' } };
const writes = [];
async function sync(issues, makeBody, actual = trusted) {
	return health.sync('owner/catalog', makeBody, async (path, method, data) => {
		if (method) return writes.push({ path, method, data });
		if (!path.includes('?')) return actual;
		return path.endsWith('page=1') ? Array(100).fill(fake) : issues;
	});
}
await sync([fake], () => '');
await sync([{ ...trusted, pull_request: {} }], () => healthy);
assert.deepEqual(writes.splice(0), [{ path: 'repos/owner/catalog/issues', method: 'POST', data: { title, body: healthy } }]);
await sync([trusted], old => report({}, old));
assert.equal(writes.length, 0);
await assert.rejects(sync([trusted], () => body, { ...trusted, body: 'changed' }), /changed/);
await sync([trusted], () => body);
assert.deepEqual(writes.pop(), { path: 'repos/owner/catalog/issues/42', method: 'PATCH', data: { body } });
await sync([trusted], () => '');
assert.match(writes.pop().data.body, /No current/);

const fixed = 'https://github.com/Maker/App/releases/latest';
const link = { ...a, record: { repo: 'Maker/App', downloads: [{ url: fixed }], readme_path: 'docs/app.md' } };
const links = (count, repo = 'Maker/App', old = '') => health.render([link], gh, { repos: { 'Maker/App': count }, downloads: { [fixed]: count }, failed: { demo: { repo, path: 'docs/app.md' } } }, () => 'cached', old);
assert.doesNotMatch(links(1, 'Maker/Old'), /README refresh failed/);
assert.match(links(2, 'Maker/App', links(0).replaceAll('[ ]', '[x]')), /\[x\].*README refresh failed/);
assert.match(links(2), /404 or 410/);
assert.doesNotMatch(links(1), /404 or 410/);
assert.match(links(1), /README refresh failed/);
assert.doesNotMatch(health.render([{ ...link, record: { ...link.record, readme_link_only: true } }], gh, {}, () => ''), /Missing README content/);
assert.doesNotMatch(health.render([link, { ...link, id: 'second', record: { ...link.record, release_prefix: 'other' } }], gh, {}, () => 'ok'), /overlap/);

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'health-'));
try {
	fs.mkdirSync(path.join(dir, 'apps/demo'), { recursive: true });
	fs.writeFileSync(path.join(dir, 'apps/demo/app.yaml'), 'repo: Maker/App\n');
	fs.writeFileSync(path.join(dir, 'github.json'), JSON.stringify(gh));
	assert.match(await health.main(false, {}, dir), /Missing README/);
	fs.writeFileSync(path.join(dir, 'apps/demo/about.md'), '# About');
	assert.doesNotMatch(await health.main(false, {}, dir), /Missing README/);
	await assert.rejects(health.main(true, {}, dir), /health.json/);
	fs.writeFileSync(path.join(dir, 'health.json'), '{}');
	await assert.rejects(health.main(true, {}, dir), /credentials/);
	const env = { GITHUB_REPOSITORY: 'owner/catalog', GITHUB_TOKEN: 'fixture' };
	const result = await health.main(true, env, dir, (endpoint, token, method, payload) => {
		assert.equal(token, env.GITHUB_TOKEN);
		if (!method) return [];
		assert.equal(method, 'POST');
		assert.match(payload.body, /Maker\/New/);
	});
	assert.match(result, /Synced/);
} finally {
	fs.rmSync(dir, { recursive: true, force: true });
}
const script = fileURLToPath(new URL('./catalog-health.js', import.meta.url));
const preview = execFileSync(process.execPath, [script, '--dry-run'], { encoding: 'utf8' });
assert.doesNotMatch(preview, /Synced catalog/);
