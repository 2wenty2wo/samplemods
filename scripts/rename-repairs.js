import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { findHealth } from './catalog-health.js';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { isDeepStrictEqual } from 'node:util';
import yaml from 'js-yaml';
import { readEntries, GITHUB_REPO_RE, SECTION_FILES } from './catalog.js';
import { repoId, cataloguedRepoNames, request } from './check-star-list.js';

const git = (cwd, ...args) => execFileSync('git', args, { cwd, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 }).trim();
const json = (root, name) => JSON.parse(fs.readFileSync(path.join(root, 'data', name), 'utf8'));

// A refreshed snapshot alone cannot prove identity: the old name may have been reused.
async function verified(root, { repo, target, number }, fetcher) {
	const change = git(root, 'log', '--first-parent', '-1', '--format=%H', '-S', `"full_name": "${repo}"`, '--', 'data/github.json');
	if (!change) return false;
	const previous = JSON.parse(git(root, 'show', `${change}^:data/github.json`))[repo];
	if (previous?.full_name !== repo || previous.database_id !== number) return false;
	const get = name => fetcher(`https://api.github.com/repos/${name}`, { redirect: 'manual', signal: AbortSignal.timeout(8000) });
	const old = await get(repo);
	if (old.status !== 301 || old.headers.get('location') !== `https://api.github.com/repositories/${number}`) return false;
	const current = await get(target);
	if (!current.ok) return false;
	const info = await current.json();
	return info.id === number && info.full_name === target && info.private === false && info.archived === false && info.disabled === false;
}

export async function repairs(root, { fetcher = fetch, skip = () => false } = {}) {
	const entries = readEntries(path.join(root, 'data'));
	const github = json(root, 'github.json');
	const health = json(root, 'health.json');
	const compat = json(root, 'compat.json');
	const linked = new Set(Object.entries(compat).flatMap(([launcher, snapshot]) => [launcher, ...Object.keys(snapshot.entries ?? {})]));
	const taken = new Set(entries.flatMap(e => [e.id, ...(e.record.redirect_from ?? [])]));
	const proposals = [];
	for (const { id, section, record } of entries) {
		const { repo } = record;
		const { full_name: target, database_id: number, archived } = github[repo] ?? {};
		if (!repo || health.repos?.[repo] || health.failed?.[id] || !GITHUB_REPO_RE.test(repo) || !GITHUB_REPO_RE.test(target) || !Number.isSafeInteger(number) || number <= 0 ||
			archived !== false || repo.toLowerCase() === target.toLowerCase() || repo.split('/')[0] !== target.split('/')[0]) continue;
		const slug = repoId(target);
		if (!slug || repoId(repo) !== id || taken.has(slug) || linked.has(id) || record.redirect_from || record.downloads || record.website ||
			['removed', 'archived'].includes(record.status)) continue;
		// Leave shared repositories and any inbound references for coordinated manual migration.
		if (entries.some(e => e.id !== id && (cataloguedRepoNames(e.record).has(repo.toLowerCase()) ||
			cataloguedRepoNames(e.record).has(target.toLowerCase()) || JSON.stringify(e.record).includes(`"${id}"`) ||
			github[e.record.repo]?.database_id === number || repoId(github[e.record.repo]?.full_name ?? '') === slug))) continue;
		const item = { id, section, repo, target, number, slug };
		if (await skip(item)) continue;
		try {
			if (await verified(root, item, fetcher)) proposals.push(item);
		} catch { console.warn(`Could not verify ${repo}; leaving for manual review.`); }
	}
	return proposals;
}

