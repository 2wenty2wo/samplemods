import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { git, publishRepairs } from './publish-repairs.js';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import * as yaml from 'js-yaml';
import { readEntries, GITHUB_REPO_RE, SECTION_FILES } from './catalog.js';
import { repoId, cataloguedRepoNames, request } from './check-star-list.js';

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

function branchFor({ id, section, repo, target, number, slug }) {
	const item = { id, section, repo, target, number, slug };
	const key = createHash('sha256').update(JSON.stringify(item)).digest('hex').slice(0, 16);
	return `auto/rename-${item.number}-${key}`;
}

export async function propose(root, repository, api, fetcher = fetch) {
	const unchecked = (body, item) => body.split('\n').some(line => line.startsWith(`- [ ] [${item.id}](`) &&
		line.includes(` — Repository renamed to \`${item.target}\``));
	return publishRepairs(root, repository, api, async skip => {
		const items = await repairs(root, { fetcher, skip });
		return items.map(item => {
			const title = `Update ${item.id} after repository rename`;
			const body = `\`${item.repo}\` → \`${item.target}\` (GitHub repository ID ${item.number}).\n\n` +
				`History, the old URL redirect and the current public repository agree. Redirect \`${item.id}\` to \`${item.slug}\`. ` +
				'Check the upstream downloads and listing before approving. Closing this proposal suppresses the same rename.';
			return { ...item, title, body, tree: prepare(root, item) };
		});
	}, unchecked, branchFor);
}

export async function main(root, publish, env, api = request, fetcher = fetch) {
	if (!publish) return (await repairs(root, { fetcher })).map(item => ({ ...item, paths: prepare(root, item).map(x => x.path) }));
	if (!env.GITHUB_TOKEN || !env.GITHUB_REPOSITORY) throw Error('Missing GitHub credentials');
	return propose(root, env.GITHUB_REPOSITORY, (url, method, body) => api(url, env.GITHUB_TOKEN, method, body), fetcher);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
	console.log(await main(fileURLToPath(new URL('../', import.meta.url)), process.argv[2] === '--sync', process.env));
}
