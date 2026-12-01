import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readEntries, SECTION_FILES } from './catalog.js';
import { createCatalogPullRequest, optionalRequest, request, runGh } from './check-star-list.js';

export const TITLE = 'Firmware mentions to review';
export const LABEL = 'firmware-watch';

const CLOSE_COMMENT = 'No firmware mentions to review.';
const GUIDANCE =
	'Confirm the maker states support (not a \'does not work\' warning), then add the build to `firmware` as `1.x.x.x (vX+)`, keeping the builds already listed (a new build never replaces 1.3.0.12). False alarm? Add it to `firmware_ignore`.';
const BUILD_RE = () => /\b(1\.[3-9]\.\d+\.\d+)\b/g;
const BUILD_CONTEXT = /\b(?:MPC\s+Sample|OS|(?:works?|runs?|starts?|boots?|tested)\s+on)(?:\s+(?:version|build))?[\s:*_`(]*(?:1\.\d+\.\d+\.\d+[\s*_`)]*(?:,\s*(?:and\s+|or\s+)?|\band\b|\bor\b)[\s*_`(]*)*$/i;
const INCOMPATIBILITY = /\b(?:(?:does not|doesn['’]t|will not|won['’]t|cannot|can['’]t)\s+(?:work|run|start|boot)|not supported|not compatible|incompatible|unsupported)\b/i;
const NEGATION = /\b(?:not|doesn['’]t|won['’]t|unsupported|broken|no\s+longer|does\s+not\s+work|will\s+not|cannot|can['’]t|incompatible|not\s+supported|not\s+compatible)\b/i;
/** Soft/negative cues — when present, stay on the review issue even if affirmative words appear nearby. */
const AMBIGUOUS = /\b(?:crash(?:es|ed|ing)?|fail(?:s|ed|ing|ure)?|broken|bugs?|issues?|planned|coming|soon|future|will|roadmap|not\s+yet|untested|experimental\s+support|beta\s+support)\b/i;
/** Clear affirmative compatibility — bare "on firmware" / "support for" are intentionally excluded. */
const AFFIRMATIVE = /\b(?:supports?\b|supported\b|works?\s+(?:on|with)|tested\s+on|requires?(?:\s+[\w.-]+){0,6}\s+firmware|needs?(?:\s+[\w.-]+){0,4}\s+firmware|compatible\s+with|runs?\s+on|starts?\s+on|boots?\s+on)\b/i;
/** Requirements-style listing such as "An Akai MPC Sample on firmware X, Y or Z". */
const REQUIREMENTS_LIST = /\b(?:an?\s+)?akai\s+mpc\s+sample\s+on\s+firmware\b|\bsupported\s+stock\s+firmware\b|\bstock\s+firmware\s*:\s*1\.\d/i;
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** Builds already declared on the entry's firmware string. */
export function parseListedBuilds(firmware) {
	if (!firmware) return [];
	return [...String(firmware).matchAll(BUILD_RE())].map((match) => match[1]);
}

function trimQuote(line) {
	const text = line.trim().replace(/\s+/g, ' ');
	return text.length > 200 ? `${text.slice(0, 197)}...` : text;
}

function buildsOnFirmwareLines(text) {
	const hits = [];
	if (!text) return hits;
	for (const raw of String(text).split(/\r?\n/)) {
		const mentionsFirmware = /firmware/i.test(raw);
		for (const match of raw.matchAll(BUILD_RE())) {
			if (!mentionsFirmware && !BUILD_CONTEXT.test(raw.slice(0, match.index))) continue;
			hits.push({ build: match[1], quote: trimQuote(raw) });
		}
	}
	return hits;
}

function earliestReleaseForBuild(releases, build) {
	const matches = [];
	for (const release of releases ?? []) {
		const hits = buildsOnFirmwareLines(release.body ?? '');
		if (hits.some((hit) => hit.build === build)) {
			matches.push(release);
		}
	}
	if (!matches.length) return null;
	return matches.sort((a, b) => String(a.published_at ?? '').localeCompare(String(b.published_at ?? '')))[0];
}

/** True when the quote clearly affirms support/requirement; ambiguous or soft claims stay on the issue. */
export function isPositiveSupport(quote) {
	const text = String(quote ?? '');
	if (!text.trim()) return false;
	if (NEGATION.test(text) || INCOMPATIBILITY.test(text) || AMBIGUOUS.test(text)) return false;
	return AFFIRMATIVE.test(text) || REQUIREMENTS_LIST.test(text);
}

/** Split flags into ready-to-merge auto updates vs human-review leftovers. */
export function partitionFlags(flags) {
	const auto = [];
	const review = [];
	for (const flag of flags) {
		(isPositiveSupport(flag.quote) ? auto : review).push(flag);
	}
	return { auto, review };
}

/** Merge new builds into an existing firmware string; never drop 1.3.0.12 or prior builds. */
export function mergeFirmware(existing, buildsToAdd) {
	const parts = [];
	const seen = new Set();
	for (const part of String(existing ?? '').split(',').map((item) => item.trim()).filter(Boolean)) {
		parts.push(part);
		for (const match of part.matchAll(BUILD_RE())) seen.add(match[1]);
	}
	for (const build of [...buildsToAdd].sort((a, b) => a.localeCompare(b))) {
		if (seen.has(build)) continue;
		seen.add(build);
		parts.push(build);
	}
	return parts.join(', ');
}

/** Read the firmware field value from entry YAML text (annotations kept, trailing comments stripped). */
export function parseFirmwareField(text) {
	const match = String(text ?? '').match(/^firmware:[ \t]*([^\r\n]*)$/m);
	if (!match) return null;
	return match[1].replace(/[ \t]+#.*$/, '').trim();
}

/** Rewrite or insert the firmware field, with the upstream quote as a YAML comment. */
export function applyFirmwareUpdate(text, firmware, quote) {
	const eol = text.includes('\r\n') ? '\r\n' : '\n';
	const safe = String(quote ?? '').trim().replace(/\s+/g, ' ').replace(/"/g, '\\"');
	const comment = `# "${safe}"`;
	const block = `${comment}${eol}firmware: ${firmware}`;
	if (/^firmware:/m.test(text)) {
		return text.replace(/(?:^|(?<=\n))(?:#[^\n]*\n)*(firmware:[^\n]*)/, block);
	}
	const suffix = text.endsWith('\n') ? '' : eol;
	return `${text}${suffix}${block}${eol}`;
}

/** Draft a ready-to-merge firmware PR for one catalog entry. */
export function draftFirmwarePullRequest(entry, flags, { existingFirmware } = {}) {
	if (!flags.length) return null;
	const id = entry.id;
	if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || !Object.hasOwn(SECTION_FILES, entry.section)) {
		throw new Error(`Refusing firmware PR for unexpected entry: ${entry.section}/${id}`);
	}
	const builds = [...new Set(flags.map((flag) => flag.build))].sort((a, b) => a.localeCompare(b));
	const baseFirmware = existingFirmware !== undefined ? existingFirmware : entry.record.firmware;
	const firmware = mergeFirmware(baseFirmware, builds);
	const quote = flags.map((flag) => flag.quote).find(Boolean) ?? '';
	const name = entry.record.name || id;
	const pathInRepo = `data/${entry.section}/${id}/${SECTION_FILES[entry.section]}`;
	const title = builds.length === 1
		? `Add firmware ${builds[0]} to ${name}`
		: `Add firmware ${builds.join(', ')} to ${name}`;
	const body = [
		`Adds upstream-supported firmware build${builds.length === 1 ? '' : 's'} to **${name}**.`,
		'',
		`- Entry: \`data/${entry.section}/${id}/\``,
		`- New build${builds.length === 1 ? '' : 's'}: ${builds.map((build) => `\`${build}\``).join(', ')}`,
		`- Resulting \`firmware\`: \`${firmware}\``,
		'',
		'Quote:',
		`> ${quote}`,
		'',
		'Catalog PR checks run when a maintainer pushes or re-runs them.'
	].join('\n');
	return {
		id,
		section: entry.section,
		branch: `auto/firmware-${id}`,
		title,
		body,
		path: pathInRepo,
		firmware,
		quote,
		builds
	};
}

