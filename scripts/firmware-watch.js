import fs from 'node:fs';
import { Lexer } from 'marked';
import { evidenceKey, preserveReviews } from './firmware-decisions.js';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { evidenceScope, matchesRelease, readEntries, SECTION_FILES } from './catalog.js';
import { markdownText, optionalRequest, request } from './check-star-list.js';
import { readmeForEntry } from './readme-cache.js';

export const TITLE = 'Firmware mentions to review';
export const LABEL = 'firmware-watch';

const CLOSE_COMMENT = 'No firmware mentions to review.';
const GUIDANCE = 'Confirm the maker states support before changing `firmware`. Keep previous builds. Successful emulator tests count; identify them as emulator tests, not hardware tests. Do not treat requirements or install notes as test results. Tick to acknowledge unchanged evidence. Use `firmware_ignore` for permanent exclusions.';
const BUILD_RE = () => /\b(1\.[3-9]\.\d+\.\d+)\b/g;
const BUILD_CONTEXT = /\b(?:MPC\s+Sample|OS|(?:works?|runs?|starts?|boots?|supported|tested(?: working)?)\s+on)(?:\s+(?:version|build))?[\s:*_`(]*(?:1\.\d+\.\d+\.\d+[\s*_`)]*(?:,\s*(?:and\s+|or\s+)?|\band\b|\bor\b)[\s*_`(]*)*$/i;
const WITHDRAWAL = /\b(?:no longer (?:works?|supported|compatible)|(?:dropped|removed|withdrawn|discontinued) support|support (?:has been |was |is )?(?:dropped|removed|withdrawn|discontinued)|fails? to (?:boot|load|run)|failed to (?:boot|load|run)|crashes|not working|broken on|does not support|doesn['’]t support)\b/i;
const INCOMPATIBILITY = /\b(?:(?:did not|didn['’]t|does not|doesn['’]t|will not|won['’]t|cannot|can['’]t)\s+(?:work|run|start|boot|pass|load)|not supported|not compatible|incompatible|unsupported)\b/i;
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** Builds already declared on the entry's firmware string. */
export function parseListedBuilds(firmware) {
	if (!firmware) return [];
	return [...String(firmware).matchAll(BUILD_RE())].map((match) => match[1]);
}

const WARNING = 'Possible incompatibility';
const priority = ['Needs review', 'Installation note', 'Requirement', 'Support stated', 'Tested', 'Emulator tested', 'Hardware tested', WARNING];
const clauses = /(?:[.!;]|\s+[–—])\s+|\s+\(on (?:another|other) firmware\b|,?\s+but\s+(?=firmware\b)|,\s+(?=not tested on hardware|not (?:supported on|compatible with) (?:firmware )?1\.)/i;
const versions = /\b(1\.[3-9]\.\d+\.\d+)\b|\bfirmware\s+v?(1\.[3-9](?:\.\d+)?)\b(?!\.\d)(\+|\s+or (?:newer|later|higher)\b)|\b(?:not compatible with |not supported on |incompatible with )(?:firmware )?(1\.[3-9])\b(?!\.\d)|\bfirmware (1\.[3-9])(?= (?:is )?(?:not supported|incompatible|unsupported|no longer supported)\b)/gi;

function evidenceKind(line) {
	// Remove only the negated failure, not a separate warning in the same sentence.
	const warnings = line
		.replace(/\b(?:no(?: more| longer)?|zero|without(?: any)?|never) (?:crashes|fail(?:s|ed)? to (?:boot|load|run))\b/gi, '')
		// A standalone count is different from “preset 0 crashes”.
		.replace(/(?:^|[:,(])\s*0 crashes(?=$|[.,!;)])/gi, ' ');
	if (INCOMPATIBILITY.test(warnings) || WITHDRAWAL.test(warnings)) return WARNING;
	if (/\?|\b(?:untested|not yet|(?:not|never)(?: been)? (?:tested|verified|confirmed)|no (?:\w+ ){0,3}tests?|no (?:\w+ ){0,3}tested|planned|might|may|should|could|todo|simulator|example|pending|failed|try|unverified)\b/i.test(line)) return 'Needs review';
	const emulator = /\b(?:emulat(?:or|ors|ed|ion)|qemu|virtual mpc sample)\b/i.test(line);
	const test = /\b(?:tested|verified|passed|booted|loaded as inserts|confirmed working)\b/i.test(line);
	const works = /\b(?:works|runs|boots)\b/i.test(line);
	if (emulator && (test || works)) return 'Emulator tested';
	if (test && /\b(?:physical|hardware|real (?:unit|device)|on[ -]device)\b/i.test(line)) return 'Hardware tested';
	if (test) return 'Tested';
	if (/\b(?:requires?|required|requiring|needs?|minimum|or (?:later|newer|higher))\b/i.test(line)) return 'Requirement';
	if (/\b(?:install(?:ing|ation|er)?|sampqol|sampleboot|mp selector|hs boot)\b/i.test(line)) return 'Installation note';
	if (!emulator && (works || /\b(?:supports?|supported|compatible with)\b/i.test(line))) return 'Support stated';
	return 'Needs review';
}

// Keep visible Markdown labels, not versions embedded in link destinations.
function visibleText(tokens) {
	return tokens.map(token => token.tokens ? visibleText(token.tokens) : token.raw).join('');
}

// Keep paths, example commands and product versions out of the evidence. Classify
// before clipping so a warning at the end of a long sentence is not lost.
function firmwareMentions(text) {
	const hits = [];
	let fence;
	for (const raw of text.replace(/<!--[\s\S]*?-->/g, '').split(/\r?\n/)) {
		const marker = raw.trim().match(/^(`{3,}|~{3,})/)?.[1];
		if (marker) fence = fence === marker ? null : fence ?? marker;
		if (marker || fence) continue;
		const visible = raw.includes('](') ? visibleText(Lexer.lexInline(raw)) : raw;
		const clean = visible.replace(/[*`]/g, '').replace(/(\b1\.\d+\.\d+\.\d+)\/(?=1\.\d+\.\d+\.\d+\b)/g, '$1, ')
			.split(/\s+/).map(word => /\/|\.(?:zip|so|img|bin|txt|md)\b/i.test(word) ? word.match(/[.!;]$/)?.[0] ?? '' : word).join(' ').trim();
		for (const line of clean.split(clauses)) {
			const kind = evidenceKind(line);
			for (const match of line.matchAll(versions)) {
				const before = line.slice(0, match.index);
				if (match[1] && !/firmware/i.test(line) && !BUILD_CONTEXT.test(before)) continue;
				if (/\bversion $/i.test(before) && !/\b(?:firmware|os|mpc sample) version $/i.test(before)) continue;
				const build = match[1] ?? match[4] ?? match[5] ?? `${match[2]}+`;
				const start = Math.max(0, match.index - 110);
				hits.push({ build, kind, line, quote: line.slice(start, start + 200).trim() });
			}
		}
	}
	return hits;
}

/** Preserve all evidence for review decisions, displaying warnings before successes. */
export function scanEntry(entry, { readme = '', releases = [] } = {}) {
	const { id, section, record } = entry;
	if (['removed', 'archived'].includes(record.status)) return [];
	if ((section === 'guides' && !record.firmware) || (section === 'plugins' && record.hosts)) return [];
	const listed = new Set(parseListedBuilds(record.firmware));
	const byBuild = new Map();
	function collect(text, source) {
		for (const { build, kind, line, quote } of firmwareMentions(text)) {
			if (record.firmware_ignore?.includes(build)) continue;
			const flag = byBuild.get(build) ?? { id, section, build, evidence: [], earliestRelease: null };
			flag.evidence.push([kind, line, source.type, source.tag]);
			if (priority.indexOf(kind) > priority.indexOf(flag.kind)) Object.assign(flag, { kind, quote, source });
			if (source.type === 'release' && (!flag.earliestRelease || source.published_at < flag.earliestRelease.published_at)) {
				flag.earliestRelease = source;
			}
			byBuild.set(build, flag);
		}
	}
	if (evidenceScope(record).readme) collect(readme, { type: 'readme' });
	for (const { tag, body, html_url, published_at } of releases) {
		if (!matchesRelease(record, tag)) continue;
		collect(body ?? '', { type: 'release', tag, html_url, published_at });
	}
	return [...byBuild.values()].filter(({ build, kind }) => {
		if (kind === WARNING) return true;
		if (build.endsWith('+')) return !String(record.firmware).replace(/(1\.[3-9])\.0\+/g, '$1+').includes(build.replace('.0+', '+'));
		return !listed.has(build);
	}).sort((a, b) => a.build.localeCompare(b.build));
}

/** Scan all catalog entries using a sources map keyed by entry id. */
export function scanFlags(entries, sourcesById) {
	const flags = [];
	for (const entry of entries) {
		flags.push(...scanEntry(entry, sourcesById[entry.id] ?? {}));
	}
	return flags.sort((a, b) => a.id.localeCompare(b.id) || a.build.localeCompare(b.build));
}

export function formatIssueBody(flags, repository) {
	const lines = ['Firmware builds mentioned upstream that need review:', ''];
	for (const flag of flags) {
		const yaml = `https://github.com/${repository}/blob/main/data/${flag.section}/${flag.id}/${SECTION_FILES[flag.section]}`;
		const source = flag.source.type === 'readme'
			? 'README cache'
			: `release [${flag.source.tag}](${flag.source.html_url})`;
		const earliest = flag.earliestRelease
			? ` · earliest release: [${flag.earliestRelease.tag}](${flag.earliestRelease.html_url})`
			: '';
		const conflict = flag.kind === WARNING && flag.evidence.some(([kind]) => priority.indexOf(kind) >= priority.indexOf('Support stated') && kind !== WARNING);
		const caveat = ` · **${flag.kind}**${conflict ? ' (conflicting evidence)' : ''}`;
		lines.push(`- [ ] \`${flag.id}\` (${flag.section}) — \`${flag.build}\`${caveat} · [entry YAML](${yaml}) <!-- fw:${evidenceKey(flag)} -->`);
		lines.push(`  > ${markdownText(flag.quote)}`);
		lines.push(`  Source: ${source}${earliest}`);
		lines.push('');
	}
	lines.push(GUIDANCE);
	return lines.join('\n');
}

