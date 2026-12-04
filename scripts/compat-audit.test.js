import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { audit, fetchSources, findIssue, launchersFor, readState, scanEntry, syncIssue } from './compat-audit.js';

const entry = { id: 'demo', section: 'apps', record: { name: 'Demo', repo: 'maker/demo', firmware: '1.3.0.12, 1.4.0.8 (v1.0.4+)' } };
const launcher = { id: 'loader', section: 'tools', record: { name: 'SampleBoot', repo: 'maker/loader', tags: ['boot-menu'], compatible: [] } };
const source = {
	readme: '# Demo for MPC Sample\n\nInstall with SampleBoot.\n\nOn firmware 1.4.0.8, use 1.0.5 or later.',
	readmeSha: 'first', readmeUrl: 'https://github.com/maker/demo', releases: []
};
const launchers = launchersFor([entry, launcher]);
const flags = scanEntry(entry, source, launchers);
assert.deepEqual(flags.map(flag => flag.kind), ['launcher', 'minimum-version']);
assert.match(flags[0].suggestion, /adding demo to compatible/);
assert.match(flags[1].suggestion, /1\.4\.0\.8 \(v1\.0\.5\+\)/);
assert.ok(flags.every(flag => flag.quote.length <= 200));
assert.deepEqual(scanEntry({ ...entry, record: { ...entry.record, firmware: '1.4.0.8 (v1.0.5+)' } }, {
	...source, readme: '# MPC Sample\n\nFor firmware 1.3.0.12 use 1.0.0 or later; for firmware 1.4.0.8 use 1.0.5 or later'
}, launchers), [], 'multiple firmware clauses must not suggest a downgrade');
assert.deepEqual(scanEntry(entry, { ...source, readme: 'MPC Sample firmware 1.4.0.8: use 1.0.5 or later; use 1.0.7 or later for the alternate package.' }, launchers), [], 'multiple requirements for one build are ambiguous');
const listed = launchersFor([entry, { ...launcher, record: { ...launcher.record, compatible: ['demo'] } }]);
assert.equal(scanEntry(entry, source, listed).filter(flag => flag.kind === 'launcher').length, 0);
assert.equal(scanEntry(entry, source, launchersFor([entry, launcher], { loader: { entries: { demo: {} } } })).filter(flag => flag.kind === 'launcher').length, 0, 'generated compat rows count as site links');
assert.match(scanEntry(entry, { ...source, readme: 'MPC Sample: SampleBoot is not supported.' }, listed)[0].suggestion, /removing demo/);
assert.match(scanEntry(entry, { ...source, readme: 'MPC Sample: incompatible with SampleBoot.' }, listed)[0].suggestion, /removing demo/);
assert.deepEqual(['unsupported', 'incompatible'].map(word => scanEntry(entry, { ...source, readme: `MPC Sample: SampleBoot is ${word}` }, listed)[0]?.kind), ['launcher', 'launcher']);
assert.deepEqual(scanEntry(entry, { ...source, readme: 'MPC Sample: works with SampleBoot. Networking is unsupported.' }, listed), [], 'unrelated warnings do not negate a launcher claim');
assert.deepEqual(scanEntry(entry, { ...source, readme: '# MPC Sample\n\nNothing about launchers.' }, listed), [], 'silence is not a reverse compatibility finding');
assert.deepEqual(scanEntry(entry, { ...source, readme: '# MPC One\n\nInstall with SampleBoot.' }, launchers), []);
assert.deepEqual(scanEntry(entry, { ...source, readme: '# MPC Sample\n\n## MPC One\n\nInstall with SampleBoot.' }, launchers), [], 'another model heading cannot borrow Sample scope');
assert.deepEqual(scanEntry(entry, { ...source, readme: '# MPC Sample\n\n## MPC One\n\n### Installation\n\nInstall with SampleBoot.' }, launchers), []);
assert.deepEqual(scanEntry(entry, { ...source, readme: 'MPC Sample boot and playback are untested.' }, launchers), [], 'ordinary Sample boot text is not the SampleBoot product');
assert.deepEqual(scanEntry({ ...entry, section: 'tools', record: { ...entry.record, tags: ['emulator'], firmware: '' } }, source, launchers), [], 'an emulator booting SampleBoot is the reverse relationship');
assert.equal(scanEntry(entry, { ...source, readme: 'MPC Sample beta: should boot with SampleBoot.' }, launchers)[0].qualified, true);
assert.equal(scanEntry(entry, { ...source, readme: 'MPC Sample: should work with SampleBoot.' }, launchers)[0].qualified, true);
assert.deepEqual(scanEntry({ ...entry, section: 'plugins' }, source, launchers), []);