/** Open one ready PR per entry for positive support flags; leave open PRs untouched. */
export async function syncFirmwarePullRequests(token, repository, entriesById, autoFlags, { gh = runGh, api = request } = {}) {
	const byId = new Map();
	for (const flag of autoFlags) {
		if (!byId.has(flag.id)) byId.set(flag.id, []);
		byId.get(flag.id).push(flag);
	}
	const opened = [];
	for (const [id, flags] of [...byId.entries()].sort(([a], [b]) => a.localeCompare(b))) {
		const entry = entriesById.get(id);
		if (!entry) continue;
		const provisional = draftFirmwarePullRequest(entry, flags);
		if (!provisional) continue;
		const existing = JSON.parse(gh(
			['pr', 'list', '--repo', repository, '--state', 'open', '--head', provisional.branch, '--json', 'url', '--limit', '1'],
			token
		));
		if (existing.length) continue;

		const base = `repos/${repository}`;
		const file = `${base}/contents/${provisional.path}`;
		const ref = await optionalRequest(`${base}/git/ref/heads/${provisional.branch}`, token, api);
		const mainSha = ref ? null : (await api(`${base}/git/ref/heads/main`, token)).object.sha;
		const previous = await optionalRequest(`${file}?ref=${encodeURIComponent(ref ? provisional.branch : 'main')}`, token, api);
		if (!previous) continue;
		const text = Buffer.from(previous.content, 'base64').toString('utf8');
		const remoteFirmware = parseFirmwareField(text);
		const draft = draftFirmwarePullRequest(entry, flags, {
			existingFirmware: remoteFirmware !== null ? remoteFirmware : entry.record.firmware
		});
		const next = applyFirmwareUpdate(text, draft.firmware, draft.quote);
		if (!ref) {
			await api(`${base}/git/refs`, token, 'POST', { ref: `refs/heads/${draft.branch}`, sha: mainSha });
		}
		if (next !== text) {
			await api(file, token, 'PUT', {
				branch: draft.branch,
				message: draft.title,
				sha: previous.sha,
				content: Buffer.from(next).toString('base64')
			});
		}
		const url = createCatalogPullRequest(token, repository, {
			branch: draft.branch,
			title: draft.title,
			body: draft.body
		}, gh);
		opened.push({ ...draft, url });
		console.log(`Synced pull request: ${draft.title}`);
	}
	return opened;
}

