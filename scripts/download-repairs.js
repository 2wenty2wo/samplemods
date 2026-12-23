import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { isDeepStrictEqual } from 'node:util';
import * as yaml from 'js-yaml';
import { GITHUB_REPO_RE, readEntries } from './catalog.js';
import { render } from './catalog-health.js';
import { request } from './check-star-list.js';
import { packageKey } from './downloads.js';
import { findReplacement, repairableSelector } from './download-match.js';
import { git, publishRepairs } from './publish-repairs.js';

// A held package can outlive its repository. Require a prior good copy
// under the same immutable ID, without an intervening change of owner identity.
function knownPackage(root, { entry, meta, key, old, baseline }) {
	const repo = entry.record.repo;
	const commits = git(root, 'log', '--first-parent', '-20', '--format=%H', 'HEAD', '--', 'data/github.json');
	for (const commit of commits.split('\n').slice(1)) {
		const previous = JSON.parse(git(root, 'show', `${commit}:data/github.json`))[repo];
		if (previous?.database_id !== meta.database_id) return false;
		const pkg = previous.packages?.[key];
		const probe = previous.inspections?.[entry.id]?.[key];
		if (pkg?.url !== old.url || pkg.held || pkg.version !== old.version || pkg.fingerprint !== old.fingerprint) continue;
		if (entry.section !== 'knob-fx') return Boolean(old.fingerprint);
		if (probe?.fingerprint === (pkg.fingerprint || pkg.url) && isDeepStrictEqual(probe.controls, baseline)) return true;
	}
	return false;
}

// Preserve comments and formatting. Never propose a change to another button.
function edit(entry, index, next) {
	const expected = structuredClone(entry.record);
	const row = index === null ? expected : expected.downloads[index];
	let content = fs.readFileSync(entry.file, 'utf8');
	for (const field of ['release_prefix', 'asset_pattern', 'path']) {
		if (row[field] === next[field]) continue;
		const line = new RegExp(`^(${index === null ? '' : ' +'}${field}:[ \\t]*)(["']?)([^\\s#"']+)\\2`, 'gm');
		content = content.replace(line, (original, prefix, quote, value) => value === row[field]
			? `${prefix}${quote}${next[field]}${quote}` : original);
	}
	if (index === null) expected.release_prefix = next.release_prefix;
	else expected.downloads[index] = next;
	return isDeepStrictEqual(yaml.load(content), expected) ? content : null;
}

async function plan(root, lookup, turn, skip, releaseLookup) {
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
		if (['guides','dev'].includes(section) || record.version || !GITHUB_REPO_RE.test(repo) || meta?.full_name !== repo ||
			meta.archived !== false || state.repos?.[repo] || ['removed', 'archived'].includes(record.status)) continue;
		function enqueue(index, key, details) {
			const label = index === null ? 'Release prefix ' : `Download ${index + 1}: `;
			const lines = render([entry], github, state, () => 'ok').split('\n').filter(line =>
				line.startsWith('- [ ] ') && line.includes(` — ${label}`));
			if (!lines.length) return;
			const hash = createHash('sha256').update(JSON.stringify([id, repo, meta.database_id, key])).digest('hex').slice(0, 20);
			const item = { lines, branch: `auto/download-${hash}` };
			candidates.push({ entry, index, key, item, meta, ...details });
		}
		if (!downloads?.length && record.release_prefix) enqueue(null, record.release_prefix, {});
		for (const [index, row] of (downloads ?? []).entries()) {
			if (!repairableSelector(row)) continue;
			const key = packageKey(row);
			const old = meta.packages?.[key];
			const inspection = meta.inspections?.[id]?.[key];
			const baseline = inspection?.controls ?? inspection?.baseline;
			if (!old?.url || (!old.held && state.downloads?.[old.url] !== 2)) continue;
			if (section === 'knob-fx' && !baseline) continue;
			enqueue(index, key, { row, old, baseline });
		}
	}
	// Rotate eligible failures, not the whole catalog, so unresolved matches cannot starve later rows.
	const start = (turn * budget) % (candidates.length || 1);
	for (const { entry, index, row, old, baseline, item, meta, key } of candidates.slice(start).concat(candidates.slice(0, start))) {
		const { id, record: { repo } } = entry;
		if (items.some(proposal => proposal.id === id) || await skip(item)) continue;
		if (budget-- <= 0) return items;
		try {
			let next, target, url, evidence;
			if (index === null) {
				const match = await releaseLookup(root, entry, meta);
				if (!match || entries.some(e => e !== entry && e.record.repo?.toLowerCase() === repo.toLowerCase() &&
					[e.record, ...(e.record.downloads ?? [])].some(({ release_prefix: prefix }) =>
						prefix && (match.prefix.startsWith(prefix) || prefix.startsWith(match.prefix))))) continue;
				target = match.prefix;
				next = { release_prefix: target };
				url = match.url;
				evidence = 'matching release channel';
			} else {
				if (!knownPackage(root, { entry, meta, key, old, baseline })) continue;
				const match = await lookup({ section: entry.section, repo, number: meta.database_id, row, old, baseline });
				if (!match || match.url === old.url) continue;
				next = match.row;
				target = packageKey(next);
				url = match.url;
				if (entries.some(e => e.record.repo === repo && e.record.downloads?.some(other =>
					packageKey(other) === target || other.url === url || meta.packages?.[packageKey(other)]?.url === url))) continue;
				evidence = entry.section === 'knob-fx' ? 'matching effect names and ARM64 headers' : 'identical ZIP content';
			}
			const content = edit(entry, index, next);
			if (!content) continue;
			const tree = [{path: path.relative(root, entry.file), mode: '100644', type: 'blob', content}];
			const title = `Repair ${id} ${index === null ? 'release prefix' : `download ${index + 1}`}`;
			const body = `Change \`${key}\` to \`${target}\` in \`${repo}\`.\n\n` +
				`[Replacement](${url}) — same repository ID and ${evidence}. Check the release before merging. ` +
				'Closing this draft suppresses further proposals for this selector.';
			items.push({ id, ...item, tree, title, body });
		} catch { console.warn(`Could not verify ${id} download ${index + 1}; leaving for manual review.`); }
	}
	return items;
}

export async function main(root, sync, env, api = request, lookup, turn = Math.floor(Date.now() / 86400000), releaseLookup) {
	if (sync && (!env.GITHUB_TOKEN || !env.GITHUB_REPOSITORY)) throw Error('Missing GitHub credentials');
	lookup ??= findReplacement;
	releaseLookup ??= (await import('./release-repair.js')).releaseRepair;
	if (!sync) return (await plan(root, lookup, turn, () => false, releaseLookup)).map(({ title, body }) => ({ title, body }));
	return publishRepairs(root, env.GITHUB_REPOSITORY, (url, method, body) => api(url, env.GITHUB_TOKEN, method, body),
		skip => plan(root, lookup, turn, skip, releaseLookup), (report, item) => item.lines.every(line => report.split(/\r?\n/).includes(line)), item => item.branch);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
	console.log(await main(fileURLToPath(new URL('../', import.meta.url)), process.argv[2] === '--sync', process.env));
}