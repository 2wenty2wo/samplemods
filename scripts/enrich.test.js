import assert from 'node:assert/strict';
import { render } from './catalog-health.js';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const fixture = fs.mkdtempSync(path.join(root, '.enrich-test-'));
const output = path.join(fixture, 'data', 'github.json');
const readme = path.join(fixture, 'data', 'readme', 'a.md');
const contributorsFile = path.join(fixture, 'data', 'contributors.json');
const mock = `
import assert from 'node:assert/strict';
let retried = false;
let transient = false;
if (process.env.TEST_RESET || process.env.TEST_RESERVE) globalThis.setTimeout = (fn, ms) => {
  assert.ok(ms >= 1000 && ms <= 65000);
  fn();
};
globalThis.fetch = async (url, { headers }) => {
  const repo = new URL(url).pathname.split('/')[3];
  assert.ok(['a', 'z', 'gone', 'samplemods'].includes(repo), 'only GitHub-backed entries or the catalog repo may trigger API requests');
  assert.equal(headers.Authorization, process.env.GITHUB_TOKEN ? 'Bearer test-token' : undefined);
  const reply = (data, status = 200, extra = {}) => ({ ok: status < 400, status, headers: new Headers({
    'x-ratelimit-resource': 'core', 'x-ratelimit-limit': '1000', 'x-ratelimit-reset': '1800000000',
    'x-ratelimit-remaining': url.includes('/samplemods/pulls?') ? (process.env.LOW_QUOTA ? '199' : '200') : '900', ...extra
  }), json: async () => data });
  if (url.includes('/2wenty2wo/samplemods/contributors')) {
    return reply([
      { login: '2wenty2wo', type: 'User', avatar_url: 'https://avatars.githubusercontent.com/u/1?v=4', html_url: 'https://github.com/2wenty2wo', contributions: 4 },
      { login: 'dependabot[bot]', type: 'Bot', avatar_url: 'https://avatars.githubusercontent.com/u/2?v=4', html_url: 'https://github.com/apps/dependabot', contributions: 2 },
      { login: 'claude', type: 'User', avatar_url: 'https://avatars.githubusercontent.com/u/3?v=4', html_url: 'https://github.com/claude', contributions: 9 }
    ]);
  }
  if (process.env.TEST_RESERVE && url.endsWith('/owner/a')) return reply({ full_name: 'owner/a' }, 200, { 'x-ratelimit-remaining': '100', 'x-ratelimit-reset': String(Math.floor(Date.now()/1000)+60) });
  if (process.env.ONLY_A) assert.equal(repo, 'a', 'unrelated repository requested');
  if (process.env.TEST_RESET && url.endsWith('/a/readme') && !retried) {
    retried = true;
    return reply({}, 403, { 'x-ratelimit-remaining': '0', 'x-ratelimit-reset': String(Math.floor(Date.now()/1000)+60) });
  }
  if (process.env.TEST_RESET && retried && url.endsWith('/owner/a')) throw new Error('restarted the repository');
  if (process.env.TEST_RESET && retried && url.endsWith('/a/readme') && !transient) {
    transient = true;
    return reply({}, 503);
  }
  if (process.env.FAIL_API && url.includes('/z/readme')) return reply({}, 503);
  if (process.env.FAIL_RELEASES_502 && url.includes('/a/releases?')) return reply({}, 502);
  if (process.env.BAD_QUOTA) return reply({}, 401, { 'x-ratelimit-remaining': 'test-token' });
  if (process.env.RATE_LIMIT) return reply({}, 403, { 'x-ratelimit-remaining': '0', 'x-ratelimit-reset': '1800000000' });
  if (process.env.GONE_404 && new URL(url).pathname === '/repos/owner/gone') return reply({}, 404);
  const absent = url.includes('/z/');
  const release = { tag_name: 'v1', name: 'First release', prerelease: false, published_at: '2026-01-01T00:00:00Z', html_url: 'https://github.com/owner/a/releases/tag/v1', body: '**Changes**' + 'x'.repeat(13000) };
  if (url.endsWith('/releases/latest')) return reply(release, absent ? 404 : 200);
  if (url.includes('/a/contents?')) {
    assert.ok(process.env.PACKAGE && !globalThis.fetchedRoot, 'only one root lookup for both ZIPs');
    globalThis.fetchedRoot = true;
    const sha = 'a'.repeat(40);
    assert.ok(url.endsWith('?ref=' + sha));
    return reply(['keys-2.0.0-portable.zip', 'organ-1.0.0-mpc.zip'].map(name => ({
      name, type: 'file', size: 100, download_url: 'https://raw.githubusercontent.com/owner/a/' + sha + '/' + name
    })), process.env.PACKAGE === 'missing' ? 404 : 200);
  }
  if (url.includes('/a/contents/downloads?')) {
    const sha = 'a'.repeat(40);
    assert.ok(url.endsWith('?ref=' + sha));
    return reply([{ name: 'echo-1.0.0-mpc.zip', type: 'file', size: 100,
      download_url: 'https://raw.githubusercontent.com/owner/a/' + sha + '/downloads/echo-1.0.0-mpc.zip' }], process.env.PACKAGE === 'missing' ? 404 : 200);
  }
  if (url.includes('/a/releases?') && process.env.PACKAGE) {
    const name = 'Fx-1.10.0-mpc.zip';
    const asset = { name, state: 'uploaded', size: 42, browser_download_url: 'https://github.com/owner/a/releases/download/Fx-v1.10.0/' + name };
    return reply([{ ...release, tag_name: 'Fx-v1.10.0', assets: process.env.PACKAGE === 'missing' ? [] : [asset] }]);
  }
  if (url.includes('/releases?')) {
    if (url.includes('owner/a') && process.env.EXPECT_PREFIX) assert.match(url, /per_page=100$/);
    if (process.env.BUSY && url.includes('owner/a')) return reply([
      ...Array.from({length: 13}, (_,i) => ({...release,tag_name:'other-'+i})),
      { ...release, tag_name: 'boot-invalid', published_at: 'invalid' },
      { ...release, tag_name: 'boot-3' },
      { ...release, tag_name: 'boot-2' },
      { ...release, tag_name: 'boot-4', published_at: '2026-02-01T00:00:00Z' },
      { ...release, tag_name: 'boot-1' }]);
    if (url.includes('owner/z') || (url.includes('owner/a') && !process.env.EXPECT_PREFIX)) assert.match(url, /per_page=3/);
    return reply(absent ? [] : [release, { ...release, tag_name: 'v0.9', prerelease: true, body: null }]);
  }
  if (url.includes('/contents/')) {
    const target = new URL(url);
    assert.equal(target.searchParams.get('ref'), 'develop', 'readme_path is read from the default branch');
    const file = target.pathname.split('/contents/')[1];
    assert.ok(!/[ ]/.test(file), 'readme_path segments are URL-encoded');
    const name = decodeURIComponent(file);
    if (name.includes('missing') && !process.env.RECOVER_OVERRIDE) return reply({ message: 'Not Found' }, 404);
    if (name.includes('503')) return reply({}, 503);
    return reply({ type: 'file', encoding: 'base64', path: name, content: Buffer.from('# ' + name + '\\r\\nOverride').toString('base64') });
  }
  if (url.endsWith('/readme')) return reply({ encoding: 'base64', path: 'docs/README.md', content: Buffer.from('# A\\r\\nREADME').toString('base64') }, absent || process.env.NO_README ? 404 : 200);
  if (url.includes('/contributors?')) return reply(absent ? [] : [{ login: 'one' }], absent ? 204 : 200, absent ? {} : { link: '<https://api.github.com/repos/owner/a/contributors?anon=true&per_page=1&page=7>; rel="last"' });
  if (url.includes('/commits?')) return reply(absent ? {} : [{ sha: 'a'.repeat(40), commit: { committer: { date: '2026-01-02T00:00:00Z' } } }], absent ? 409 : 200);
  const name = process.env.RENAME_A && repo === 'a' ? 'owner/a-renamed' : 'owner/' + repo;
  return reply({ id: repo === 'a' ? 101 : 202, full_name: name, stargazers_count: process.env.GONE_404 ? 99 : 7, forks_count: 2, pushed_at: '2026-01-01T00:00:00Z', open_issues_count: 3, default_branch: 'develop',
    license: url.endsWith('/z') ? null : { spdx_id: 'MIT' }, description: null, archived: false });
};`;
function run(extra = {}) {
	return spawnSync(process.execPath, ['--import', `data:text/javascript,${encodeURIComponent(mock)}`,
		path.join(fixture, 'scripts', 'enrich.js')], {
		encoding: 'utf8', env: { ...process.env, GITHUB_TOKEN: 'test-token', FAIL_API: '', FAIL_RELEASES_502: '', RATE_LIMIT: '', LOW_QUOTA: '', BAD_QUOTA: '', NO_README: '', EXPECT_PREFIX: '', GONE_404: '', RENAME_A: '', ...extra }
	});
}