const latest = { id: 7, tag_name: 'v1.2.0-beta', body: 'MPC Sample: ships SD-card ZIPs for firmware 1.3.0.12 and 1.4.0.8.', html_url: 'https://github.com/maker/demo/releases/tag/v1.2.0-beta', prerelease: true, assets: [{ name: 'demo-1.4.0.8.zip' }] };
const sourceOnly = { ...entry, record: { ...entry.record, firmware: '1.4.0.8 (source only)' } };
const shipping = { ...source, readme: 'MPC Sample.', releases: [latest] };
assert.equal(scanEntry(sourceOnly, shipping, launchers)[0].kind, 'source-only');
assert.equal(scanEntry(sourceOnly, shipping, launchers)[0].qualified, true);
assert.deepEqual(scanEntry(sourceOnly, { ...shipping, releases: [{ ...latest, assets: [] }] }, launchers), []);
assert.deepEqual(scanEntry(sourceOnly, { ...shipping, releases: [{ ...latest, body: 'Ships MPC Sample ZIPs for firmware 1.3.0.12.' }] }, launchers), [], 'an unrelated firmware asset must not remove source-only');
assert.deepEqual(scanEntry(sourceOnly, { ...shipping, releases: [{ ...latest, assets: [{ name: 'source.zip' }] }] }, launchers), []);
assert.deepEqual(scanEntry(sourceOnly, { ...shipping, releases: [{ ...latest, body: 'MPC Sample firmware 1.4.0.8: no binaries are available.' }] }, launchers), [], 'assets must not override an explicit no-binaries statement');
assert.deepEqual(scanEntry(entry, { ...source, shared: true, readme: 'MPC Sample: another project installs with SampleBoot.' }, launchers), []);

const entries = [entry, launcher];
const sources = { demo: source };
const first = audit(entries, sources, {});
assert.equal(first.count, 2);
assert.equal(first.analysed, 1);
assert.equal(readState(first.body).projects.demo.readme_sha, 'first');
const unchanged = audit(entries, sources, {}, first.body);
assert.equal(unchanged.analysed, 0);
assert.equal(unchanged.body, first.body);
assert.equal(audit(entries, sources, {}, first.body.replaceAll('\n', '\r\n')).body, first.body, 'CRLF issue edits must not dismiss every finding');
const ticked = audit(entries, sources, {}, first.body.replace('- [ ]', '- [x]'));
assert.equal(ticked.count, 1);
assert.equal(ticked.state.dismissed.length, 1);
const deleted = ticked.body.replace(/<!-- compat-finding:[\s\S]*?<!-- \/compat-finding -->/, '');
const empty = audit(entries, sources, {}, deleted);
assert.equal(empty.count, 0);
assert.equal(empty.state.dismissed.length, 2);
const changed = audit(entries, { demo: { ...source, readmeSha: 'second' } }, {}, empty.body);
assert.equal(changed.analysed, 1);
assert.equal(changed.count, 0, 'dismissed claims stay dismissed after unrelated upstream changes');
const newMinimum = audit(entries, { demo: { ...source, readmeSha: 'third', readme: source.readme.replace('1.0.5', '1.0.6') } }, {}, changed.body);
assert.equal(newMinimum.count, 1, 'a different minimum is a new finding');
assert.equal(audit(entries, {}, {}, first.body).body, first.body, 'fetch failure preserves prior findings and source state');
assert.equal(audit(entries, sources, {}, first.body, '2wenty2wo/samplemods', true).count, 0, 'manual close dismisses outstanding items');
const fixedEntry = { ...entry, record: { ...entry.record, firmware: '1.3.0.12, 1.4.0.8 (v1.0.5+)' } };
assert.equal(audit([fixedEntry, { ...launcher, record: { ...launcher.record, compatible: ['demo'] } }], sources, {}, first.body).count, 0, 'YAML fixes resolve old findings without waiting for upstream changes');
assert.equal(audit(entries, { demo: { ...source, releases: [{ ...latest, body: 'Changed release body' }] } }, {}, first.body).analysed, 1);
const releaseBaseline = audit(entries, { demo: shipping }, {});
assert.equal(audit(entries, { demo: { ...shipping, releases: [{ ...latest, body: latest.body + ' Edited.' }] } }, {}, releaseBaseline.body).analysed, 1, 'edits to an existing release count even when its ID is unchanged');
assert.throws(() => readState('marker removed'), /refusing to lose/);
assert.throws(() => readState('<!-- compat-audit-state\n{"version":9}\n-->'), /Invalid/);