async function ensureLabel(token, repository) {
	if (!await optionalRequest(`repos/${repository}/labels/${LABEL}`, token)) {
		await request(`repos/${repository}/labels`, token, 'POST', {
			name: LABEL,
			color: 'fbca04',
			description: 'Upstream firmware builds to review for catalog entries'
		});
	}
}

/** Find by exact title among open issues; create/update one issue or close when empty. */
export async function syncFirmwareIssue(token, repository, flags, body) {
	const base = `repos/${repository}`;
	let page = 1;
	let issues;
	let issue;
	do {
		issues = await request(`${base}/issues?state=open&per_page=100&page=${page++}`, token);
		issue = issues.find((entry) => !entry.pull_request && entry.title === TITLE && entry.user?.login === 'samplemods-bot[bot]');
	} while (!issue && issues.length === 100);

	if (!flags.length) {
		if (issue) {
			await request(`${base}/issues/${issue.number}/comments`, token, 'POST', { body: CLOSE_COMMENT });
			await request(`${base}/issues/${issue.number}`, token, 'PATCH', { state: 'closed' });
		}
		return;
	}

	await ensureLabel(token, repository);
	if (!issue) {
		await request(`${base}/issues`, token, 'POST', { title: TITLE, body, labels: [LABEL] });
		return;
	}
	body = preserveReviews(body, issue.body);
	const labels = issue.labels.map((label) => label.name);
	if (issue.body !== body || !labels.includes(LABEL)) {
		await request(`${base}/issues/${issue.number}`, token, 'PATCH', {
			body,
			labels: [...new Set([...labels, LABEL])]
		});
	}
}

