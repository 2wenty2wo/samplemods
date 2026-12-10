import { execFileSync } from 'node:child_process';
import { SECTION_LABELS, entryPath } from '../src/lib/categories.js';
import { selectNewestCatalogEntries } from '../src/lib/latest-releases-strip.js';
import { canonicalRepo } from './release-history.js';

const DAY = 86_400_000;
const catalogDate = new Intl.DateTimeFormat('en-CA', { timeZone: 'Australia/Sydney' });
const isoDate = (value) => value && Number.isFinite(Date.parse(value)) ? new Date(value).toISOString() : null;
const dayAfter = (day, offset = 1) => new Date(Date.parse(day) + offset * DAY).toISOString().slice(0, 10);
const monday = (day) => dayAfter(day, -((new Date(day).getUTCDay() + 6) % 7));
const entrySummary = (entry) => ({
	id: entry.id, name: entry.name, section: entry.section, path: entryPath(entry),
	screenshot: entry.screenshots?.[0] ? `/${entry.screenshots[0]}` : null,
	status: entry.status ?? null
});

/** First-parent file changes count removals and section moves, including the old flat YAML layout. */
export function parseCatalogGrowth(log, through, expectedCount) {
	const paths = new Set();
	const daily = new Map();
	const entryFile = /^data\/(?:mods|apps|plugins|knob-fx|games|tools|guides|dev)\/[^/]+(?:\/(?:mod|app|plugin|knob-fx|game|tool|guide|dev))?\.yaml$/;
	let date = null;
	for (const line of log.split(/\r?\n/)) {
		if (line.startsWith('COMMIT:')) {
			if (date) daily.set(date, paths.size);
			const timestamp = isoDate(line.slice(7));
			date = timestamp ? catalogDate.format(new Date(timestamp)) : null;
			continue;
		}
		if (!date) continue;
		const [status, from, to] = line.split('\t');
		if (status === 'D' || status.startsWith('R')) paths.delete(from);
		if (status === 'A' && entryFile.test(from)) paths.add(from);
		if (status.startsWith('R') && entryFile.test(to)) paths.add(to);
	}
	if (date) daily.set(date, paths.size);
	const first = [...daily.keys()].sort()[0];
	if (!first || first > through || paths.size !== expectedCount) return null;
	const rows = [];
	let count = 0;
	for (let day = first; day <= through; day = dayAfter(day)) {
		const next = daily.get(day) ?? count;
		rows.push({ date: day, cumulative_entries: next, net_change: next - count });
		count = next;
	}
	return rows;
}

export function collectCatalogGrowth(root, through, expectedCount, { warn = console.warn } = {}) {
	try {
		const log = execFileSync('git', ['log', '--first-parent', '--reverse', '--diff-merges=first-parent',
			'--format=COMMIT:%cI', '--name-status', '--diff-filter=ADR', '-M', '--', 'data'],
		{ cwd: root, encoding: 'utf8', timeout: 10_000, maxBuffer: 8 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] });
		const growth = parseCatalogGrowth(log, through, expectedCount);
		if (!growth) throw new Error('history does not match the current catalog');
		return growth;
	} catch (error) {
		warn(`Catalog growth unavailable (${error.message}); leaving history unknown.`);
		return null;
	}
}

