import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { repairs, prepare, propose, main } from './rename-repairs.js';

const missing = spawnSync(process.execPath, ['scripts/rename-repairs.js', '--sync'], {
	encoding:'utf8', env:{ ...process.env, GITHUB_TOKEN:'' }
});
assert.match(missing.stderr, /Missing GitHub credentials/);
const offline = 'globalThis.fetch = async () => { throw Error("offline"); };';
const dry = execFileSync(process.execPath, ['--import', `data:text/javascript,${encodeURIComponent(offline)}`,
	'scripts/rename-repairs.js', '--dry-run'], { encoding: 'utf8', stdio: 'pipe', env: { ...process.env, GITHUB_TOKEN: '' } });
assert.equal(dry.trim(), '[]');
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'rename-'));
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();
const write = (file, data) => {
	fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
	fs.writeFileSync(path.join(root, file), data);
};
const repo = 'Maker/Old';
const target = 'Maker/New-FX';
const meta = { full_name: target, database_id: 42, archived: false };
const yaml = 'name: Old\nrepo: Maker/Old # keep\nauthor: Maker\n';
const old = 'data/knob-fx/old/knob-fx.yaml';
const credits = { old: [{ file: 'screenshots/01.webp', repo, source: 'https://github.com/Maker/Old/blob/abc/demo' }] };
const calls = [];
const lookup = async (url, options) => {
	calls.push(url);
	assert.equal(options.redirect, 'manual');
	assert.equal(options.headers?.Authorization, undefined);
	if (url.endsWith(repo)) return new Response(null, {status: 301, headers: {location: 'https://api.github.com/repositories/42'}});
	assert.ok(url.endsWith(target));
	return Response.json({ id: 42, full_name: target, private: false, archived: false, disabled: false });
};
try {
	git('init', '-q', '-b', 'main');
	git('config', 'user.name', 'Test'); git('config', 'user.email', 'test@example.org');
	write('data/health.json', '{}');
	write('data/compat.json', JSON.stringify({ sampleboot: { entries: { other: { notes: 'old' } } } }));
	write(old, yaml);
	write('data/knob-fx/old/screenshots/01.webp', 'unchanged');
	write('data/media-sources.json', JSON.stringify(credits, null, 2) + '\n');
	write('data/github.json', JSON.stringify({ [repo]: { ...meta, full_name: repo } }, null, 2));
	git('add', 'data'); git('commit', '-qm', 'before rename');
	write('data/github.json', JSON.stringify({ [repo]: meta }, null, 2));
	git('commit', '-qam', 'after rename');
	const plan = (opts = {}) => repairs(root, { fetcher: lookup, ...opts });
	const [proposal] = await plan();
	assert.equal(proposal?.slug, 'new-fx');
	assert.equal(calls.length, 2);
	for (const snapshot of [{ old: {} }, { sampleboot: { entries: { old: {} } } }]) {
		write('data/compat.json', JSON.stringify(snapshot));
		assert.deepEqual(await plan(), []);
	}
	git('restore', 'data/compat.json');
	assert.deepEqual(await plan({fetcher: async () => Response.json({id: 42})}), []);
	assert.deepEqual(await plan({fetcher: async () => new Response(null, {status: 301, headers: {location:'https://api.github.com/repositories/43'}})}), []);
	assert.deepEqual(await plan({fetcher: async url => url.endsWith(repo) ? lookup(url, {redirect: 'manual'}) : Response.json({id:43, full_name:target, private:false, archived:false, disabled:false})}), []);
	assert.deepEqual(await plan({fetcher: async () => { throw Error('offline'); }}), []);
	for (const change of [{database_id: 43}, {archived:true}, {full_name:'Other/New'}, {full_name:'Maker/OLD'}, {full_name:'Maker/..'}]) {
		write('data/github.json', JSON.stringify({[repo]: {...meta, ...change}}));
		assert.deepEqual(await plan(), []);
	}
	git('restore', 'data/github.json');
	for (const extra of ['repo: Maker/New-FX', 'website: https://github.com/Maker/New-FX', 'compatible: [old]', 'redirect_from: [new-fx]', 'repo: Maker/Old']) {
		write('data/apps/other/app.yaml', extra);
		assert.deepEqual(await plan(), []);
	}
	write('data/apps/other/app.yaml', 'repo: Another/Other');
	write('data/github.json', JSON.stringify({ [repo]: meta, 'Another/Other': {
		...meta, full_name: 'Another/new_fx', database_id: 43
	} }));
	const consulted = [];
	assert.deepEqual(await plan({ skip: item => { consulted.push(item.id); return item.id === 'other'; } }), []);
	assert.deepEqual(consulted, []);
	git('restore', 'data/github.json');
	fs.rmSync(path.join(root, 'data/apps'), {recursive:true});
	for (const extra of ['status: removed', 'redirect_from: [older]', 'downloads: [{url: https://example.org}]']) {
		write(old, yaml + extra);
		assert.deepEqual(await plan(), []);
	}
	git('restore', old);
	const tree = prepare(root, proposal);
	assert.equal(tree.find(x => x.path.endsWith('new-fx/knob-fx.yaml'))?.content,
		yaml.replace(repo, target) + 'redirect_from: [old]\n');
	assert.equal(tree.find(x => x.path === old).sha, null);
	assert.equal(tree.find(x => x.path.endsWith('new-fx/screenshots/01.webp')).sha, git('rev-parse', 'HEAD:data/knob-fx/old/screenshots/01.webp'));
	const moved = JSON.parse(tree.find(x => x.path === 'data/media-sources.json').content);
	assert.deepEqual(moved, {'new-fx': [{ ...credits.old[0], repo: target, source: credits.old[0].source.replace(repo, target) }]});
	assert.equal(tree.length, 5);
	assert.deepEqual(await main(root, false, {}, undefined, lookup), [{ ...proposal, paths: tree.map(x => x.path) }]);
	await assert.rejects(main(root, true, {}), /credentials/);
	write(old, yaml.replace('repo:', '"repo":'));
	assert.throws(() => prepare(root, proposal), /Unexpected YAML/);
	git('restore', old);
	assert.throws(() => prepare(root, {...proposal, id:'absent'}), /Missing tracked/);
	write('data/health.json', JSON.stringify({repos:{[repo]:1}}));
	assert.deepEqual(await plan(), []);
	git('restore', 'data/health.json');
	const refused = async (url, options) => url.endsWith(repo) ? lookup(url, options) : new Response(null, {status:404});
	assert.deepEqual(await plan({fetcher:refused}), []);
	write('data/knob-fx/old/screenshots/02.webp', 'example');
	git('add', 'data'); git('update-index', '--chmod=+x', 'data/knob-fx/old/screenshots/02.webp');
	git('commit', '-qm', 'unsupported file mode');
	assert.throws(() => prepare(root, proposal), /file mode/);
	git('restore', 'data/knob-fx/old/screenshots/02.webp');
	git('rm', '-q', 'data/knob-fx/old/screenshots/02.webp'); git('commit', '-qm', 'restore');
	const writes = [];
	const head = git('rev-parse', 'HEAD');
	let history = [], remote = head, report = '', branch = false;
	const api = async (url, method, payload) => {
		if (method) {
			assert.equal(method, 'POST');
			writes.push([url, payload]);
			return { sha: 'next', html_url: 'https://example.org/pr' };
		}
		if (url.includes('/issues?')) return [{user: {login:'samplemods-bot[bot]'}, title:'Catalog Health Report', state:'open', body:report}];
		if (url.includes('/pulls?')) return history;
		if (url.endsWith('/git/ref/heads/main')) return {object:{sha: remote}};
		if (url.includes('/git/ref/heads/auto/')) {
			if (branch) return branch;
			throw Object.assign(Error('absent'), {status:404});
		}
		throw Error(url);
	};
	const sync = () => propose(root, 'org/catalog', api, lookup);
	assert.equal(await sync(), 0);
	report = '- [x] [old](https://example.org) — Repository renamed to `Maker/New-FX`';
	assert.equal(await sync(), 0);
	report = report.replace('[x]', '[ ]');
	assert.equal(await propose(root, 'org/catalog', async (url, method, payload) =>
		url.includes('/issues?') ? [] : api(url, method, payload), lookup), 0);
	await assert.rejects(propose(root, 'org/catalog', async (url, method, payload) => {
		if (url.includes('/git/ref/heads/auto/')) throw Object.assign(Error('ref forbidden'), { status: 403 });
		return api(url, method, payload);
	}, lookup), /ref forbidden/);
	assert.equal(await propose(root, 'org/catalog', async (url, method, payload) => {
		if (url.endsWith('/git/ref/heads/main')) report = report.replace('[ ]', '[x]');
		return api(url, method, payload);
	}, lookup), 0);
	assert.equal(writes.length, 0);
	report = report.replace('[x]', '[ ]');
	const env = {GITHUB_REPOSITORY:'org/catalog', GITHUB_TOKEN:'fixture'};
	assert.equal(await main(root, true, env, (url, token, method, data) => {
		assert.equal(token, 'fixture');
		return api(url, method, data);
	}, lookup), 1);
	assert.deepEqual(writes.map(([url]) => url.split('/').at(-1)), ['trees','commits','refs','pulls']);
	assert.deepEqual(writes[0][1].tree, tree);
	const pr = writes.at(-1)[1];
	assert.equal(pr.base, 'main'); assert.equal(pr.draft, true);
	assert.match(pr.body, /Maker\/Old.*Maker\/New-FX.*42/);
	assert.equal(writes[2][1].ref, `refs/heads/${pr.head}`);
	writes.length = 0;
	history = [{head: {repo: {full_name:'org/catalog'}, ref:pr.head}, state:'closed'}];
	assert.equal(await sync(), 0);
	history[0].state = 'open'; assert.equal(await sync(), 0);
	history = [];
	assert.equal(writes.length, 0);
	await assert.rejects(propose(root, 'org/catalog', async (url, method, payload) => {
		if (url.endsWith('/pulls')) throw Error('PR creation failed');
		const result = await api(url, method, payload);
		if (url.endsWith('/git/refs')) branch = payload;
		return result;
	}, lookup), /PR creation failed/);
	assert.equal(branch.ref, `refs/heads/${pr.head}`);
	writes.length = 0;
	const warnings = [], warn = console.warn;
	try {
		console.warn = message => warnings.push(message);
		assert.equal(await sync(), 0);
	} finally { console.warn = warn; }
	assert.equal(warnings.length, 1);
	assert.match(warnings[0], /^::warning::/);
	assert.ok(warnings[0].includes(pr.head));
	branch = false; remote = 'stale'; await assert.rejects(sync(), /main changed/);
	assert.equal(writes.length, 0);
	assert.equal(git('status', '--porcelain'), '');
	write(old, yaml + '# changed');
	await assert.rejects(sync(), /uncommitted/);
	write(old, yaml.replace('Maker/Old', 'Maker/Unseen'));
	write('data/github.json', JSON.stringify({'Maker/Unseen':meta}));
	fs.renameSync(path.join(root, 'data/knob-fx/old'), path.join(root, 'data/knob-fx/unseen'));
	assert.deepEqual(await plan(), []);
} finally {
	fs.rmSync(root, { recursive: true, force: true });
}