function loadSources(entries, dataDir) {
	const githubPath = path.join(dataDir, 'github.json');
	const github = fs.existsSync(githubPath) ? JSON.parse(fs.readFileSync(githubPath, 'utf8')) : {};
	const readmeDir = path.join(dataDir, 'readme');
	const sources = {};
	for (const { id, record } of entries) {
		const readmePath = path.join(readmeDir, `${id}.md`);
		const readme = readmeForEntry(fs.existsSync(readmePath) ? fs.readFileSync(readmePath, 'utf8') : null, record.readme_path);
		const releases = record.repo ? (github[record.repo]?.releases ?? []) : [];
		sources[id] = { readme, releases };
	}
	return sources;
}

async function main() {
	const dryRun = process.argv.includes('--dry-run');
	const dataDir = path.join(root, 'data');
	const entries = readEntries(dataDir);
	const flags = scanFlags(entries, loadSources(entries, dataDir));
	const repository = process.env.GITHUB_REPOSITORY || '2wenty2wo/samplemods';
	const body = flags.length ? formatIssueBody(flags, repository) : '';

	if (dryRun) {
		if (!flags.length) {
			console.log('Dry run: no firmware mentions to review.');
			return;
		}
		console.log(`${TITLE}\n\n${body}`);
		return;
	}

	const token = process.env.GITHUB_TOKEN;
	if (!token || !process.env.GITHUB_REPOSITORY) {
		throw new Error('GITHUB_TOKEN and GITHUB_REPOSITORY are required; use --dry-run for local previews.');
	}
	await syncFirmwareIssue(token, process.env.GITHUB_REPOSITORY, flags, body);
	console.log(flags.length
		? `Synced firmware watch issue (${flags.length} flag${flags.length === 1 ? '' : 's'}).`
		: 'Closed firmware watch issue (none remaining).');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
	main().catch((error) => {
		console.error(error);
		process.exitCode = 1;
	});
}