export function buildSceneStats(entries, makers, history, { asOf, growth = null, details = {}, watch = {}, mediaSources = {} }) {
	const releaseThrough = asOf.slice(0, 10);
	const countBy = (key) => Object.fromEntries([...new Set(entries.map((entry) => entry[key] ?? 'unspecified'))]
		.sort().map((value) => [value, entries.filter((entry) => (entry[key] ?? 'unspecified') === value).length]));
	const knownIds = new Set(entries.map((entry) => entry.id));
	const incoming = new Map(entries.map((entry) => [entry.id, { hosts: 0, requires: 0, based_on: 0, compatibility: 0 }]));
	for (const entry of entries) {
		for (const field of ['hosts', 'requires', 'based_on', 'compatible']) {
			for (const target of new Set(entry[field] ?? [])) {
				if (target !== entry.id && knownIds.has(target)) incoming.get(target)[field === 'compatible' ? 'compatibility' : field]++;
			}
		}
	}
	const hubs = entries.map((entry) => {
		const counts = incoming.get(entry.id);
		return { ...entrySummary(entry), incoming_links: Object.values(counts).reduce((a, b) => a + b, 0), incoming_by_relationship: counts };
	}).filter((entry) => entry.incoming_links).sort((a, b) => b.incoming_links - a.incoming_links || a.name.localeCompare(b.name));
	const releases = [...new Map(history.releases.map((release) => [`${canonicalRepo(release.repo)}:${release.tag}`, release])).values()];
	const dated = releases.map((release) => isoDate(release.published_at)).filter(Boolean);
	const buckets = new Map();
	for (const date of dated) {
		const week = monday(date.slice(0, 10));
		buckets.set(week, (buckets.get(week) ?? 0) + 1);
	}
	const weekly = [];
	const firstWeek = [...buckets.keys()].sort()[0];
	for (let week = firstWeek; week && week <= releaseThrough; week = dayAfter(week, 7)) {
		const end = dayAfter(week, 6);
		weekly.push({ week_start: week, week_end: end, release_count: buckets.get(week) ?? 0, partial: end >= releaseThrough });
	}
	const nonGithub = entries.filter((entry) => !entry.repo).map((entry) => {
		const cached = details[entry.id]?.release_history ?? details[entry.id]?.releases ?? [];
		const feeds = [entry.watch, ...(entry.watch_pages ?? [])].filter(Boolean).map((url) => {
			const state = watch[entry.id]?.url === url ? watch[entry.id] : watch[`page:${entry.id}:${url}`];
			return { url, kind: url === entry.watch ? (Array.isArray(state?.items) ? 'feed' : 'watch') : 'page',
				checked_at: isoDate(state?.checked_at), cached_items: Array.isArray(state?.items) ? state.items.length : null };
		});
		return { ...entrySummary(entry), released: isoDate(entry.released)?.slice(0, 10) ?? null,
			version: entry.version ?? null, feeds, release_count: cached.length || null,
			dated_release_count: cached.length ? cached.filter((release) => isoDate(release.published_at)).length : null,
			latest_release_at: cached.map((release) => isoDate(release.published_at)).filter(Boolean).sort().at(-1) ?? null };
	});
	const firmware = { '1.3': 0, '1.4': 0, '1.3+1.4': 0, unspecified: 0 };
	for (const entry of entries) {
		const lines = entry.firmware_lines ?? [];
		firmware[lines.includes('1.3') && lines.includes('1.4') ? '1.3+1.4' : lines.includes('1.3') ? '1.3' : lines.includes('1.4') ? '1.4' : 'unspecified']++;
	}
	let emulatorFiles = 0;
	let emulatorEntries = 0;
	for (const entry of entries) {
		const files = new Set([...(entry.screenshots ?? []), ...(entry.logo ? [entry.logo] : [])]);
		const captures = new Set((mediaSources[entry.id] ?? []).filter((credit) =>
			/Virtual MPC Sample/i.test(credit.note ?? '') && files.has(`media/${entry.id}/${credit.file}`)).map((credit) => credit.file));
		emulatorFiles += captures.size;
		if (captures.size) emulatorEntries++;
	}
	const activeMakers = makers.map((maker) => ({
		id: maker.id, name: maker.name, avatar: maker.avatar, entry_count: maker.entry_count,
		release_count: maker.release_count, github_release_count: new Set(maker.releases.filter((release) => release.repo).map((release) => release.key)).size,
		latest_release_at: maker.latest_release_at
	})).sort((a, b) => b.github_release_count - a.github_release_count || a.name.localeCompare(b.name));
	return {
		as_of: catalogDate.format(new Date(asOf)), generated_at: isoDate(asOf),
		history: { complete: history.complete, snapshots: history.snapshots, catalog_growth_complete: growth !== null,
			observation_start: growth?.[0]?.date ?? null, catalog_timezone: 'Australia/Sydney', release_timezone: 'UTC' },
		totals: { entries: entries.length, makers: makers.length, repositories: new Set(entries.filter((entry) => entry.repo).map((entry) => canonicalRepo(entry.repo))).size,
			entry_relationships: hubs.reduce((sum, entry) => sum + entry.incoming_links, 0), releases: releases.length,
			undated_releases: releases.length - dated.length, source: countBy('source'), price: countBy('price') },
		catalog_growth: growth,
		releases_per_week: weekly,
		releases_per_week_since_tracking: growth ? weekly.filter((week) => week.week_end >= growth[0].date) : null,
		section_totals: Object.entries(SECTION_LABELS).map(([section, label]) => ({ section, label, entries: entries.filter((entry) => entry.section === section).length }))
			.sort((a, b) => b.entries - a.entries || a.section.localeCompare(b.section)),
		status_totals: countBy('status'),
		firmware_split: { exclusive: Object.entries(firmware).map(([key, entries]) => ({ key, entries })),
			line_totals: ['1.3', '1.4'].map((firmwareLine) => ({ firmware: firmwareLine, entries: firmware[firmwareLine] + firmware['1.3+1.4'] })) },
		top_hubs_by_incoming_links: hubs.slice(0, 6),
		most_active_makers_by_releases: activeMakers.slice(0, 6),
		newest_entries: selectNewestCatalogEntries(entries, 6).map((entry) => ({ ...entrySummary(entry), author: entry.author, added: entry.added })),
		media: { entries_with_screenshots: entries.filter((entry) => entry.screenshots?.length).length,
			screenshot_files: entries.reduce((sum, entry) => sum + (entry.screenshots?.length ?? 0), 0),
			emulator_capture_files: emulatorFiles, entries_with_emulator_captures: emulatorEntries },
		non_github: { entries: nonGithub.length, with_manual_released_date: nonGithub.filter((entry) => entry.released).length,
			with_watch: nonGithub.filter((entry) => entry.feeds.length).length,
			with_cached_feed: nonGithub.filter((entry) => entry.feeds.some((feed) => feed.kind === 'feed')).length,
			known_releases: nonGithub.reduce((sum, entry) => sum + (entry.release_count ?? 0), 0),
			undated_releases: nonGithub.reduce((sum, entry) => sum + (entry.release_count ?? 0) - (entry.dated_release_count ?? 0), 0),
			records: nonGithub },
		caveats: [
			'Release totals and weekly charts count deduplicated canonical GitHub repository/tag pairs from cached snapshots, not every release ever published.',
			'Non-GitHub release counts and dates are listed separately. An unknown release count is null, not zero. Manual released dates are catalog declarations.',
			'Weekly buckets start Monday in UTC; the current week is partial. Older releases recovered from snapshots predate catalog observation and are not a complete archive.',
			'Catalog growth counts first-parent committed YAML files at each day’s end, including removals. It is null when history is unavailable or does not match the current catalog.',
			'Firmware counts include maker and launcher reports, not test pass rates. Missing status is unspecified, not stable.',
			'Hub links count each source/target/relationship once; generated inverse links are not counted again.'
		]
	};
}