const originalFetch = globalThis.fetch;
const writes = [];
let issue = null;
try {
	globalThis.fetch = async (url, options) => {
		assert.equal(options.headers.Authorization, 'Bearer test-token');
		const method = options.method || 'GET';
		const body = options.body && JSON.parse(options.body);
		if (method !== 'GET') writes.push({ url, method, body });
		const reply = (data, status = 200) => ({ ok: status < 400, status, json: async () => data });
		if (url.includes('/labels/')) return reply({});
		if (method === 'GET' && url.includes('/issues?')) return reply(issue ? [issue] : []);
		if (method === 'POST' && url.endsWith('/issues')) { issue = { number: 42, state: 'open', ...body }; return reply(issue); }
		if (method === 'PATCH') Object.assign(issue, body);
		return reply({});
	};
	assert.equal(await findIssue('test-token', 'owner/catalog'), null);
	await syncIssue('test-token', 'owner/catalog', issue, first);
	assert.equal(writes.length, 1);
	await syncIssue('test-token', 'owner/catalog', await findIssue('test-token', 'owner/catalog'), first);
	assert.equal(writes.length, 1, 'unchanged issue produces no writes');
	await syncIssue('test-token', 'owner/catalog', issue, empty);
	assert.equal(issue.state, 'closed');
	assert.match(writes.at(-2).body.body, /No compatibility findings/);
	assert.equal(readState(issue.body).dismissed.length, 2);
	const count = writes.length;
	await syncIssue('test-token', 'owner/catalog', issue, empty);
	assert.equal(writes.length, count, 'closed empty issue is not commented on again');
	await syncIssue('test-token', 'owner/catalog', await findIssue('test-token', 'owner/catalog'), newMinimum);
	assert.equal(issue.state, 'open');
	assert.equal(writes.filter(write => write.method === 'POST' && write.url.endsWith('/issues')).length, 1, 'reuse the closed issue instead of losing memory');
	issue.title = 'My renamed compatibility review';
	assert.equal((await findIssue('test-token', 'owner/catalog')).number, 42);
	await syncIssue('test-token', 'owner/catalog', null, empty);
	assert.equal(issue.state, 'closed', 'an empty initial baseline is saved in a closed issue');

	const urls = [];
	globalThis.fetch = async url => {
		urls.push(url);
		return { ok: true, json: async () => url.endsWith('/readme')
			? { sha: 'live-sha', encoding: 'base64', content: Buffer.from('MPC Sample.').toString('base64'), html_url: source.readmeUrl }
			: [{ ...latest, published_at: '2026-12-04' }] };
	};
	const live = await fetchSources([entry, { ...entry, id: 'sibling', record: { ...entry.record, release_prefix: 'other-' } }], 'test-token');
	assert.equal(urls.length, 2, 'shared repositories are fetched once');
	assert.equal(live.demo.readmeSha, 'live-sha');
	assert.equal(live.demo.shared, true);
	assert.equal(live.demo.releases[0].id, 7);
	assert.deepEqual(live.sibling.releases, [], 'shared-repository release prefixes scope per-project release memory');
	globalThis.fetch = async () => ({ ok: false, status: 503, json: async () => ({ message: 'unavailable' }) });
	const warnings = [], warn = console.warn;
	try {
		console.warn = message => warnings.push(message);
		assert.equal((await fetchSources([entry], 'test-token')).demo, null, 'a failed source stays unknown for state preservation');
		assert.match(warnings[0], /503.*keeping previous audit state/);
	} finally { console.warn = warn; }
	globalThis.fetch = async () => ({ ok: false, status: 403, json: async () => ({ message: 'rate limited' }) });
	await assert.rejects(fetchSources([entry], 'test-token'), /HTTP 403/, 'authentication/rate-limit failures abort the run');
} finally { globalThis.fetch = originalFetch; }

const fetchMock = `
globalThis.fetch = async (url, options = {}) => {
  const method = options.method || 'GET';
  if (process.argv.includes('--dry-run') && method !== 'GET') throw new Error('Dry run tried to write');
  const body = options.body && JSON.parse(options.body);
  const status = url.includes('/labels/') ? 404 : 200;
  const data = url.endsWith('/readme')
    ? { encoding: 'base64', sha: 'cli-sha', content: Buffer.from('MPC Sample.').toString('base64') }
    : method === 'POST' && url.endsWith('/issues') ? { number: 7, state: 'open', ...body } : [];
  return { ok: status === 200, status, json: async () => data };
};`;
const runCli = (args = [], token = 'test-token') => spawnSync(process.execPath,
	['--import', `data:text/javascript,${encodeURIComponent(fetchMock)}`, fileURLToPath(new URL('./compat-audit.js', import.meta.url)), ...args],
	{ encoding: 'utf8', env: { ...process.env, GITHUB_TOKEN: token, GITHUB_REPOSITORY: '' } });
const dryRun = runCli(['--dry-run']);
assert.equal(dryRun.status, 0, dryRun.stderr);
assert.match(dryRun.stdout, /No compatibility findings remain/);
assert.ok(Object.keys(readState(dryRun.stdout).projects).length > 0, 'CLI dry run prints source memory');
const sync = runCli();
assert.equal(sync.status, 0, sync.stderr);
assert.equal(sync.stdout, '');
assert.match(sync.stderr, /0 findings/);
const missingToken = runCli([], '');
assert.equal(missingToken.status, 1);
assert.match(missingToken.stderr, /GITHUB_TOKEN is required/);

console.log('Compatibility audit checks passed: claims, qualifiers, source scope, incremental state, dismissals and single-issue lifecycle.');