/** Scan one entry's cached README + release bodies for missing firmware builds. */
export function scanEntry(entry, { readme = '', releases = [] } = {}) {
	const { id, section, record } = entry;
	// Unannotated guides can mention builds for the projects they document.
	if (section === 'guides' && !record.firmware) return [];
	const listed = new Set(parseListedBuilds(record.firmware));
	const ignored = new Set(record.firmware_ignore ?? []);
	const byBuild = new Map();

	for (const hit of buildsOnFirmwareLines(readme)) {
		if (listed.has(hit.build) || ignored.has(hit.build)) continue;
		if (!byBuild.has(hit.build)) {
			byBuild.set(hit.build, {
				id,
				section,
				build: hit.build,
				quote: hit.quote,
				source: { type: 'readme' },
				earliestRelease: null
			});
		}
	}

	for (const release of releases) {
		for (const hit of buildsOnFirmwareLines(release.body ?? '')) {
			if (listed.has(hit.build) || ignored.has(hit.build)) continue;
			if (!byBuild.has(hit.build)) {
				byBuild.set(hit.build, {
					id,
					section,
					build: hit.build,
					quote: hit.quote,
					source: { type: 'release', tag: release.tag, html_url: release.html_url },
					earliestRelease: null
				});
			}
		}
	}

	for (const flag of byBuild.values()) {
		const earliest = earliestReleaseForBuild(releases, flag.build);
		if (earliest) {
			flag.earliestRelease = {
				tag: earliest.tag,
				html_url: earliest.html_url,
				published_at: earliest.published_at ?? null
			};
		}
	}

	return [...byBuild.values()].sort((a, b) => a.build.localeCompare(b.build));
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
	const lines = ['Firmware builds mentioned upstream that are not yet listed on the catalog entry:', ''];
	for (const flag of flags) {
		const yaml = `https://github.com/${repository}/blob/main/data/${flag.section}/${flag.id}/${SECTION_FILES[flag.section]}`;
		const source = flag.source.type === 'readme'
			? 'README cache'
			: `release [${flag.source.tag}](${flag.source.html_url})`;
		const earliest = flag.earliestRelease
			? ` · earliest release: [${flag.earliestRelease.tag}](${flag.earliestRelease.html_url})`
			: '';
		const caveat = INCOMPATIBILITY.test(flag.quote) ? ' · Possible incompatibility' : '';
		lines.push(`- [ ] \`${flag.id}\` (${flag.section}) — \`${flag.build}\`${caveat} · [entry YAML](${yaml})`);
		lines.push(`  > ${flag.quote}`);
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
		issue = issues.find((entry) => !entry.pull_request && entry.title === TITLE);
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
		const readme = fs.existsSync(readmePath) ? fs.readFileSync(readmePath, 'utf8') : '';
		const releases = record.repo ? (github[record.repo]?.releases ?? []) : [];
		sources[id] = { readme, releases };
	}
	return sources;
}

