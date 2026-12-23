import * as yaml from 'js-yaml';
import { GITHUB_REPO_RE, SECTION_FILES } from './catalog.js';
import { cataloguedRepoNames } from './check-star-list.js';
import { INCOMPATIBLE, RESEARCH } from './discovery-evidence.js';

const LIMIT = 10;
const MAX_PATCH_BYTES = 64 * 1024;

function addedListing({ patch, additions, status }) {
	if (!patch || Buffer.byteLength(patch) > MAX_PATCH_BYTES) return null;
	const lines = patch.replace(/\r?\n$/, '').split(/\r?\n/);
	if (lines.at(-1) === '\\ No newline at end of file') lines.pop();
	const header = /^@@ -0,0 \+1(?:,(\d+))? @@$/.exec(lines[0]);
	// Only legacy inputs without GitHub metadata supply bare added lines.
	if (header) {
		lines.shift();
		if (lines.length !== Number(header[1] ?? 1)) return null;
	} else if (status !== undefined || additions !== undefined) return null;
	if (additions !== undefined && lines.length !== additions) return null;
	if (!lines.every(line => line.startsWith('+'))) return null;
	return yaml.load(lines.map(line => line.slice(1)).join('\n'), { schema: yaml.JSON_SCHEMA });
}

// In progress means a new listing, not an edit or rename of an existing one.
// Only new files have complete contents in the PR diff; no per-file requests.
async function inProgress(repository, get) {
	const base = `repos/${repository}/pulls`;
	const prs = await get(`${base}?state=open&per_page=100`);
	if (!prs || prs.length > LIMIT) return null;
	const matches = new Map();
	for (const { number } of prs) {
		const files = await get(`${base}/${number}/files?per_page=100`);
		if (!files || files.length >= 100) return null;
		for (const entry of files) {
			const [, section, file] = /^data\/([^/]+)\/[^/]+\/([^/]+)$/.exec(entry.filename) ?? [];
			if (!section || file !== SECTION_FILES[section]) continue;
			if (entry.status !== undefined && entry.status !== 'added') continue;
			const record = addedListing(entry);
			if (!record || typeof record !== 'object' || Array.isArray(record)) return null;
			for (const repo of cataloguedRepoNames(record)) {
				if (GITHUB_REPO_RE.test(repo)) matches.set(repo, number);
			}
		}
	}
	return matches;
}

// Reuse only generated evidence headings for rows outside today's window, never PR state.
function priorEvidence(body) {
	const previous = new Map();
	let heading;
	for (const line of body.split(/\r?\n/)) {
		if (line.startsWith('### ')) heading = /^### ((?:Ready|Waiting) — [\w .,()-]{1,100})$/.exec(line)?.[1];
		const repo = /^- \[ \] \[([^\]]+)\]/.exec(line)?.[1];
		if (heading && repo) previous.set(repo.toLowerCase(), heading);
	}
	return previous;
}

export async function classify(rows, repository, get, inspect, previousBody, day = Math.floor(Date.now() / 86400000)) {
	const repos = rows.filter(row => GITHUB_REPO_RE.test(row.repo));
	const prs = repos.length ? await inProgress(repository, get).catch(() => null) : new Map();
	const pending = repos.filter(row => !row.starred && !prs?.has(row.repo)).map(row => row.repo).sort();
	const start = pending.length > LIMIT ? day * LIMIT % pending.length : 0;
	const window = new Set([...pending.slice(start), ...pending.slice(0, start)].slice(0, LIMIT));
	const previous = priorEvidence(previousBody);
	const groups = new Map();
	for (const { repo, line, starred } of rows) {
		if (starred && prs && !prs.has(repo)) continue;
		let status;
		if (!GITHUB_REPO_RE.test(repo)) status = 'Waiting — manual review';
		else if (!prs) status = 'Waiting — incomplete PR check';
		else if (prs.has(repo)) status = `In progress — #${prs.get(repo)}`;
		else if (!window.has(repo)) status = previous.get(repo) ?? 'Waiting — queued for verification';
		else {
			try { status = await inspect(repo, get); }
			catch { status = 'Waiting — evidence unavailable'; }
		}
		if (!groups.has(status)) groups.set(status, []);
		groups.get(status).push(line);
	}
	const rank = label => label.startsWith('Ready') ? 0 : label.startsWith('Waiting') ? 1 : 2;
	// Keep these rows unchecked and in the same rotation, even after search stops finding them.
	const visible = [], monitored = [];
	let count = 0;
	for (const [label, lines] of [...groups].sort(([a], [b]) => rank(a) - rank(b) || a.localeCompare(b))) {
		const section = `### ${label}\n\n${lines.join('\n')}`;
		if (label === INCOMPATIBLE || label === RESEARCH) {
			monitored.push(section);
			count += lines.length;
		} else visible.push(section);
	}
	if (count) visible.push(`<details><summary>Monitoring (${count})</summary>\n\n${monitored.join('\n\n')}\n\n</details>`);
	return visible.join('\n\n');
}
