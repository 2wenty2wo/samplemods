import { packageKey } from './downloads.js';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { targetsGithubRepo } from '../src/lib/categories.js';
import { releaseDisplayLabel } from '../src/lib/release-label.js';
import { readEntries } from './catalog.js';
import { COMPAT_LAUNCHERS, readCompat } from './compat.js';
import { parseListedBuilds } from './firmware-watch.js';
import { renderMarkdown } from './render-markdown.js';
import { manualReleases } from './watch.js';
import {
	matchingVideos,
	mergeVideos,
	normalizeVideos,
	normalizeYoutubeWatch,
	youtubeWatchKey
} from './youtube.js';
import { collectReleaseHistory, buildEntryReleaseHistories, releaseMatcher } from './release-history.js';
import { buildMakers, readMakerProfiles } from './makers.js';
import { HEARTS_API_BASE, fetchHeartCounts } from '../src/lib/hearts.js';
import { popularRanks } from './popular.js';
import { readmeForEntry } from './readme-cache.js';
import { buildSceneStats, collectCatalogGrowth } from './scene-stats.js';
import {
	effectiveFirmwareLines,
	firmwareMetaFromLines,
	launcherFirmwareByEntry
} from '../src/lib/firmware.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const mediaDir = path.join(root, 'static', 'media');
const healthPath = path.join(root, 'data', 'health.json');
const repoHealth = fs.existsSync(healthPath) ? JSON.parse(fs.readFileSync(healthPath, 'utf8')).repos : {};
const githubPath = path.join(root, 'data', 'github.json');
const watchPath = path.join(root, 'data', 'watch.json');
const contributorsPath = path.join(root, 'data', 'contributors.json');
const outPath = path.join(root, 'src', 'lib', 'data.json');
const publicCatalogPath = path.join(root, 'static', 'catalog.json');
const detailsPath = path.join(root, 'src', 'lib', 'server', 'details.json');
const catalogMetaPath = path.join(root, 'src', 'lib', 'catalog-meta.json');
const details = {};

/** Always first in each entry's "Works with" list when compatible. */
const PRIMARY_LAUNCHER = 'sampleboot';
const COMPAT_LAUNCHER_IDS = Object.keys(COMPAT_LAUNCHERS);

/**
 * Parse `git log --format=COMMIT:%aI --name-status --diff-filter=AR -M -- data` output
 * (newest-to-oldest) to find each entry's original addition timestamp across renames/section moves.
 * Returns null values if git history is unavailable or shallow (single commit).
 * @param {string} gitOutput
 * @param {Array<{ id: string, section: string, file: string }>} catalogEntries
 * @returns {Map<string, string>}
 */
export function parseEntryAddedDates(gitOutput, catalogEntries) {
	const trackedPathToId = new Map();
	for (const entry of catalogEntries) {
		const relPath = path.posix.join('data', entry.section, entry.id, path.basename(entry.file));
		trackedPathToId.set(relPath, entry.id);
	}
	const addedById = new Map();
	const commitDates = new Set();
	let currentCommitDate = null;
	for (const rawLine of String(gitOutput ?? '').split(/\r?\n/)) {
		const line = rawLine.trim();
		if (!line) continue;
		if (line.startsWith('COMMIT:')) {
			currentCommitDate = line.slice(7).trim() || null;
			if (currentCommitDate) commitDates.add(currentCommitDate);
			continue;
		}
		if (!currentCommitDate) continue;
		const parts = line.split('\t');
		const status = parts[0];
		if (status === 'A' && parts[1]) {
			const id = trackedPathToId.get(parts[1]);
			if (id) {
				addedById.set(id, currentCommitDate);
			}
		} else if (status.startsWith('R') && parts[1] && parts[2]) {
			const oldPath = parts[1];
			const newPath = parts[2];
			const id = trackedPathToId.get(newPath);
			if (id) {
				trackedPathToId.delete(newPath);
				trackedPathToId.set(oldPath, id);
				addedById.set(id, currentCommitDate);
			}
		}
	}
	if (catalogEntries.length > 1 && commitDates.size <= 1) {
		return new Map();
	}
	return addedById;
}