try {
	fs.mkdirSync(path.join(fixture, 'scripts'));
	fs.mkdirSync(path.join(fixture, 'data', 'mods', 'a'), { recursive: true });
	fs.mkdirSync(path.join(fixture, 'data', 'mods', 'gone'), { recursive: true });
	fs.mkdirSync(path.join(fixture, 'data', 'apps', 'z'), { recursive: true });
	fs.mkdirSync(path.join(fixture, 'data', 'mods', 'external'), { recursive: true });
	for (const file of ['catalog-health.js', 'health-downloads.js', 'downloads.js', 'plugin-controls.js', 'enrich.js', 'enrich-404-issue.js', 'check-star-list.js', 'catalog.js', 'catalog-contributors.js', 'compat.js', 'readme-cache.js']) {
		fs.copyFileSync(path.join(root, 'scripts', file), path.join(fixture, 'scripts', file));
	}
	fs.writeFileSync(path.join(fixture, 'data', 'apps', 'z', 'app.yaml'), 'repo: owner/z\n');
	fs.writeFileSync(path.join(fixture, 'data', 'mods', 'a', 'mod.yaml'), 'repo: owner/a\n');
	fs.writeFileSync(path.join(fixture, 'data', 'mods', 'gone', 'mod.yaml'), 'repo: owner/gone\n');
	fs.writeFileSync(path.join(fixture, 'data', 'mods', 'external', 'mod.yaml'), 'name: External\nwebsite: https://example.com\n');
	const unknown = run({ BAD_QUOTA: '1' });
	assert.notEqual(unknown.status, 0);
	assert.match(unknown.stderr, /HTTP 401/);
	assert.match(unknown.stdout, /^ENRICH_QUOTA status=unknown$/m);
	assert.doesNotMatch(unknown.stdout + unknown.stderr, /test-token|ENRICH_QUOTA_LOW/);
	const first = run();
	assert.deepEqual(first.stdout.match(/^ENRICH_QUOTA .*$/gm), [
		'ENRICH_QUOTA status=ok remaining=200 limit=1000 reset=1800000000'
	]);
	assert.doesNotMatch(first.stdout + first.stderr, /test-token|::warning title=ENRICH_QUOTA_LOW/);
	assert.equal(first.status, 0, first.stderr);
	const original = fs.readFileSync(output, 'utf8');
	const data = JSON.parse(original);
	assert.deepEqual(Object.keys(data), ['owner/a', 'owner/gone', 'owner/z']);
	const goneReadme = path.join(fixture, 'data', 'readme', 'gone.md');
	assert.equal(fs.readFileSync(goneReadme, 'utf8'), '# A\nREADME');
	const goneSnapshot = data['owner/gone'];
	const scope = path.join(fixture, 'changed');
	fs.writeFileSync(scope, 'data/mods/a/mod.yaml\0');
	const partial = { ENRICH_PATHS: scope, ONLY_A: '1', CATALOG_HEALTH: '1' };
	const untouched = fs.readFileSync(contributorsFile, 'utf8');
	fs.writeFileSync(goneReadme, 'unchanged snapshot');
	const delta = run({ ...partial, RENAME_A: '1' });
	assert.equal(delta.status, 0, delta.stderr);
	const changed = JSON.parse(fs.readFileSync(output, 'utf8'));
	assert.equal(changed['owner/a'].full_name, 'owner/a-renamed');
	assert.deepEqual(changed['owner/gone'], goneSnapshot);
	assert.deepEqual(changed['owner/z'], data['owner/z']);
	assert.equal(fs.readFileSync(goneReadme, 'utf8'), 'unchanged snapshot');
	assert.equal(fs.readFileSync(contributorsFile, 'utf8'), untouched);
	assert.ok(!fs.existsSync(path.join(fixture, 'data/health.json')));
	const resumed = run({ ...partial, ENRICH_WAIT_FOR_RESET: '1', TEST_RESET: '1' });
	assert.equal(resumed.status, 0, resumed.stderr);
	assert.match(resumed.stdout, /Resuming/);
	assert.equal(fs.readFileSync(output, 'utf8'), original);
	const reserve = run({ ...partial, ENRICH_WAIT_FOR_RESET: '1', TEST_RESERVE: '1' });
	assert.equal(reserve.status, 0, reserve.stderr);
	assert.match(reserve.stdout, /reserve/);
	const denied = run({ ...partial, ENRICH_WAIT_FOR_RESET: '1', BAD_QUOTA: '1' });
	assert.notEqual(denied.status, 0);
	assert.doesNotMatch(denied.stdout, /Resuming/);
	assert.equal(run(partial).status, 0);
	fs.writeFileSync(scope, '');
	const empty = run({ ...partial, BAD_QUOTA: '1' });
	assert.equal(empty.status, 0, empty.stderr);
	assert.equal(fs.readFileSync(output, 'utf8'), original);
	fs.writeFileSync(goneReadme, '# A\nREADME');
	assert.ok(!fs.existsSync(path.join(fixture, 'data/readme/external.md')));
	assert.equal(data['owner/a'].full_name, 'owner/a');
	assert.equal(data['owner/a'].database_id, 101);
	assert.equal(data['owner/a'].contributors, 7);
	assert.equal(data['owner/a'].open_issues, 3);
	assert.equal(data['owner/a'].last_commit_at, '2026-01-02T00:00:00Z');
	assert.equal(data['owner/a'].readme_path, 'docs/README.md');
	assert.equal(data['owner/a'].default_branch, 'develop');
	assert.equal(data['owner/a'].releases.length, 2);
	assert.equal(data['owner/a'].releases[0].prerelease, false);
	assert.equal(data['owner/a'].releases[1].prerelease, true);
	assert.equal(data['owner/a'].releases[0].body.length, 12000);
	assert.equal(data['owner/a'].releases[0].truncated, true);
	assert.equal(data['owner/a'].releases[1].body, '');
	assert.deepEqual(data['owner/a'].latest_release, { tag: 'v1', published_at: '2026-01-01T00:00:00Z' });
	assert.equal(data['owner/a'].license, 'MIT');
	assert.equal(fs.readFileSync(readme, 'utf8'), '# A\nREADME');
	assert.equal(data['owner/z'].latest_release, null);
	assert.deepEqual(data['owner/z'].releases, []);
	assert.equal(data['owner/z'].last_commit_at, null);
	assert.equal(data['owner/z'].contributors, 0);
	assert.equal(data['owner/z'].license, null);
	assert.ok(!fs.existsSync(path.join(fixture, 'data/readme/z.md')));
	assert.deepEqual(JSON.parse(fs.readFileSync(contributorsFile, 'utf8')), {
		stars: 7,
		contributors: [
			{
				login: '2wenty2wo',
				avatar_url: 'https://avatars.githubusercontent.com/u/1?v=4',
				html_url: 'https://github.com/2wenty2wo',
				contributions: 4
			}
		]
	});
	fs.utimesSync(output, 1000000, 1000000);
	fs.utimesSync(readme, 1000000, 1000000);
	fs.utimesSync(contributorsFile, 1000000, 1000000);
	const second = run({ GITHUB_TOKEN: '' });
	assert.equal(second.status, 0, second.stderr);
	assert.equal(fs.statSync(output).mtimeMs, 1000000000, 'unchanged metadata must not be rewritten');
	assert.equal(fs.statSync(readme).mtimeMs, 1000000000, 'unchanged README must not be rewritten');
	assert.equal(fs.statSync(contributorsFile).mtimeMs, 1000000000, 'unchanged contributors must not be rewritten');
	const failed = run({ FAIL_API: '1' });
	assert.equal(failed.status, 0, failed.stderr || failed.stdout);
	assert.match(`${failed.stdout}\n${failed.stderr}`, /::warning::GitHub owner\/z: HTTP 503, keeping previous snapshot/);
	const afterFail = JSON.parse(fs.readFileSync(output, 'utf8'));
	assert.deepEqual(afterFail['owner/z'], data['owner/z'], '5xx on a sub-request must keep that repo snapshot');
	assert.equal(afterFail['owner/a'].stars, 7, 'other repos must still update after a 5xx');
	assert.equal(fs.readFileSync(readme, 'utf8'), '# A\nREADME', '5xx retention must preserve other READMEs');
	const aSnapshot = afterFail['owner/a'];
	const report404 = path.join(fixture, 'enrich-404.json');
	const release502 = run({ FAIL_RELEASES_502: '1', ENRICH_404_PATH: report404 });
	assert.equal(release502.status, 0, release502.stderr || release502.stdout);
	assert.match(`${release502.stdout}\n${release502.stderr}`, /::warning::GitHub owner\/a: HTTP 502, keeping previous snapshot/);
	const after502 = JSON.parse(fs.readFileSync(output, 'utf8'));
	assert.deepEqual(after502['owner/a'], aSnapshot, '502 on releases must keep previous github.json entry');
	assert.equal(fs.readFileSync(readme, 'utf8'), '# A\nREADME', '502 on releases must keep README cache');
	assert.equal(after502['owner/z'].stars, 7, 'other repos must still update when one repo 502s');
	assert.equal(
		JSON.parse(fs.readFileSync(report404, 'utf8')).some((row) => row.repo === 'owner/a'),
		false,
		'5xx retention must not report the repo as a 404'
	);
	const limited = run({ RATE_LIMIT: '1' });
	assert.match(limited.stdout, /^ENRICH_QUOTA status=low remaining=0 limit=1000 reset=1800000000$/m);
	assert.match(limited.stdout, /^::warning title=ENRICH_QUOTA_LOW::GitHub core quota below 20%: remaining=0 limit=1000 reset=1800000000$/m);
	assert.doesNotMatch(limited.stdout + limited.stderr, /test-token/);
	assert.notEqual(limited.status, 0);
	assert.match(limited.stderr, /rate limited.*retry.*GITHUB_TOKEN/);
	const missing = run({ CATALOG_HEALTH: '1', GONE_404: '1', ENRICH_404_PATH: report404 });
	assert.equal(missing.status, 0, missing.stderr || missing.stdout);
	assert.match(`${missing.stdout}\n${missing.stderr}`, /::warning::GitHub owner\/gone: 404, keeping previous snapshot/);
	assert.equal(JSON.parse(fs.readFileSync(path.join(fixture, 'data/health.json'))).repos['owner/gone'], 1);
	const afterMissing = JSON.parse(fs.readFileSync(output, 'utf8'));
	assert.equal(afterMissing['owner/a'].stars, 99, 'other repos must still update when one repo 404s');
	assert.deepEqual(afterMissing['owner/gone'], goneSnapshot, '404 repo must keep previous github.json entry');
	assert.equal(fs.readFileSync(goneReadme, 'utf8'), '# A\nREADME', '404 repo README cache must survive');
	assert.deepEqual(JSON.parse(fs.readFileSync(report404, 'utf8')), [
		{ id: 'gone', section: 'mods', repo: 'owner/gone' }
	], '404 report lists active entries for the issue sync step');
	const removed = run({ NO_README: '1' });
	assert.equal(removed.status, 0, removed.stderr);
	assert.ok(!fs.existsSync(readme), 'removed upstream README must not remain stale');

	const quotaOutput = path.join(fixture, 'quota-output');
	const renamed = run({ RENAME_A: '1', LOW_QUOTA: '1', GITHUB_OUTPUT: quotaOutput, REPORT_REFRESH_QUOTA: '1' });
	assert.equal(fs.readFileSync(quotaOutput, 'utf8'), 'low_quota=remaining=199 limit=1000 reset=1800000000\n');
	assert.match(renamed.stdout, /^ENRICH_QUOTA status=low remaining=199 limit=1000 reset=1800000000$/m);
	assert.doesNotMatch(renamed.stdout, /::warning title=ENRICH_QUOTA_LOW/);
	assert.equal(renamed.status, 0, renamed.stderr || renamed.stdout);
	assert.match(
		`${renamed.stdout}\n${renamed.stderr}`,
		/::warning::a: repo renamed to owner\/a-renamed; update repo:/
	);
	assert.equal(JSON.parse(fs.readFileSync(output, 'utf8'))['owner/a'].full_name, 'owner/a-renamed');

	fs.mkdirSync(path.join(fixture, 'data', 'tools', 'a-boot'), { recursive: true });
	fs.writeFileSync(path.join(fixture, 'data', 'mods', 'a', 'mod.yaml'), 'repo: owner/a\nrelease_prefix: v\n');
	fs.writeFileSync(path.join(fixture, 'data', 'tools', 'a-boot', 'tool.yaml'), 'repo: owner/a\nrelease_prefix: boot-\n');
	fs.writeFileSync(path.join(fixture, 'data', 'tools', 'a-boot', 'about.md'), '# Boot about');
	const shared = run({ EXPECT_PREFIX: '1', BUSY: '1' });
	assert.equal(shared.status, 0, shared.stderr);
	const tags = JSON.parse(fs.readFileSync(output))['owner/a'].releases.map(r => r.tag);
	assert.deepEqual(tags.slice(10), ['boot-3', 'boot-2', 'boot-4'], 'retain the newest three in original API order');
	assert.deepEqual(Object.keys(JSON.parse(fs.readFileSync(output, 'utf8'))), ['owner/a', 'owner/gone', 'owner/z'], 'shared repo fetched once');
	assert.equal(fs.readFileSync(readme, 'utf8'), '# A\nREADME');
	assert.ok(!fs.existsSync(path.join(fixture, 'data/readme/a-boot.md')), 'about.md entries skip README mirroring');

	// readme_path: per-entry files from one shared repo, the default left alone, and safe failures.
	const cache = (id) => path.join(fixture, 'data', 'readme', `${id}.md`);
	const marked = (file) => `<!-- samplemods:readme_path=${file} -->\n# ${file}\nOverride`;
	fs.unlinkSync(path.join(fixture, 'data', 'tools', 'a-boot', 'about.md'));
	fs.writeFileSync(path.join(fixture, 'data', 'tools', 'a-boot', 'tool.yaml'), 'repo: owner/a\nrelease_prefix: boot-\nreadme_path: docs/Boot Guide.md\n');
	fs.mkdirSync(path.join(fixture, 'data', 'apps', 'a-port'), { recursive: true });
	fs.writeFileSync(path.join(fixture, 'data', 'apps', 'a-port', 'app.yaml'), 'repo: owner/a\nrelease_prefix: v\nreadme_path: ports/mpc-sample/README.md\n');
	const portFile = path.join(fixture, 'data', 'apps', 'a-port', 'app.yaml');
	const portConfig = fs.readFileSync(portFile, 'utf8');
	fs.appendFileSync(portFile, 'readme_link_only: true\n');
	fs.writeFileSync(cache('a-port'), marked('ports/mpc-sample/README.md'));
	assert.equal(run({ EXPECT_PREFIX: '1' }).status, 0);
	assert.ok(!fs.existsSync(cache('a-port')), 'link-only entries must not retain a README copy');
	fs.writeFileSync(portFile, portConfig);
	const perEntry = run({ EXPECT_PREFIX: '1' });
	assert.equal(perEntry.status, 0, perEntry.stderr);
	assert.equal(fs.readFileSync(readme, 'utf8'), '# A\nREADME', 'entries without readme_path keep the root README');
	assert.equal(fs.readFileSync(cache('a-boot'), 'utf8'), marked('docs/Boot Guide.md'));
	assert.equal(fs.readFileSync(cache('a-port'), 'utf8'), marked('ports/mpc-sample/README.md'), 'two entries sharing a repo get different READMEs');
	assert.equal(JSON.parse(fs.readFileSync(output, 'utf8'))['owner/a'].readme_path, 'docs/README.md', 'the repo snapshot still records the root README');

	fs.writeFileSync(path.join(fixture, 'data', 'apps', 'a-port', 'app.yaml'), 'repo: owner/a\nrelease_prefix: v\nreadme_path: ports/mpc-sample/missing.md\n');
	fs.writeFileSync(cache('a-port'), marked('ports/mpc-sample/missing.md'));
	const healthEnv = { EXPECT_PREFIX: '1', CATALOG_HEALTH: '1' };
	const keptGood = run(healthEnv);
	assert.equal(keptGood.status, 0, keptGood.stderr);
	assert.match(keptGood.stderr, /::warning::a-port: could not fetch readme_path ports\/mpc-sample\/missing\.md from owner\/a/);
	assert.equal(fs.readFileSync(cache('a-port'), 'utf8'), marked('ports/mpc-sample/missing.md'), 'a failed fetch keeps the last good copy of that file');
	const health = () => JSON.parse(fs.readFileSync(path.join(fixture, 'data/health.json'), 'utf8'));
	const port = { id: 'a-port', section: 'apps', media: [], record: { repo: 'owner/a', readme_path: 'ports/mpc-sample/missing.md' } };
	const report = old => render([port], JSON.parse(fs.readFileSync(output)), health(), () => fs.readFileSync(cache('a-port'), 'utf8'), old);
	const ticked = report().replace('[ ]', '[x]');
	assert.match(ticked, /\[x\].*README refresh failed/);
	const skipped = run({ ...healthEnv, FAIL_RELEASES_502: '1' });
	assert.equal(skipped.status, 0, skipped.stderr);
	assert.equal(report(ticked), ticked, 'skipping the override preserves the warning and acknowledgement');
	const recovered = run({ ...healthEnv, RECOVER_OVERRIDE: '1' });
	assert.equal(recovered.status, 0, recovered.stderr);
	assert.doesNotMatch(report(ticked), /README refresh failed/);

	fs.writeFileSync(path.join(fixture, 'data', 'apps', 'a-port', 'app.yaml'), 'repo: owner/a\nrelease_prefix: v\nreadme_path: docs/missing-new.md\n');
	fs.writeFileSync(path.join(fixture, 'data', 'tools', 'a-boot', 'tool.yaml'), 'repo: owner/a\nrelease_prefix: boot-\nreadme_path: docs/x503.md\n');
	fs.writeFileSync(cache('a-boot'), '# A\nREADME');
	const noGood = run(healthEnv);
	assert.equal(noGood.status, 0, noGood.stderr);
	assert.match(noGood.stderr, /::warning::a-port: could not fetch readme_path docs\/missing-new\.md/);
	assert.match(noGood.stderr, /::warning::a-boot: could not fetch readme_path docs\/x503\.md from owner\/a \(GitHub owner\/a\/contents\/docs\/x503\.md\?ref=develop: HTTP 503/);
	assert.ok(!fs.existsSync(cache('a-port')), 'a copy of another file is not kept: About stays empty');
	assert.ok(!fs.existsSync(cache('a-boot')), 'the root README is never kept for a readme_path entry');
	assert.equal(fs.readFileSync(readme, 'utf8'), '# A\nREADME', 'override failures leave other entries alone');

	// A repo whose snapshot is kept after a 5xx keeps only copies of the file each entry asks for.
	fs.writeFileSync(path.join(fixture, 'data', 'apps', 'a-port', 'app.yaml'), 'repo: owner/a\nrelease_prefix: v\nreadme_path: ports/mpc-sample/README.md\n');
	fs.writeFileSync(cache('a-port'), marked('ports/mpc-sample/README.md').replace(/\n/g, '\r\n'));
	fs.writeFileSync(path.join(fixture, 'data', 'tools', 'a-boot', 'tool.yaml'), 'repo: owner/a\nrelease_prefix: boot-\nreadme_path: docs/y.md\n');
	fs.writeFileSync(cache('a-boot'), '# A\nREADME');
	const retained = run({ ...healthEnv, FAIL_RELEASES_502: '1' });
	assert.equal(retained.status, 0, retained.stderr);
	assert.deepEqual(health().failed, {}, 'changed paths discard stale warnings even during an outage');
	assert.ok(fs.existsSync(cache('a-port')), 'a retained repo keeps the matching override copy, CRLF checkout included');
	assert.ok(!fs.existsSync(cache('a-boot')), 'a retained repo drops a root README cached for a readme_path entry');
	assert.equal(fs.readFileSync(readme, 'utf8'), '# A\nREADME', 'a retained repo keeps the root README for entries without readme_path');
	console.log('Enrichment checks passed: README/release caches, stats, auth, no-op writes, rate limits, 5xx retention, failure preservation, rename warning, shared-repo prefix fetch, about.md skip and per-entry readme_path.');
	const zip = 'https://github.com/owner/a/releases/download/Fx-v1.10.0/Fx-1.10.0-mpc.zip';
	fs.writeFileSync(path.join(fixture, 'data/mods/a/mod.yaml'), `repo: owner/a
downloads:
  - label: FX
    release_prefix: Fx-v
    asset_pattern: "*-mpc.zip"
  - label: Echo
    path: downloads/echo-*-mpc.zip
  - label: Keys
    path: keys-*-portable.zip
  - label: Organ
    path: organ-*-mpc.zip
`);
	const pinned = `https://raw.githubusercontent.com/owner/a/${'a'.repeat(40)}/downloads/echo-1.0.0-mpc.zip`;
	for (const mode of ['ok', 'missing']) {
		const result = run({ PACKAGE: mode });
		assert.equal(result.status, 0, result.stderr);
		if (mode === 'missing') assert.match(result.stderr, /::warning::.*Fx-v/);
		const cached = JSON.parse(fs.readFileSync(output, 'utf8'))['owner/a'].packages;
		assert.equal(cached['Fx-v:*-mpc.zip'].url, zip);
		assert.equal(cached['downloads/echo-*-mpc.zip'].url, pinned);
		assert.equal(cached['keys-*-portable.zip']?.url, pinned.replace('downloads/echo-1.0.0-mpc.zip', 'keys-2.0.0-portable.zip'));
		assert.equal(cached['organ-*-mpc.zip'].version, '1.0.0');
		assert.equal(!!cached['keys-*-portable.zip'].held, mode === 'missing');
	}
} finally {
	fs.rmSync(fixture, { recursive: true, force: true });
}