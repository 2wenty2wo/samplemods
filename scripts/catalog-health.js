import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GITHUB_REPO_RE, SECTION_FILES, readEntries } from './catalog.js';
import { request } from './check-star-list.js';
import { readmeForEntry } from './readme-cache.js';
import { packageKey } from './downloads.js';

// A retained snapshot on a server error is neither recovery nor a new 404.
export function repoState(entries, missing, retained, previous = {}) {
	const state = {};
	for (const { record: { repo, status } } of entries) {
		if (!repo) continue;
		if (missing.has(repo)) state[repo] = previous[repo] >= 1 ? 2 : 1;
		else if (retained.has(repo)) {
			if (previous[repo]) state[repo] = previous[repo];
		} else if (status === 'removed') state[repo] = 'returned';
	}
	return state;
}

export function render(entries, github, state, readme, old = '') {
	const checked = new Set([...old.matchAll(/^- \[[xX]\] .+ <!-- health:([a-f0-9]{24}) -->\r?$/gm)].map(m => m[1]));
	const groups = [[], [], []];
	const owners = new Map();
	const ids = new Map(entries.map(e => [e.id, e.record]));
	for (const { id, record, section, media } of entries) {
		const { repo, status } = record;
		const meta = github[repo];
		const seen = state.repos?.[repo];
		function flag(level, text, evidence, previousText) {
			const keyFor = label => createHash('sha256').update(JSON.stringify([id, section, repo, label, evidence])).digest('hex').slice(0, 24);
			const key = keyFor(text);
			const ticked = checked.has(key) || (previousText && checked.has(keyFor(previousText)));
			groups[level].push(`- [${ticked ? 'x' : ' '}] [${id}](https://github.com/2wenty2wo/samplemods/blob/main/data/${section}/${id}/${SECTION_FILES[section]}) — ${text} <!-- health:${key} -->`);
		}
		if (status === 'removed') {
			if (seen === 'returned') flag(1, 'Removed repository reachable again; verify identity and downloads', meta?.database_id);
			continue;
		}
		if (seen === 2) flag(0, 'Repository returned 404 twice; check for a move or private access');
		if (meta && seen !== 2 && seen !== 1) {
			if (GITHUB_REPO_RE.test(meta.full_name) && meta.full_name.toLowerCase() !== repo.toLowerCase()) {
				flag(1, `Repository renamed to \`${meta.full_name}\``);
			}
		}
		if (record.release_prefix && !record.downloads?.length && Array.isArray(meta?.releases) &&
			!meta.latest_release?.tag?.startsWith(record.release_prefix) &&
			!meta.releases.some(r => r.tag.startsWith(record.release_prefix))) {
			flag(1, 'Release prefix has no matching cached release; check the download', record.release_prefix);
		}
		const failure = state.failed?.[id];
		const failed = record.readme_path && failure?.repo === repo && failure?.path === record.readme_path;
		if (meta && !record.readme_link_only && (failed || !seen || seen === 'returned')) {
			if (!readme(id, record, section).trim()) flag(record.readme_path ? 1 : 2, 'Missing README content', record.readme_path);
			else if (failed) flag(1, 'README refresh failed; check the configured path', record.readme_path);
		}
		const sources = new Set();
		if (repo && !record.downloads?.length) sources.add(JSON.stringify([repo.toLowerCase(), record.release_prefix, record.readme_path]));
		for (const [index, row] of (record.downloads ?? []).entries()) {
			const key = packageKey(row);
			sources.add(row.url ? JSON.stringify([row.url, record.release_prefix]) : JSON.stringify([repo.toLowerCase(), key]));
			const url = row.url || meta?.packages?.[key]?.url;
			if (url && state.downloads?.[url] === 2) flag(0, `Download ${index + 1}: repeated HTTP 404 or 410`, url);
			if (row.url || !meta || seen === 2) continue;
			const pkg = meta.packages?.[key];
			if (!pkg) flag(0, `Download ${index + 1}: no matching package; button omitted`, key);
			else if (pkg.held) flag(1, `Download ${index + 1}: using last good package`, [key, pkg.url]);
		}
		for (const source of sources) {
			const owner = owners.get(source);
			if (owner) flag(1, `Possible source overlap with \`${owner}\``, source);
			else owners.set(source, id);
		}
		for (const target of new Set([...(record.requires ?? []), ...(record.hosts ?? [])])) {
			if (!ids.has(target)) flag(1, `Dependency missing: \`${target}\``);
			else if (ids.get(target).status === 'removed') flag(1, `Dependency removed: \`${target}\``);
		}
		if (['apps', 'games', 'mods', 'plugins', 'knob-fx', 'tools'].includes(section) &&
			!media.some(x => x.startsWith('screenshots/'))) {
			flag(2, 'Optional: screenshot', undefined, 'Optional: screenshot and logo');
		}
	}
	const lines = ['Tick to acknowledge unchanged evidence. Resolved items disappear. No listings are changed.'];
	for (const [i, title] of ['Critical', 'Needs attention', 'Improvements'].entries()) {
		if (!groups[i].length) continue;
		if (i === 2) lines.push('', `<details><summary>${title} (${groups[i].length} optional)</summary>`, '', ...groups[i], '', '</details>');
		else lines.push('', `### ${title}`, ...groups[i]);
	}
	const body = lines.join('\n');
	if (body.length > 65000) throw new Error('Health report too large; preserving existing decisions');
	return lines.length === 1 ? '' : body;
}

