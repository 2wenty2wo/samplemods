import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { isDeepStrictEqual } from 'node:util';
import yaml from 'js-yaml';
import { GITHUB_REPO_RE, readEntries } from './catalog.js';
import { render } from './catalog-health.js';
import { request } from './check-star-list.js';
import { packageKey } from './downloads.js';
import { git, publishRepairs } from './publish-repairs.js';

// A held package can outlive its repository. Require a prior inspected copy
// under the same immutable ID, without an intervening change of owner identity.
function knownPackage(root, { entry, meta, key, old, baseline }) {
	const repo = entry.record.repo;
	const commits = git(root, 'log', '--first-parent', '-20', '--format=%H', 'HEAD', '--', 'data/github.json');
	for (const commit of commits.split('\n').slice(1)) {
		const previous = JSON.parse(git(root, 'show', `${commit}:data/github.json`))[repo];
		if (previous?.database_id !== meta.database_id) return false;
		const pkg = previous.packages?.[key];
		const probe = previous.inspections?.[entry.id]?.[key];
		if (pkg?.url === old.url && !pkg.held && probe?.fingerprint === (pkg.fingerprint || pkg.url) &&
			probe.controls?.name === baseline.name) return true;
	}
	return false;
}

// Preserve comments and formatting. Never propose a change to another button.
function edit(entry, index, next) {
	const expected = structuredClone(entry.record);
	const row = expected.downloads[index];
	let content = fs.readFileSync(entry.file, 'utf8');
	for (const field of ['release_prefix', 'asset_pattern', 'path']) {
		if (row[field] === next[field]) continue;
		const line = new RegExp(`^( +${field}:[ \\t]*)(["']?)([^\\s#"']+)\\2`, 'gm');
		content = content.replace(line, (original, prefix, quote, value) => value === row[field]
			? `${prefix}${quote}${next[field]}${quote}` : original);
	}
	expected.downloads[index] = next;
	return isDeepStrictEqual(yaml.load(content), expected) ? content : null;
}

async function plan(root, lookup, turn, skip) {
	const dir = path.join(root, 'data');
	const github = JSON.parse(fs.readFileSync(path.join(dir, 'github.json')));
	const state = JSON.parse(fs.readFileSync(path.join(dir, 'health.json')));
	const entries = readEntries(dir);
	const items = [];
	const candidates = [];
	let budget = 2;
	for (const entry of entries) {
		const { id, section, record } = entry;
		const { repo, downloads } = record;
		const meta = github[repo];
		if (section !== 'knob-fx' || !downloads || !GITHUB_REPO_RE.test(repo) || meta?.full_name !== repo ||
			meta.archived !== false || state.repos?.[repo] || ['removed', 'archived'].includes(record.status)) continue;
		for (const [index, row] of downloads.entries()) {
			if (row.url || row.pin_reason) continue;
			const key = packageKey(row);
			const old = meta.packages?.[key];
			const inspection = meta.inspections?.[id]?.[key];
			const baseline = inspection?.controls ?? inspection?.baseline;
			if (!old?.url || !baseline?.name || (!old.held && state.downloads?.[old.url] !== 2)) continue;
			// Require every applicable finding (held and/or gone) to remain unchecked.
			const lines = render([entry], github, state, () => 'ok').split('\n').filter(line =>
				line.startsWith('- [ ] ') && line.includes(` — Download ${index + 1}: `));
			const hash = createHash('sha256').update(JSON.stringify([id, repo, meta.database_id, key])).digest('hex').slice(0, 20);
			const item = { lines, branch: `auto/download-${hash}` };
			candidates.push({ entry, index, row, old, baseline, item, meta, key });
		}
	}
	// Rotate eligible failures, not the whole catalog, so unresolved matches cannot starve later rows.
	const start = (turn * budget) % (candidates.length || 1);
	for (const { entry, index, row, old, baseline, item, meta, key } of candidates.slice(start).concat(candidates.slice(0, start))) {
		const { id, record: { repo } } = entry;
		if (items.some(proposal => proposal.id === id) || await skip(item)) continue;
		if (budget-- <= 0) return items;
		try {
			if (!knownPackage(root, { entry, meta, key, old, baseline })) continue;
			const match = await lookup({ repo, number: meta.database_id, row, old, baseline });
			if (!match || match.url === old.url) continue;
			const target = packageKey(match.row);
			if (entries.some(e => e.record.repo === repo && e.record.downloads?.some(other =>
				packageKey(other) === target || other.url === match.url || meta.packages?.[packageKey(other)]?.url === match.url))) continue;
			const content = edit(entry, index, match.row);
			if (!content) continue;
			const tree = [{path: path.relative(root, entry.file), mode: '100644', type: 'blob', content}];
			const title = `Repair ${id} download ${index + 1}`;
			const body = `Change \`${key}\` to \`${target}\` in \`${repo}\`.\n\n` +
				`[Verified package](${match.url}) — same repository ID and plugin name. Check the release before merging. ` +
				'Closing this draft suppresses further proposals for this selector.';
			items.push({ id, ...item, tree, title, body });
		} catch { console.warn(`Could not verify ${id} download ${index + 1}; leaving for manual review.`); }
	}
	return items;
}

export async function main(root, sync, env, api = request, lookup, turn = Math.floor(Date.now() / 86400000)) {
	if (sync && (!env.GITHUB_TOKEN || !env.GITHUB_REPOSITORY)) throw Error('Missing GitHub credentials');
	lookup ??= (await import('./download-match.js')).findReplacement;
	if (!sync) return (await plan(root, lookup, turn, () => false)).map(({ title, body }) => ({ title, body }));
	return publishRepairs(root, env.GITHUB_REPOSITORY, (url, method, body) => api(url, env.GITHUB_TOKEN, method, body),
		skip => plan(root, lookup, turn, skip), (report, item) => item.lines.every(line => report.split(/\r?\n/).includes(line)), item => item.branch);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
	console.log(await main(fileURLToPath(new URL('../', import.meta.url)), process.argv[2] === '--sync', process.env));
}