/**
 * Compute firmware filter lines, chip status, and chip label from the maker's `firmware` field:
 * - `firmware_lines`: every major line listed (`'1.3'` and/or `'1.4'`); empty when neither
 * - `firmware_status`: primary chip tier (`'1.4'` if any 1.4, else `'1.3'`, else null)
 * - `firmware_label`: unified `"FW 1.3 · 1.4"` / `"FW 1.4"` / `"FW 1.3"` format
 * @param {string | null | undefined | { firmware?: string | null }} input
 * @returns {{
 *   firmware_lines: Array<'1.3' | '1.4'>,
 *   firmware_status: '1.4' | '1.3' | null,
 *   firmware_label: string | null
 * }}
 */
export function computeFirmwareStatus(input) {
	const raw = typeof input === 'object' && input !== null ? input.firmware : input;
	const fw = typeof raw === 'string' ? raw.trim() : '';
	const builds = parseListedBuilds(fw);
	const has14 = /(?<![\w.])1\.4(?:\.(?:\d+|x))*(?![\w.])/i.test(fw);
	const has13 = builds.some((b) => b.startsWith('1.3.')) || /\b1\.3(?:\.[0-9x]+|\b)/i.test(fw);

	/** @type {Array<'1.3' | '1.4'>} */
	const lines = [];
	if (has13) lines.push('1.3');
	if (has14) lines.push('1.4');
	return firmwareMetaFromLines(lines);
}

/** @param {{ section: string, record: { hosts?: string[], firmware?: string }, file: string }} entry */
export function pluginFirmwareError({ section, record, file }) {
	const hasHosts = Array.isArray(record.hosts) && record.hosts.length > 0;
	if (section === 'knob-fx') {
		if (hasHosts) return `${file}: knob-fx entries must not list hosts`;
		if (!computeFirmwareStatus(record.firmware).firmware_lines.includes('1.4')) {
			return `${file}: knob-fx entries need MPC Sample 1.4 firmware`;
		}
		return null;
	}
	if (section === 'plugins') {
		if (!hasHosts) return `${file}: plugins need hosts (host app ids)`;
		return null;
	}
	return null;
}

/** Only the panel declares the relationship. An effect must be optional, not a requirement. */
export function validatePanelFx({ section, record, file }, entries) {
	const ids = record.compatible_fx;
	if (ids === undefined) return;
	if (section !== 'plugins' || !Array.isArray(ids) || !ids.length || new Set(ids).size !== ids.length) {
		throw new Error(`${file}: compatible_fx needs distinct Knob FX IDs on a plugin`);
	}
	for (const id of ids) {
		if (!entries.some(entry => entry.id === id && entry.section === 'knob-fx') || record.requires?.includes(id)) {
			throw new Error(`${file}: compatible_fx must reference optional Knob FX, not "${id}"`);
		}
	}
}

/** Validate per-project boot reports and normalize unquoted YAML firmware numbers for consumers. */
export function normalizeCompatibleFirmware({ id, record, file }, ids) {
	const normalized = {};
	for (const field of ['compatible_firmware', 'no_boot']) {
		const reports = record[field];
		if (reports === undefined) continue;
		if (!reports || typeof reports !== 'object' || Array.isArray(reports)) {
			throw new Error(`${file}: ${field} must map entry ids to firmware lines`);
		}
		normalized[field] = {};
		for (const [target, lines] of Object.entries(reports)) {
			if (!ids.has(target) || target === id) {
				throw new Error(`${file}: ${field} ${target === id ? 'cannot reference itself' : `unknown entry id "${target}"`}`);
			}
			if (!Array.isArray(record.compatible) || !record.compatible.includes(target)) {
				throw new Error(`${file}: ${field} entry id "${target}" must be listed in compatible`);
			}
			if (!Array.isArray(lines) || !lines.length || lines.some((line) => !['1.3', '1.4', 1.3, 1.4].includes(line))) {
				throw new Error(`${file}: ${field}.${target} must list firmware lines 1.3 or 1.4`);
			}
			normalized[field][target] = [...new Set(lines.map(String))];
		}
	}
	return normalized;
}

/**
 * Generate 200px-wide WebP thumbnails (first frame for GIFs) into `<targetMediaDir>/<id>/thumbs/<name>.webp`.
 * Warns and skips individual images that fail rather than failing the build.
 * @param {string[]} media
 * @param {string} dir
 * @param {string} id
 * @param {string} targetMediaDir
 * @param {{ warn?: (message: string) => void }} [options]
 * @returns {Promise<string[]>}
 */