/** Partition scan results into ready PR drafts and review-issue flags. */
export function planFirmwareActions(entries, sourcesById, repository) {
	const flags = scanFlags(entries, sourcesById);
	const { auto, review } = partitionFlags(flags);
	const entriesById = new Map(entries.map((entry) => [entry.id, entry]));
	const autoDrafts = [];
	const byId = new Map();
	for (const flag of auto) {
		if (!byId.has(flag.id)) byId.set(flag.id, []);
		byId.get(flag.id).push(flag);
	}
	for (const [id, entryFlags] of byId) {
		const entry = entriesById.get(id);
		if (!entry) continue;
		const draft = draftFirmwarePullRequest(entry, entryFlags);
		if (draft) autoDrafts.push(draft);
	}
	return {
		auto,
		review,
		autoDrafts,
		entriesById,
		body: review.length ? formatIssueBody(review, repository) : ''
	};
}

export function formatDryRun(autoDrafts, review, body) {
	if (!autoDrafts.length && !review.length) return 'Dry run: no firmware mentions to review.';
	const lines = [TITLE];
	for (const draft of autoDrafts) {
		lines.push('', `Ready PR \`${draft.branch}\`: set \`firmware: ${draft.firmware}\``, `> ${draft.quote}`);
	}
	if (review.length) lines.push('', body);
	return lines.join('\n');
}

export function formatSyncSummary(opened, review) {
	const parts = [];
	if (opened.length) parts.push(`opened ${opened.length} firmware PR${opened.length === 1 ? '' : 's'}`);
	if (review.length) parts.push(`synced review issue (${review.length} flag${review.length === 1 ? '' : 's'})`);
	else parts.push('closed or cleared review issue');
	return `${parts.join('; ')}.`;
}

async function main() {
	const dryRun = process.argv.includes('--dry-run');
	const dataDir = path.join(root, 'data');
	const entries = readEntries(dataDir);
	const repository = process.env.GITHUB_REPOSITORY || '2wenty2wo/samplemods';
	const { auto, review, autoDrafts, entriesById, body } = planFirmwareActions(
		entries,
		loadSources(entries, dataDir),
		repository
	);

	if (dryRun) {
		console.log(formatDryRun(autoDrafts, review, body));
		return;
	}

	const token = process.env.GITHUB_TOKEN;
	if (!token || !process.env.GITHUB_REPOSITORY) {
		throw new Error('GITHUB_TOKEN and GITHUB_REPOSITORY are required; use --dry-run for local previews.');
	}
	const opened = await syncFirmwarePullRequests(token, process.env.GITHUB_REPOSITORY, entriesById, auto);
	await syncFirmwareIssue(token, process.env.GITHUB_REPOSITORY, review, body);
	console.log(formatSyncSummary(opened, review));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
	main().catch((error) => {
		console.error(error);
		process.exitCode = 1;
	});
}