// Build one atomic Git tree, reusing the original blobs for all media.
export function prepare(root, { id, section, repo, target, slug }) {
	const from = `data/${section}/${id}/`;
	const to = `data/${section}/${slug}/`;
	const tree = [];
	for (const row of git(root, 'ls-tree', '-rz', 'HEAD', '--', from).split('\0').filter(Boolean)) {
		const [, sha, file] = row.match(/^100644 blob ([a-f0-9]{40})\t(.+)$/) ?? [];
		if (!file?.startsWith(from)) throw Error('Unexpected file mode or path');
		const name = file.slice(from.length);
		const next = { path: to + name, mode: '100644', type: 'blob' };
		if (name === SECTION_FILES[section]) {
			const text = fs.readFileSync(path.join(root, file), 'utf8');
			const record = yaml.load(text);
			const updated = text.replace(/^repo:[ \t]*[^\s#]+/m, `repo: ${target}`);
			next.content = `${updated.trimEnd()}\nredirect_from: [${id}]\n`;
			if (record.repo !== repo || !isDeepStrictEqual(yaml.load(next.content), { ...record, repo: target, redirect_from: [id] })) {
				throw Error('Unexpected YAML change');
			}
		} else next.sha = sha;
		tree.push({ path: file, mode: '100644', type: 'blob', sha: null }, next);
	}
	if (!tree.some(x => x.content)) throw Error('Missing tracked YAML');
	const credits = json(root, 'media-sources.json');
	if (Object.hasOwn(credits, id)) {
		const rows = credits[id];
		for (const row of rows) {
			if (row.repo === repo) row.repo = target;
			if (row.source?.startsWith(`https://github.com/${repo}/`)) row.source = row.source.replace(repo, target);
		}
		const moved = Object.fromEntries(Object.entries(credits).map(([key, value]) => [key === id ? slug : key, value]));
		tree.push({ path: 'data/media-sources.json', mode: '100644', type: 'blob', content: JSON.stringify(moved, null, 2) + '\n' });
	}
	return tree;
}

function branchFor(item) {
	const key = createHash('sha256').update(JSON.stringify(item)).digest('hex').slice(0, 16);
	return `auto/rename-${item.number}-${key}`;
}

export async function propose(root, repository, api, fetcher = fetch) {
	const base = `repos/${repository}`;
	if (git(root, 'status', '--porcelain', '--', 'data')) throw Error('Refusing uncommitted catalog changes');
	const head = git(root, 'rev-parse', 'HEAD');
	const [owner] = repository.split('/');
	const readReport = async () => (await findHealth(repository, api))?.body ?? '';
	const unchecked = (body, item) => body.split('\n').some(line => line.startsWith(`- [ ] [${item.id}](`) &&
		line.includes(` — Repository renamed to \`${item.target}\``));
	let report;
	const skip = async item => {
		report ??= await readReport();
		if (!unchecked(report, item)) return true;
		const branch = branchFor(item);
		const history = await api(`${base}/pulls?state=all&head=${owner}:${branch}&per_page=100`);
		if (history.length) return true;
		try { await api(`${base}/git/ref/heads/${branch}`); }
		catch (error) { if (error.status !== 404) throw error; return false; }
		console.warn(`::warning::Branch ${branch} exists without PR history. Inspect it manually; left untouched.`);
		return true;
	};
	const items = await repairs(root, { fetcher, skip });
	let created = 0;
	for (const item of items) {
		const tree = prepare(root, item);
		if ((await api(`${base}/git/ref/heads/main`)).object.sha !== head) throw Error('main changed; retry next refresh');
		const branch = branchFor(item);
		const title = `Update ${item.id} after repository rename`;
		const body = `\`${item.repo}\` → \`${item.target}\` (GitHub repository ID ${item.number}).\n\n` +
			`History, the old URL redirect and the current public repository agree. Redirect \`${item.id}\` to \`${item.slug}\`. ` +
			'Check the upstream downloads and listing before approving. Closing this proposal suppresses the same rename.';
		if (!unchecked(await readReport(), item)) continue;
		const next = await api(`${base}/git/trees`, 'POST', { base_tree: git(root, 'rev-parse', 'HEAD^{tree}'), tree });
		const commit = await api(`${base}/git/commits`, 'POST', { message: title, tree: next.sha, parents: [head] });
		await api(`${base}/git/refs`, 'POST', { ref: `refs/heads/${branch}`, sha: commit.sha });
		await api(`${base}/pulls`, 'POST', { head: branch, base: 'main', title, body, draft: true });
		created++;
	}
	return created;
}

export async function main(root, publish, env, api = request, fetcher = fetch) {
	if (!publish) return (await repairs(root, { fetcher })).map(item => ({ ...item, paths: prepare(root, item).map(x => x.path) }));
	if (!env.GITHUB_TOKEN || !env.GITHUB_REPOSITORY) throw Error('Missing GitHub credentials');
	return propose(root, env.GITHUB_REPOSITORY, (url, method, body) => api(url, env.GITHUB_TOKEN, method, body), fetcher);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
	console.log(await main(fileURLToPath(new URL('../', import.meta.url)), process.argv[2] === '--sync', process.env));
}