export async function buildScreenshotThumbs(media, dir, id, targetMediaDir, { warn = console.warn } = {}) {
	const screenshots = media.filter((file) => file.startsWith('screenshots/'));
	if (!screenshots.length) return [];
	const thumbsDir = path.join(targetMediaDir, id, 'thumbs');
	fs.mkdirSync(thumbsDir, { recursive: true });
	const thumbs = [];
	for (const file of screenshots) {
		const name = `${path.parse(file).name}.webp`;
		try {
			await sharp(fs.readFileSync(path.join(dir, file)), { pages: 1 })
				.resize({ width: 200, withoutEnlargement: true })
				.webp({ quality: 72 })
				.toFile(path.join(thumbsDir, name));
			thumbs.push(`media/${id}/thumbs/${name}`);
		} catch (err) {
			warn(`warn: failed to build thumbnail for ${id}/${file}: ${err.message}`);
		}
	}
	return thumbs;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
const entries = readEntries();
const records = entries.map(entry => entry.record);
const entryIds = new Set(entries.map(({ id }) => id));
for (const entry of entries) {
	const error = pluginFirmwareError(entry);
	if (error) throw new Error(error);
	validatePanelFx(entry, entries);
	Object.assign(entry.record, normalizeCompatibleFirmware(entry, entryIds));
}
const entryNames = new Map(entries.map(({ id, record }) => [id, record.name]));
const compatFile = readCompat(path.join(root, 'data')) ?? {};
/** @type {Record<string, Record<string, { versions: string, checked_by: string, notes: string, status?: string, versions_1_4?: string }>>} */
const launcherRows = {};
for (const launcherId of COMPAT_LAUNCHER_IDS) {
	const snapshot = compatFile[launcherId];
	const rows = Object.fromEntries(Object.entries(snapshot?.entries ?? {})
		.filter(([id]) => id !== launcherId && entries.some((entry) => entry.id === id)));
	const launcher = entries.find(({ id }) => id === launcherId)?.record;
	for (const id of launcher?.compatible ?? []) {
		const versions = launcher.compatible_versions?.[id];
		if (typeof versions === 'string' && !Object.hasOwn(rows, id)) {
			rows[id] = { versions, checked_by: '', notes: '' };
		}
	}
	launcherRows[launcherId] = rows;
}
const hasCompatRows = COMPAT_LAUNCHER_IDS.some((id) => Object.keys(launcherRows[id]).length > 0);
// Only this generated directory is cleared; original media stays with each entry.
fs.rmSync(mediaDir, { recursive: true, force: true });

/** @type {Map<string, string>} */
let addedById = new Map();
try {
	const gitOut = execFileSync(
		'git',
		['log', '--format=COMMIT:%aI', '--name-status', '--diff-filter=AR', '-M', '--', 'data'],
		{ cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }
	);
	addedById = parseEntryAddedDates(gitOut, entries);
} catch {
	addedById = new Map();
}

let github = {};
if (fs.existsSync(githubPath)) {
	github = JSON.parse(fs.readFileSync(githubPath, 'utf8'));
}
let watchState = {};
if (fs.existsSync(watchPath)) {
	try { watchState = JSON.parse(fs.readFileSync(watchPath, 'utf8')) ?? {}; }
	catch { watchState = {}; }
}
let catalogStars = null;
if (fs.existsSync(contributorsPath)) {
	try {
		const payload = JSON.parse(fs.readFileSync(contributorsPath, 'utf8'));
		if (typeof payload?.stars === 'number' && Number.isFinite(payload.stars) && payload.stars > 0) {
			catalogStars = payload.stars;
		}
	} catch {
		catalogStars = null;
	}
}

/** @type {Array<Record<string, unknown>>} */
const mods = [];
const readmes = new Map();
for (const { id, section, dir, record: raw, media } of entries) {
	const gh = raw.repo ? github[raw.repo] ?? {} : {};
	const watchItems = !raw.repo && Array.isArray(watchState[id]?.items) ? watchState[id].items : [];
	const watchReleases = raw.repo ? [] : manualReleases(raw, watchItems);
	const aboutPath = path.join(dir, 'about.md');
	const mirroredReadmePath = path.join(root, 'data', 'readme', `${id}.md`);
	const readmePath = fs.existsSync(aboutPath)
		? aboutPath
		: raw.repo
			? mirroredReadmePath
			: aboutPath;
	const fromRepo = readmePath === mirroredReadmePath;
	// A readme_path README resolves its relative links and images from its own folder.
	const sourcePath = (fromRepo && raw.readme_path) || gh.readme_path || 'README.md';
	// Two repository 404s suppress links until recovery, without changing editorial status.
	const unavailableRepo = raw.status === 'removed' || repoHealth?.[raw.repo] === 2 ? raw.repo : null;
	const markdownOptions = { repo: raw.repo, website: raw.website, status: raw.status, repoUnavailable: !!unavailableRepo, branch: gh.default_branch ?? 'main', readmePath: sourcePath, name: raw.name };
	if (fs.existsSync(mirroredReadmePath)) {
		readmes.set(id, readmeForEntry(fs.readFileSync(mirroredReadmePath, 'utf8'), raw.readme_path));
	}
	const readmeText = raw.readme_link_only ? ''
		: fromRepo ? readmes.get(id) ?? ''
			: fs.existsSync(aboutPath) ? fs.readFileSync(aboutPath, 'utf8') : '';
	const ghReleases = [...(gh.releases ?? [])].sort((a, b) => {
		const aTime = Date.parse(a?.published_at ?? '');
		const bTime = Date.parse(b?.published_at ?? '');
		const aValid = Number.isFinite(aTime);
		const bValid = Number.isFinite(bTime);
		if (aValid && bValid) return bTime - aTime;
		if (aValid) return -1;
		if (bValid) return 1;
		return 0;
	});
	const matches = releaseMatcher(raw, records);
	const matchingReleases = ghReleases.filter(release => matches(release.tag));
	const shownReleases = matchingReleases.slice(0, 3);
	const newestMatching = matchingReleases[0] ?? null;
	// Manual titles win duplicates; all videos share one newest-first order from cached dates.
	// Undated videos stay last in input order. The build only reads data/watch.json, never fetches.
	const manualVideos = normalizeVideos(raw.videos, id);
	const watchRule = raw.youtube_watch === undefined ? null : normalizeYoutubeWatch(raw.youtube_watch, id);
	const automaticVideos = watchRule
		? matchingVideos(watchRule, watchState[youtubeWatchKey(watchRule.channel)])
		: [];
	const videos = mergeVideos(manualVideos, automaticVideos, watchState);
	const controls = Object.values(gh.inspections?.[id] ?? {}).flatMap(item => item.controls ?? []);
	details[id] = {
		...(controls.length && raw.status !== 'removed' ? { plugin_controls: controls } : {}),
		readme_html: readmeText ? renderMarkdown(readmeText, markdownOptions) : '',
		readme_from_repo: fromRepo,
		...(raw.readme_link_only ? { readme_link_only: true } : {}),
		// The About footer links to the file actually shown, not the root README.
		readme_url: fromRepo && raw.readme_path && !unavailableRepo
			? `https://github.com/${raw.repo}/blob/${encodeURIComponent(markdownOptions.branch)}/${raw.readme_path.split('/').map(encodeURIComponent).join('/')}`
			: null,
		...(videos.length ? { videos } : {}),
		releases: raw.repo
			? shownReleases.map(({ body, ...release }) => ({
				...release,
				...(unavailableRepo && { html_url: null }),
				label: releaseDisplayLabel(release.tag, release.name, raw.release_firmware),
				body_html: renderMarkdown(body, { ...markdownOptions, readmePath: 'README.md', name: '' })
			}))
			: watchReleases
	};
	if (hasCompatRows) {
		if (Object.hasOwn(launcherRows, id) && Object.keys(launcherRows[id]).length) {
			// Launcher page: firmware id → compat row
			details[id].compat_rows = launcherRows[id];
		} else {
			// Firmware page: launcher id → this firmware's row under that launcher
			const rows = {};
			for (const launcherId of COMPAT_LAUNCHER_IDS) {
				if (Object.hasOwn(launcherRows[launcherId], id)) {
					rows[launcherId] = launcherRows[launcherId][id];
				}
			}
			if (Object.keys(rows).length) details[id].compat_rows = rows;
		}
	}
	for (const file of media) {
		const destination = path.join(mediaDir, id, file);
		fs.mkdirSync(path.dirname(destination), { recursive: true });
		fs.copyFileSync(path.join(dir, file), destination);
	}
	const thumbs = await buildScreenshotThumbs(media, dir, id, mediaDir);
	const logo = media.find((file) => file.startsWith('logo.'));
	const newestWatch = watchItems.length ? watchReleases[0] ?? null : null;
	const compatIds = launcherRows[id] ? Object.keys(launcherRows[id]) : [];
	const fwMeta = computeFirmwareStatus(raw.firmware);
	mods.push({
		id,
		section,
		...raw,
		...(unavailableRepo && { repo_unavailable: true }),
		// Filter once for both website fallbacks and the public catalog. Keep the repo for recovery.
		...(targetsGithubRepo(raw.website, unavailableRepo) && { website: undefined }),
		...(raw.downloads && { downloads: raw.downloads.flatMap(row => {
			const url = row.url ?? gh.packages?.[packageKey(row)]?.url;
			return url && !targetsGithubRepo(url, unavailableRepo) ? [{ label: row.label, url }] : [];
		}) }),
		...fwMeta,
		...(raw.hosts?.length
			? { host_names: raw.hosts.map((hostId) => entryNames.get(hostId) ?? hostId) }
			: {}),
		...(compatIds.length
			? { compatible: [...new Set([...(raw.compatible ?? []), ...compatIds])] }
			: {}),
		added: addedById.get(id) ?? null,
		price: raw.price ?? 'free',
		source: raw.source ?? (raw.repo ? 'open' : 'closed'),
		stars: gh.stars ?? null,
		forks: gh.forks ?? null,
		pushed_at: gh.pushed_at ?? null,
		last_commit_at: gh.last_commit_at ?? null,
		contributors: gh.contributors ?? null,
		open_issues: gh.open_issues ?? null,
		license: raw.source === 'mixed' ? null : gh.license ?? null,
		latest_release: (() => {
			/** @param {{ tag?: string, published_at?: string | null, html_url?: string | null, name?: string | null, label?: string } | null} base */
			const withLabel = (base) => {
				if (!base?.tag) return null;
				const match = matchingReleases.find((r) => r.tag === base.tag)
					?? (newestWatch && newestWatch.tag === base.tag ? newestWatch : null);
				const name = match?.name ?? base.name ?? null;
				return {
					...base,
					...(targetsGithubRepo(base.html_url, unavailableRepo) && { html_url: null }),
					label: match?.label ?? releaseDisplayLabel(base.tag, name, raw.release_firmware)
				};
			};
			if (raw.repo) {
				if (raw.release_prefix) {
					return newestMatching
						? withLabel({ tag: newestMatching.tag, published_at: newestMatching.published_at, name: newestMatching.name })
						: withLabel(gh.latest_release && matches(gh.latest_release.tag) ? gh.latest_release : null);
				}
				// GitHub /releases/latest skips prereleases; fall back to the newest listed release.
				const fallback = newestMatching
					? { tag: newestMatching.tag, published_at: newestMatching.published_at, name: newestMatching.name }
					: null;
				return withLabel(gh.latest_release && matches(gh.latest_release.tag) ? gh.latest_release : fallback);
			}
			if (newestWatch) {
				return withLabel({
					tag: newestWatch.tag,
					published_at: newestWatch.published_at,
					html_url: newestWatch.html_url,
					name: newestWatch.name,
					label: newestWatch.label
				});
			}
			if (raw.version) {
				return withLabel({ tag: raw.version, published_at: raw.released ?? null, html_url: raw.website });
			}
			return null;
		})(),
		archived: gh.archived ?? null,
		github_description: gh.description ?? null,
		logo: logo ? `media/${id}/${logo}` : null,
		screenshots: media.filter((file) => file.startsWith('screenshots/')).map((file) => `media/${id}/${file}`),
		thumbs
	});
}

for (const mod of mods) {
	if (mod.section === 'knob-fx') {
		const panels = mods.filter(m => m.compatible_fx?.includes(mod.id));
		if (panels.length) mod.fx_panels = panels.map(m => m.id);
	}
	mod.required_by = mods
		.filter((m) => (m.requires ?? []).includes(mod.id))
		.map((m) => m.id);
	mod.derived = mods
		.filter((m) => (m.based_on ?? []).includes(mod.id))
		.map((m) => m.id);
	mod.launchers = mods
		.filter((m) => (m.compatible ?? []).includes(mod.id))
		.sort((a, b) => {
			if (a.id === PRIMARY_LAUNCHER) return -1;
			if (b.id === PRIMARY_LAUNCHER) return 1;
			const aInactive = a.status === 'archived' || a.status === 'removed';
			const bInactive = b.status === 'archived' || b.status === 'removed';
			return aInactive - bInactive; // active launchers first
		})
		.map((m) => m.id);
	mod.plugins = mods
		.filter((m) => (m.hosts ?? []).includes(mod.id))
		.map((m) => m.id);
}

// Effective firmware lines = maker-stated ∪ launcher-reported (from compat.json).
const reportedFirmware = launcherFirmwareByEntry(mods, compatFile);
for (const mod of mods) {
	const reported = reportedFirmware.get(mod.id);
	if (!reported?.length) continue;
	Object.assign(mod, firmwareMetaFromLines(effectiveFirmwareLines(mod.firmware_lines, reported)));
}

mods.sort((a, b) => String(a.name).localeCompare(String(b.name)));

// Heart counts at build time, so pages prerender in their final order. Empty when the API is unreachable.
const heartsSnapshot = await fetchHeartCounts(HEARTS_API_BASE, (url, init) => fetch(url, { ...init, signal: AbortSignal.timeout(5000) }));
const counts = heartsSnapshot.ok ? heartsSnapshot.counts : {};
fs.writeFileSync(path.join(root, 'src/lib/hearts-snapshot.json'), JSON.stringify(counts) + '\n');
const ranks = popularRanks(mods, counts, readmes);
for (const mod of mods) mod.popular = ranks.get(mod.id).score;

const json = JSON.stringify(mods, null, 2) + '\n';
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, json);
fs.mkdirSync(path.dirname(publicCatalogPath), { recursive: true });
fs.writeFileSync(publicCatalogPath, json);
fs.mkdirSync(path.dirname(detailsPath), { recursive: true });
const history = await collectReleaseHistory(root, github, { entries: mods, cache: process.env.RELEASE_HISTORY_CACHE || undefined });
const entryHistories = buildEntryReleaseHistories(mods, history, details);
for (const mod of mods) details[mod.id].release_history = entryHistories[mod.id];
fs.writeFileSync(detailsPath, JSON.stringify(details, null, 2) + '\n');
const makers = buildMakers(mods, history, readMakerProfiles(path.join(root, 'data'), mods), details);
fs.writeFileSync(path.join(root, 'src/lib/server/makers.json'), JSON.stringify({ makers, history: { complete: history.complete, cacheSaved: history.cacheSaved, snapshots: history.snapshots } }, null, 2) + '\n');
const asOf = new Date().toISOString();
const catalogThrough = new Intl.DateTimeFormat('en-CA', { timeZone: 'Australia/Sydney' }).format(new Date(asOf));
const mediaSourcesPath = path.join(root, 'data/media-sources.json');
const scene = buildSceneStats(mods, makers, history, {
	asOf, growth: history.complete ? collectCatalogGrowth(root, catalogThrough, mods.length) : null,
	details, watch: watchState,
	mediaSources: fs.existsSync(mediaSourcesPath) ? JSON.parse(fs.readFileSync(mediaSourcesPath, 'utf8')) : {}
});
fs.writeFileSync(path.join(root, 'src/lib/server/scene.json'), JSON.stringify(scene, null, 2) + '\n');
console.log(`Release history: ${history.releases.length} tags from ${history.snapshots} snapshots in ${history.elapsed_ms} ms; ${makers.length} makers.`);
fs.mkdirSync(path.dirname(catalogMetaPath), { recursive: true });
fs.writeFileSync(catalogMetaPath, JSON.stringify({ stars: catalogStars }, null, 2) + '\n');

console.log(
	`Wrote ${mods.length} catalog entries to ${path.relative(root, outPath)} and ${path.relative(root, publicCatalogPath)}`
);
}