const title = 'Catalog Health Report';
const trusted = issue => !issue.pull_request && issue.state === 'open' && issue.title === title && issue.user?.login === 'samplemods-bot[bot]';

export async function findHealth(repository, api) {
	const base = `repos/${repository}/issues`;
	let issue;
	for (let page = 1; ; page++) {
		const batch = await api(`${base}?state=open&per_page=100&page=${page}`);
		issue = batch.find(trusted);
		if (issue || batch.length < 100) break;
	}
	return issue;
}

export async function sync(repository, makeBody, api) {
	const base = `repos/${repository}/issues`;
	const issue = await findHealth(repository, api);
	const body = makeBody(issue?.body ?? '');
	if (!issue) {
		if (body) await api(base, 'POST', { title, body });
		return;
	}
	const next = body || 'No current catalog health findings.';
	if (issue.body === next) return;
	const target = `${base}/${issue.number}`;
	const current = await api(target);
	if (!trusted(current) || current.body !== issue.body) throw new Error('Health report changed during refresh');
	await api(target, 'PATCH', { body: next });
}

export async function main(publish, env, data, api = request) {
	const entries = readEntries(data);
	const github = JSON.parse(fs.readFileSync(path.join(data, 'github.json'), 'utf8'));
	const file = path.join(data, 'health.json');
	const state = publish || fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
	function readme(id, record, section) {
		const about = path.join(data, section, id, 'about.md');
		if (fs.existsSync(about)) return fs.readFileSync(about, 'utf8');
		const cache = path.join(data, 'readme', `${id}.md`);
		return readmeForEntry(fs.existsSync(cache) ? fs.readFileSync(cache, 'utf8') : null, record.readme_path);
	}
	const makeBody = old => render(entries, github, state, readme, old);
	if (!publish) return makeBody();
	if (!env.GITHUB_TOKEN || !env.GITHUB_REPOSITORY) throw new Error('Missing GitHub credentials');
	await sync(env.GITHUB_REPOSITORY, makeBody, (endpoint, method, body) => api(endpoint, env.GITHUB_TOKEN, method, body));
	return 'Synced catalog health report.';
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
	console.log(await main(process.argv[2] === '--sync', process.env, fileURLToPath(new URL('../data/', import.meta.url))));
}
