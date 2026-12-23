import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import * as yaml from 'js-yaml';
import { readEntries, SECTION_FILES } from './catalog.js';
import { createCatalogPullRequest, httpUrl, markdownText, readBody, repoId } from './check-star-list.js';
import { releaseDisplayLabel } from '../src/lib/release-label.js';
import {
	cachedVideos,
	decodeXmlText,
	newestFirst,
	normalizeVideos,
	normalizeYoutubeWatch,
	titleMatches,
	youtubeFeedUrl,
	youtubeVideoId,
	youtubeVideoWatchKey,
	youtubeWatchKey
} from './youtube.js';

const root = process.env.WATCH_ROOT
	? path.resolve(process.env.WATCH_ROOT)
	: path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATA_DIR = path.join(root, 'data');
const STATE_PATH = path.join(DATA_DIR, 'watch.json');
const LABEL = 'release-watch';
const LABEL_DESCRIPTION = 'Upstream release or page change detected for a catalog entry';
const SITE_ORIGIN = 'https://samplemods.com';
const SECTION_SINGULAR = {
	mods: 'mod', apps: 'app', games: 'game', tools: 'tool', guides: 'guide', dev: 'dev'
};
const USER_AGENT = 'samplemods-release-watch';
const FETCH_MS = 20_000;
const PAGE_TEXT_CAP = 8 * 1024;
/**
 * Start and end of each complete <tag ...>...</tag> element, in one pass. A lazy regex such as
 * /<item\b[\s\S]*?<\/item>/ rescans to the end of the body for every unclosed tag.
 * @param {string} text @param {string} tag @param {number} [limit]
 */
function elementSpans(text, tag, limit = Infinity) {
	const open = new RegExp(`<${tag}\\b`, 'gi');
	const close = new RegExp(`</${tag}>`, 'gi');
	const spans = [];
	let match;
	while (spans.length < limit && (match = open.exec(text))) {
		close.lastIndex = match.index;
		if (!close.exec(text)) break;
		spans.push([match.index, close.lastIndex]);
		open.lastIndex = close.lastIndex;
	}
	return spans;
}

/** @param {string} text @param {string} tag @param {number} [limit] */
function elements(text, tag, limit) {
	return elementSpans(text, tag, limit).map(([start, end]) => text.slice(start, end));
}

/** Replace every complete <tag>...</tag> element with a space. @param {string} text @param {string} tag */
function stripElements(text, tag) {
	let out = '';
	let last = 0;
	for (const [start, end] of elementSpans(text, tag)) {
		out += `${text.slice(last, start)} `;
		last = end;
	}
	return out + text.slice(last);
}

/**
 * `text.replace(re, replacement)` for a pattern that must end in `mark`, run only up to the last
 * `mark`: same result, but nothing after it can make every earlier start rescan to the end.
 */
function replaceBefore(text, mark, re, replacement) {
	const end = text.lastIndexOf(mark) + mark.length;
	if (end < mark.length) return text;
	return text.slice(0, end).replace(re, replacement) + text.slice(end);
}

/** @param {string} text @param {string} [replacement] */
function stripTags(text, replacement = ' ') {
	return replaceBefore(text, '>', /<[^>]+>/g, replacement);
}

/** @param {string} section @param {string} id */
export function entryPageUrl(section, id) {
	const singular = SECTION_SINGULAR[section] ?? section;
	return `${SITE_ORIGIN}/${singular}/${id}/`;
}

/** @param {string} body @param {string} [contentType=''] */
function isXmlFeed(body, contentType = '') {
	const type = String(contentType).toLowerCase();
	const trimmed = String(body ?? '');
	return /xml|rss|atom/.test(type)
		|| /^\s*<\?xml/i.test(trimmed)
		|| /^\s*<(?:rss|feed|rdf:RDF)\b/i.test(trimmed);
}

/**
 * Parse up to `limit` feed items from an RSS/Atom XML body.
 * Returns `null` when the body is not an XML feed.
 * @param {string} body
 * @param {string} [contentType='']
 * @param {number} [limit=10]
 * @param {boolean} [publicationOnly=false] Ignore dates that only record a modification.
 * @returns {Array<{ title: string, published_at: string | null, html_url: string | null }> | null}
 */
export function parseFeedItems(body, contentType = '', limit = 10, publicationOnly = false) {
	const trimmed = String(body ?? '');
	if (!isXmlFeed(trimmed, contentType)) return null;
	const items = elements(trimmed, 'item', limit);
	const blocks = items.length ? items : elements(trimmed, 'entry', limit);
	return blocks.map((item) => {
		const title = textOf(item, 'title') || '';
		const rawDate = textOf(item, 'pubDate') || (!publicationOnly && textOf(item, 'updated')) || textOf(item, 'published') || '';
		const parsed = rawDate ? new Date(rawDate) : null;
		const published_at = parsed && !Number.isNaN(parsed.getTime()) ? parsed.toISOString() : (rawDate || null);
		const link = linkOf(item);
		// Keep relative links (resolved later against the feed URL) but never another scheme.
		const html_url = link && httpUrl(link, 'https://feed.invalid/') ? link : null;
		return { title, published_at, html_url };
	}).filter((item) => item.title || item.html_url);
}

/**
 * Derive a human version tag from a file name or path:
 * strip path + extension, take from the first digit onward, '-' → ' ';
 * if no digit, use the stripped file name.
 * @param {string} title
 */
export function deriveVersionFromTitle(title) {
	const raw = String(title ?? '').trim().replace(/\/+$/, '');
	const base = raw.split('/').pop() || raw;
	const stem = base.replace(/\.(?:tar\.(?:gz|xz|bz2|zst)|[a-z0-9]{1,6})$/i, '') || base;
	const digitIdx = stem.search(/\d/);
	if (digitIdx === -1) return stem;
	return stem.slice(digitIdx).replace(/-+/g, ' ').replace(/\s+/g, ' ').trim();
}

/**
 * Release rows for an entry without a repo: its watch feed items, or else one row from the
 * hand-kept version/released. Alpha, beta and rc versions count as pre-releases.
 * @param {Record<string, any>} raw
 * @param {Array<Record<string, any>>} items
 */
export function manualReleases(raw, items) {
	const rows = items.map((item) => {
		const rawName = String(item.title ?? '').trim().replace(/^\/+/, '');
		const tag = deriveVersionFromTitle(item.title ?? '');
		// Feed links are untrusted: only http(s), resolved against the feed, ever reach an href.
		const html_url = httpUrl(item.html_url, raw.watch)?.href ?? httpUrl(raw.website)?.href ?? null;
		return { tag, name: rawName || tag, published_at: item.published_at ?? null, html_url };
	}).filter((row) => row.tag);
	if (!rows.length && raw.version) {
		const tag = String(raw.version);
		rows.push({ tag, name: tag, published_at: raw.released ?? null, html_url: httpUrl(raw.website)?.href ?? null });
	}
	return rows.map((row) => ({
		...row,
		label: releaseDisplayLabel(row.tag, row.name, raw.release_firmware),
		prerelease: /(?:^|[\s._-])(?:alpha|beta|rc)/i.test(row.tag),
		body_html: ''
	}));
}

/**
 * @param {string} body
 * @param {string} [contentType='']
 */
export function fingerprint(body, contentType = '') {
	const type = String(contentType).toLowerCase();
	const trimmed = String(body ?? '');
	if (isXmlFeed(trimmed, contentType)) {
		const item = elements(trimmed, 'item', 1)[0] ?? elements(trimmed, 'entry', 1)[0];
		if (!item) throw new Error('XML feed has no <item> or <entry>');
		const title = textOf(item, 'title') || '';
		const date = textOf(item, 'pubDate') || textOf(item, 'updated') || textOf(item, 'published') || '';
		return `${title} | ${date}`;
	}

	const looksJson = /json/.test(type) || /^\s*[\[{]/.test(trimmed);
	if (looksJson) {
		try {
			return JSON.stringify(JSON.parse(trimmed));
		} catch {
			if (/json/.test(type)) throw new Error('Invalid JSON body');
		}
	}

	const text = stripTags(stripElements(stripElements(trimmed, 'script'), 'style'))
		.replace(/\s+/g, ' ')
		.trim();
	return crypto.createHash('sha256').update(text).digest('hex');
}

/** @param {string} xml @param {string} tag */
function textOf(xml, tag) {
	// Only the first opening tag can have a closing tag after it, so one pass finds the match.
	const head = new RegExp(`<${tag}\\b[^>]*>`, 'i').exec(xml.slice(0, xml.lastIndexOf('>') + 1));
	if (!head) return '';
	const close = new RegExp(`</${tag}>`, 'gi');
	close.lastIndex = head.index + head[0].length;
	const end = close.exec(xml);
	if (!end) return '';
	const inner = xml.slice(head.index + head[0].length, end.index);
	return stripTags(replaceBefore(inner, ']]>', /<!\[CDATA\[([\s\S]*?)\]\]>/gi, '$1'), '').trim();
}

/** @param {string} xml */
function linkOf(xml) {
	const text = textOf(xml, 'link');
	if (text) return text;
	const href = xml.match(/<link\b[^<>]*\bhref\s*=\s*["']([^"'<>]+)["']/i);
	if (href) return href[1].trim();
	const guid = textOf(xml, 'guid');
	return /^https?:\/\//i.test(guid) ? guid : '';
}

/**
 * @param {{ previous?: { url?: string, fingerprint?: string } | null, url: string, fingerprint: string }} input
 * @returns {{ action: 'baseline' | 'rebaseline' | 'changed' | 'unchanged', oldFingerprint?: string }}
 */
export function decideWatchUpdate({ previous, url, fingerprint: next }) {
	if (!previous) return { action: 'baseline' };
	if (previous.url !== url) return { action: 'rebaseline' };
	if (previous.fingerprint !== next) {
		return { action: 'changed', oldFingerprint: previous.fingerprint };
	}
	return { action: 'unchanged' };
}

/** @param {Record<string, unknown>} state */
export function serializeState(state) {
	const sorted = Object.fromEntries(
		Object.keys(state).sort().map((key) => [key, state[key]])
	);
	return `${JSON.stringify(sorted, null, 2)}\n`;
}

/**
 * Videos from a YouTube channel's public Atom feed, via the shared feed parser.
 * Titles are entity-decoded and IDs come from the validated watch link, never from raw text.
 * Throws when the body is not this channel's feed, so callers keep their old cache.
 * @param {string} body
 * @param {string} contentType
 * @param {string} channel validated channel ID
 * @returns {Array<{ id: string, title: string, published_at: string | null }>}
 */
export function parseYoutubeFeed(body, contentType, channel) {
	// The feed header names the channel without its "UC" prefix; entries use the full ID.
	const header = String(body ?? '').split(/<entry\b/i)[0];
	if (![channel, channel.slice(2)].some((id) => header.includes(`<yt:channelId>${id}</yt:channelId>`))) {
		throw new Error(`response is not the feed for channel ${channel}`);
	}
	const items = parseFeedItems(body, contentType, Infinity, true);
	if (!items) throw new Error('response is not an Atom feed');
	const videos = [];
	for (const item of items) {
		const id = youtubeVideoId(item.html_url);
		const title = decodeXmlText(item.title);
		if (id && title) videos.push({ id, title, published_at: item.published_at });
	}
	if (items.length && !videos.length) throw new Error('feed entries have no valid video links');
	return videos;
}

/**
 * Cache = only videos whose title passes at least one project's rule, so unrelated uploads never
 * change data/watch.json (and never trigger a deploy). Rules stay separate: an `any` rule needs
 * one of its phrases, an `all` rule needs every one of its own phrases, and phrases are never
 * pooled across projects. Current feed items decide for themselves (a title that stops
 * matching is removed); earlier matches that aged out of the feed's short window are kept
 * while they still match. Sorted so an unchanged feed gives identical data.
 * @param {any} previous cached state for the channel
 * @param {Array<{ id: string, title: string, published_at: string | null }>} fetched
 * @param {Array<{ keywords: string[], match?: 'all' }>} rules one per project using the channel
 */
export function mergeYoutubeVideos(previous, fetched, rules) {
	const matches = (title) => rules.some((rule) => titleMatches(title, rule.keywords, rule.match));
	const before = new Map(cachedVideos(previous).map((video) => [video.id, video]));
	const inFeed = new Set(fetched.map((video) => video.id));
	const byId = new Map([...before].filter(([id, video]) => !inFeed.has(id) && matches(video.title)));
	for (const video of fetched) {
		if (!matches(video.title)) continue;
		byId.set(video.id, { ...video, published_at: video.published_at ?? before.get(video.id)?.published_at ?? null });
	}
	return [...byId.values()].sort(newestFirst);
}

// ---- Manual videos: publication dates -------------------------------------------------------
// `videos:` lists give titles and links only. The bot caches each video's public publication
// date under `youtube-video:<id>` = { url, published_at, checked_at } so the build can order
// them. Dates come from the channel cache first, else one public watch-page fetch (its
// datePublished microdata); nothing is inferred from titles or descriptions.

/** @param {unknown} value @returns {boolean} true for a string Date can parse */
function validDate(value) {
	return typeof value === 'string' && value.trim() !== '' && Number.isFinite(Date.parse(value));
}

/** @param {string} id validated 11-character video ID */
export const youtubeVideoPageUrl = (id) => `https://www.youtube.com/watch?v=${id}`;

/**
 * Every distinct valid manually listed video across entries, first listing wins.
 * Bad `videos` fields are skipped with a warning (the build reports them).
 * @param {ReturnType<typeof readEntries>} entries
 * @returns {Map<string, string>} video ID → canonical watch URL
 */
export function collectManualVideos(entries) {
	/** @type {Map<string, string>} */
	const ids = new Map();
	for (const entry of entries) {
		let videos;
		try {
			videos = normalizeVideos(entry.record?.videos, entry.id);
		} catch (error) {
			console.warn(`${error.message}; skipped`);
			continue;
		}
		for (const { id } of videos) if (!ids.has(id)) ids.set(id, youtubeVideoPageUrl(id));
	}
	return ids;
}

/**
 * Publication dates already known from cached channel feeds (`youtube:<channel>` entries).
 * @param {Record<string, any>} state
 * @returns {Map<string, string>} video ID → ISO date
 */
export function channelVideoDates(state) {
	/** @type {Map<string, string>} */
	const dates = new Map();
	for (const [key, cache] of Object.entries(state)) {
		if (!key.startsWith('youtube:')) continue;
		for (const video of cachedVideos(cache)) {
			if (validDate(video.published_at) && !dates.has(video.id)) {
				dates.set(video.id, new Date(video.published_at).toISOString());
			}
		}
	}
	return dates;
}

/** @param {string} tag one `<meta ...>` tag @returns {Record<string, string>} its attributes, any order, either quote */
function metaAttributes(tag) {
	/** @type {Record<string, string>} */
	const attributes = {};
	for (const [, name, double, single] of tag.matchAll(/([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) {
		attributes[name.toLowerCase()] ??= double ?? single;
	}
	return attributes;
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2})?)?$/;

/**
 * Publication date from a public watch page: the `<meta itemprop="datePublished">` tag only
 * (no player JSON, no upload date). Throws unless the page is this video (its `videoId`
 * microdata, canonical link or `og:url`) and the value is an ISO-shaped date, so callers keep
 * their old cache and the video stays undated until a later run.
 * @param {string} html
 * @param {string} id validated video ID
 * @returns {string} ISO date
 */
export function parseYoutubeVideoDate(html, id) {
	const body = String(html ?? '');
	let published = null;
	let isThisVideo = false;
	for (const [tag] of body.matchAll(/<meta\b[^>]*>/gi)) {
		const { itemprop, content, property } = metaAttributes(tag);
		if (itemprop === 'datePublished') published ??= content ?? '';
		else if (itemprop === 'videoId' && content === id) isThisVideo = true;
		else if (property === 'og:url' && youtubeVideoId(content) === id) isThisVideo = true;
	}
	for (const [tag] of body.matchAll(/<link\b[^>]*>/gi)) {
		const { rel, href } = metaAttributes(tag);
		if (rel === 'canonical' && youtubeVideoId(href) === id) isThisVideo = true;
	}
	if (!isThisVideo) throw new Error(`response is not the watch page for video ${id}`);
	const value = published?.trim() ?? '';
	if (!ISO_DATE.test(value) || !Number.isFinite(Date.parse(value))) {
		throw new Error(`no publication date on the watch page for video ${id}`);
	}
	return new Date(value).toISOString();
}

/**
 * Next cache entry for one manual video, or null to leave state alone. A dated cache is reused
 * as is (no HTTP, no timestamp churn); otherwise the channel cache supplies the date; otherwise
 * one public watch-page fetch does. A failed fetch throws, so the caller keeps the old cache.
 * @param {{ id: string, url: string, previous: any, channelDate: string | undefined, fetchImpl: typeof fetch, checkedAt: string }} args
 * @returns {Promise<{ url: string, published_at: string, checked_at: string } | null>}
 */
export async function resolveVideoDate({ id, url, previous, channelDate, fetchImpl, checkedAt }) {
	if (validDate(previous?.published_at) && previous.url === url) return null;
	if (channelDate) return { url, published_at: channelDate, checked_at: checkedAt };
	const response = await fetchImpl(url, {
		signal: AbortSignal.timeout(FETCH_MS),
		headers: { 'User-Agent': USER_AGENT, Accept: 'text/html,application/xhtml+xml', 'Accept-Language': 'en-US,en;q=0.9' }
	});
	if (!response.ok) throw new Error(`HTTP ${response.status}`);
	const published_at = parseYoutubeVideoDate(await response.text(), id);
	return { url, published_at, checked_at: checkedAt };
}

/** Distinct data/watch.json key so page watches never clash with release `watch:` state. */
export function pageWatchStateKey(entryId, url) {
	return `page:${entryId}:${url}`;
}

/** @param {string} url @param {string[]} [pages] */
export function pageWatchDisplay(url, pages = []) {
	try {
		const parsed = new URL(url);
		const label = parsed.host + parsed.hash;
		// Issues are matched by title. Keep existing labels unless two pages share one.
		if (!pages.some(other => other !== url && pageWatchDisplay(other) === label)) return label;
		const file = parsed.pathname.split('/').pop()?.slice(0, 64);
		return `${label}${file ? ` / ${file}` : ''} (${pageWatchFingerprint(url).slice(0, 10)})`;
	} catch {
		return String(url);
	}
}

/** @param {string} html @param {string} id */
export function extractElementById(html, id) {
	const escaped = String(id).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
	// [^<>] keeps each try inside one tag, so many unclosed tags cannot make the search quadratic.
	const openRe = new RegExp(`<([a-zA-Z][\\w:-]*)\\b[^<>]*\\bid\\s*=\\s*(["'])${escaped}\\2[^<>]*>`, 'i');
	const match = openRe.exec(html);
	if (!match) return null;
	const tag = match[1];
	const start = match.index;
	const afterOpen = match.index + match[0].length;
	if (/^(?:area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/i.test(tag)) {
		return match[0];
	}
	const re = new RegExp(`</?${tag.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b[^>]*>`, 'gi');
	re.lastIndex = afterOpen;
	const scan = html.slice(0, html.lastIndexOf('>') + 1);
	let depth = 1;
	let nest;
	while ((nest = re.exec(scan))) {
		if (nest[0].startsWith('</')) {
			depth -= 1;
			if (depth === 0) return html.slice(start, nest.index + nest[0].length);
		} else if (!/\/\s*>$/.test(nest[0])) {
			depth += 1;
		}
	}
	return html.slice(start);
}

/**
 * Visible text for page watches: tags stripped, block boundaries → lines, whitespace collapsed.
 * @param {string} html
 * @param {string} [watchUrl] URL whose hash selects an element id; omit/empty hash = whole page
 */
export function extractPageWatchText(html, watchUrl = '') {
	let fragment = '';
	try {
		fragment = new URL(watchUrl, 'https://example.invalid').hash.replace(/^#/, '');
	} catch {
		fragment = '';
	}
	let scope = String(html ?? '');
	if (fragment) {
		const el = extractElementById(scope, fragment);
		if (!el) throw new Error(`No element with id="${fragment}"`);
		scope = el;
	}
	const lined = stripTags(
		replaceBefore(stripElements(stripElements(scope, 'script'), 'style'), '>', /<(?:br|hr)\b[^>]*>/gi, '\n')
			.replace(/<\/(?:p|div|tr|li|h[1-6]|section|article|header|footer|table|thead|tbody|tfoot|ul|ol)\s*>/gi, '\n')
	);
	return lined
		.split(/\r?\n/)
		.map((line) => line.replace(/\s+/g, ' ').trim())
		.filter(Boolean)
		.join('\n');
}

/** @param {string} text @param {number} [cap=PAGE_TEXT_CAP] */
export function capPageWatchText(text, cap = PAGE_TEXT_CAP) {
	const value = String(text ?? '');
	if (value.length <= cap) return value;
	return value.slice(0, cap);
}

/** @param {string} text */
export function pageWatchFingerprint(text) {
	return crypto.createHash('sha256').update(String(text ?? '')).digest('hex');
}

/**
 * @param {string} previous
 * @param {string} next
 * @returns {{ added: string[], removed: string[] }}
 */
export function diffPageWatchLines(previous, next) {
	const oldLines = String(previous ?? '').split('\n').filter(Boolean);
	const newLines = String(next ?? '').split('\n').filter(Boolean);
	const oldSet = new Set(oldLines);
	const newSet = new Set(newLines);
	return {
		added: newLines.filter((line) => !oldSet.has(line)),
		removed: oldLines.filter((line) => !newSet.has(line))
	};
}

/** @param {{ record?: { compatible?: unknown, watch?: unknown } }} entry @param {string} url */
export function pageWatchFieldHint(entry, url) {
	if (/#works-with\b/i.test(url) || Array.isArray(entry.record?.compatible)) return '`compatible`';
	return '`version` / `released` / related fields';
}

async function request(endpoint, token, method = 'GET', body) {
	const response = await fetch(`https://api.github.com/${endpoint}`, {
		method,
		headers: {
			Accept: 'application/vnd.github+json',
			Authorization: `Bearer ${token}`,
			'Content-Type': 'application/json',
			'X-GitHub-Api-Version': '2022-11-28'
		},
		...(body ? { body: JSON.stringify(body) } : {})
	});
	const data = await response.json().catch(() => ({}));
	if (!response.ok) {
		const error = new Error(`GitHub ${endpoint}: HTTP ${response.status}: ${data.message ?? response.statusText}`);
		error.status = response.status;
		throw error;
	}
	return data;
}

async function optionalRequest(endpoint, token) {
	try { return await request(endpoint, token); }
	catch (error) { if (error.status === 404) return null; throw error; }
}

async function ensureLabel(token, repository) {
	const existing = await optionalRequest(`repos/${repository}/labels/${encodeURIComponent(LABEL)}`, token);
	if (!existing) {
		await request(`repos/${repository}/labels`, token, 'POST', {
			name: LABEL,
			color: 'fbca04',
			description: LABEL_DESCRIPTION
		});
		return;
	}
	if (existing.description !== LABEL_DESCRIPTION) {
		await request(`repos/${repository}/labels/${encodeURIComponent(LABEL)}`, token, 'PATCH', {
			new_name: LABEL,
			color: existing.color ?? 'fbca04',
			description: LABEL_DESCRIPTION
		});
	}
}

async function findOpenIssue(token, repository, title) {
	const q = `repo:${repository} is:issue is:open in:title "${title.replace(/"/g, '')}"`;
	const data = await request(`search/issues?q=${encodeURIComponent(q)}&per_page=5`, token);
	return (data.items ?? []).find((issue) => issue.title === title) ?? null;
}

function issueBody(entry, watchUrl, oldFingerprint, newFingerprint) {
	const page = entryPageUrl(entry.section, entry.id);
	return [
		`Upstream change detected for **${entry.record.name}**.`,
		'',
		`- Catalog page: ${page}`,
		`- Watch URL: ${watchUrl}`,
		`- Previous fingerprint: \`${oldFingerprint}\``,
		`- New fingerprint: \`${newFingerprint}\``,
		'',
		'Checklist:',
		'- [ ] update `version` / `released` / `about.md` / screenshots if needed'
	].join('\n');
}

function formatDiffBlock(label, lines) {
	if (!lines.length) return `_No ${label} lines._`;
	const shown = lines.slice(0, 40);
	const more = lines.length > shown.length ? `\n…and ${lines.length - shown.length} more` : '';
	// The fence must be longer than any backtick run in the page text, or a line can close it.
	const longest = Math.max(0, ...shown.map((line) => Math.max(0, ...(line.match(/`+/g) ?? []).map((run) => run.length))));
	const fence = '`'.repeat(Math.max(3, longest + 1));
	return [fence, ...shown, fence].join('\n') + more;
}

// Opt-in literal marker, scoped to the existing watch. Never rank all numbers on a page:
// a firmware requirement or a historical heading can be higher than the download.
function releaseSignal(record, text) {
	const marker = record.watch_release_after;
	const start = text.indexOf(marker);
	const after = start + marker.length;
	const match = start < 0 || text.indexOf(marker, after) !== -1 ? null :
		/^\s*(?:·\s*fix\s+([1-9]\d{0,7})\s+(?=v))?v\.?\s*(\d{1,8}(?:\.\d{1,8}){2,3})(?=$|[\s:;,]|\.(?:\s|$))/i.exec(text.slice(after));
	// Only follow list separators, not firmware labels or later prose.
	const adjacent = /^[\s,:;/|&+·–—-]*(?:(?:and|or)\s+)?(?:fix\s+\d+\b|(?:v\.?\s*)?\d+(?:\.\d+){2,})/i;
	if (!match || adjacent.test(text.slice(after + match[0].length))) {
		return { matches: false, text: 'Cannot identify a unique download version. Check the page and release marker.' };
	}
	// Compare the base first: a new release may restart or drop the numbered fix.
	const [, fix, base] = match;
	const currentBase = record.version.split(' ')[0];
	const currentFix = / Fix (\d+)$/i.exec(record.version)?.[1];
	const version = fix ? `${base} Fix ${fix}` : base;
	const current = currentFix ? `${currentBase} Fix ${currentFix}` : currentBase;
	const order = base.localeCompare(currentBase, 'en', { numeric: true }) || Number(fix ?? 0) - Number(currentFix ?? 0);
	const status = version === current ? 'matches catalog' : order < 0 ? 'older; do not downgrade' : 'verify change';
	return {
		matches: version === current,
		fingerprint: pageWatchFingerprint(`${current}:${version}`),
		text: `Catalog ${record.version} → website ${version} (${status})\nMarker: ${marker}`
	};
}

export function pageWatchIssueBody(entry, watchUrl, previousText, nextText) {
	const page = entryPageUrl(entry.section, entry.id);
	const { added, removed } = diffPageWatchLines(previousText, nextText);
	const field = pageWatchFieldHint(entry, watchUrl);
	return [
		`Page section change detected for **${entry.record.name}**.`,
		'',
		`- Catalog page: ${page}`,
		`- Watched URL: ${watchUrl}`,
		`- Likely catalog field: ${field}`,
		'',
		'### Added lines',
		formatDiffBlock('added', added),
		'',
		'### Removed lines',
		formatDiffBlock('removed', removed),
		'',
		'Checklist:',
		`- [ ] review and update ${field} (and any related notes) if needed`
	].join('\n');
}

async function openChangeIssue(token, repository, entry, watchUrl, oldFingerprint, newFingerprint) {
	const title = `Release watch: ${entry.record.name} changed upstream`;
	await ensureLabel(token, repository);
	if (await findOpenIssue(token, repository, title)) {
		console.log(`Issue already open: ${title}`);
		return;
	}
	await request(`repos/${repository}/issues`, token, 'POST', {
		title,
		body: issueBody(entry, watchUrl, oldFingerprint, newFingerprint),
		labels: [LABEL]
	});
	console.log(`Opened issue: ${title}`);
}

export function watchVersionPattern(source) {
	const pattern = new RegExp(source);
	// The empty alternative exposes the capture slots without requiring a sample match.
	if (new RegExp(`(?:${pattern.source})|`).exec('').length !== 2) {
		throw new Error('watch_version must have exactly one capture group');
	}
	return pattern;
}

function versionUpdate(entry, item) {
	if (!item?.html_url || !item.published_at) return null;
	const pattern = watchVersionPattern(entry.record.watch_version);
	const version = [item.title, item.html_url].map((text) => pattern.exec(text)?.[1]?.replace(/-+/g, ' ').trim()).find(Boolean);
	if (!version || version === entry.record.version || /[\r\n]/.test(version)) return null;
	const slug = repoId(version);
	const date = Date.parse(item.published_at);
	if (!slug || !Number.isFinite(date)) return null;
	let url;
	try { url = new URL(item.html_url, entry.record.watch); }
	catch { return null; }
	if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) return null;
	return {
		version,
		released: new Date(date).toISOString().slice(0, 10),
		branch: `auto/watch-${entry.id}-${slug}`,
		title: `Update ${entry.record.name} to ${version}`,
		item,
		url
	};
}

function editReleaseFields(text, { version, released, url }) {
	const fields = { version, released };
	const line = /^(version|released):([ \t]+)(?:"(?:[^"\\\r\n]|\\[^\r\n])*"|'(?:[^'\r\n]|'')*'|[^\r\n]*?)([ \t]+#[^\r\n]*|[ \t]*)(?=\r?$)/gm;
	const edited = new Set();
	let next = text.replace(line, (_whole, key, spacing, suffix) => {
		edited.add(key);
		if (key === 'released' && url.hostname === 'sourceforge.net') {
			const file = url.pathname.match(/\/([^/]+\.zip)(?=\/|$)/i)?.[1];
			if (file) suffix = suffix.replace(/(# SourceForge file date for )\S+\.zip\b/i, (_comment, prefix) => `${prefix}${file}`);
		}
		return `${key}:${spacing}${JSON.stringify(fields[key])}${suffix}`;
	});
	const eol = text.includes('\r\n') ? '\r\n' : '\n';
	for (const [key, value] of Object.entries(fields)) {
		if (!edited.has(key)) next += `${next.endsWith('\n') ? '' : eol}${key}: ${JSON.stringify(value)}${eol}`;
	}
	try {
		if (isDeepStrictEqual(yaml.load(next), { ...yaml.load(text), ...fields })) return next;
	} catch {
		// Use the issue path if the YAML needs a manual edit.
	}
	return null;
}

async function syncVersionPullRequest(token, repository, entry, update, gh) {
	if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.id) || !Object.hasOwn(SECTION_FILES, entry.section)) return false;
	const { branch, title, released, item, url } = update;
	const base = `repos/${repository}`;
	const file = `${base}/contents/data/${entry.section}/${entry.id}/${SECTION_FILES[entry.section]}`;
	const head = encodeURIComponent(`${repository.split('/')[0]}:${branch}`);
	const [existing] = await request(`${base}/pulls?state=open&base=main&head=${head}`, token);
	const ref = await optionalRequest(`${base}/git/ref/heads/${branch}`, token);
	const mainSha = ref ? null : (await request(`${base}/git/ref/heads/main`, token)).object.sha;
	const previous = await optionalRequest(`${file}?ref=${encodeURIComponent(ref ? branch : mainSha)}`, token);
	if (!previous) return false;
	const text = Buffer.from(previous.content, 'base64').toString('utf8');
	const next = editReleaseFields(text, update);
	if (next === null || (!ref && next === text)) return false;
	if (!ref) {
		await request(`${base}/git/refs`, token, 'POST', { ref: `refs/heads/${branch}`, sha: mainSha });
	}
	if (next !== text) {
		await request(file, token, 'PUT', {
			branch, message: title, sha: previous.sha, content: Buffer.from(next).toString('base64')
		});
	}
	const body = [
		`Updates the catalog version and release date from [${markdownText(item.title || 'Feed item')}](<${url.href}>), published on ${released}.`,
		'',
		'Catalog PR checks run when a maintainer pushes or re-runs them.'
	].join('\n');
	if (existing) {
		if (existing.title !== title || existing.body !== body) {
			await request(`${base}/pulls/${existing.number}`, token, 'PATCH', { title, body });
		}
	} else {
		createCatalogPullRequest(token, repository, { branch, title, body }, gh);
	}
	console.log(`Synced pull request: ${title}`);
	return true;
}

export function pageWatchChangedIssueTitle(entry, watchUrl) {
	return `Page watch: ${entry.record.name} — ${pageWatchDisplay(watchUrl, entry.record.watch_pages)} changed`;
}

export function pageWatchMissingIssueTitle(entry, watchUrl) {
	return `Page watch: ${entry.record.name} — ${pageWatchDisplay(watchUrl, entry.record.watch_pages)} not found`;
}

export function pageWatchMissingIssueBody(entry, watchUrl) {
	const page = entryPageUrl(entry.section, entry.id);
	return [
		`The watched page loaded, but the section id was not found for **${entry.record.name}**.`,
		'',
		`- Catalog page: ${page}`,
		`- Watched URL: ${watchUrl}`,
		`- Likely catalog field: ${pageWatchFieldHint(entry, watchUrl)}`,
		'',
		'The site may have renamed or removed that section. Previous page-watch state was kept.',
		'',
		'Checklist:',
		'- [ ] confirm the fragment still exists (or update `watch_pages`)'
	].join('\n');
}

function isMissingFragmentError(error) {
	return /No element with id=/.test(String(error?.message ?? error ?? ''));
}

async function openOrUpdatePageWatchIssue(token, repository, entry, watchUrl, previousText, nextText) {
	const title = pageWatchChangedIssueTitle(entry, watchUrl);
	const body = pageWatchIssueBody(entry, watchUrl, previousText, nextText);
	await ensureLabel(token, repository);
	const existing = await findOpenIssue(token, repository, title);
	if (existing) {
		// Keep the original issue body (first change); append later diffs as comments.
		await request(`repos/${repository}/issues/${existing.number}/comments`, token, 'POST', { body });
		console.log(`Commented on issue: ${title}`);
		return;
	}
	await request(`repos/${repository}/issues`, token, 'POST', {
		title,
		body,
		labels: [LABEL]
	});
	console.log(`Opened issue: ${title}`);
}

async function openOrUpdatePageWatchMissingIssue(token, repository, entry, watchUrl) {
	const title = pageWatchMissingIssueTitle(entry, watchUrl);
	const body = pageWatchMissingIssueBody(entry, watchUrl);
	await ensureLabel(token, repository);
	const existing = await findOpenIssue(token, repository, title);
	if (existing) {
		console.log(`Issue already open: ${title}`);
		return;
	}
	await request(`repos/${repository}/issues`, token, 'POST', {
		title,
		body,
		labels: [LABEL]
	});
	console.log(`Opened issue: ${title}`);
}

/**
 * @param {{ dryRun?: boolean, entries?: ReturnType<typeof readEntries>, statePath?: string, fetchImpl?: typeof fetch, now?: () => string, token?: string | null, repository?: string | null }} [options]
 */
export async function runWatch(options = {}) {
	const dryRun = options.dryRun === true || process.argv.includes('--dry-run');
	const statePath = options.statePath ?? STATE_PATH;
	const fetchImpl = options.fetchImpl ?? fetch;
	const now = options.now ?? (() => new Date().toISOString());
	const token = options.token ?? process.env.GITHUB_TOKEN ?? null;
	const repository = options.repository ?? process.env.GITHUB_REPOSITORY ?? null;
	const canOpenIssues = Boolean(token && repository) && !dryRun;

	const allEntries = options.entries ?? readEntries(DATA_DIR);
	const releaseEntries = allEntries.filter((entry) => entry.record?.watch);
	const pageEntries = allEntries.filter(
		(entry) => Array.isArray(entry.record?.watch_pages) && entry.record.watch_pages.length
	);
	/** @type {Record<string, any>} */
	let state = {};
	if (fs.existsSync(statePath)) {
		try { state = JSON.parse(fs.readFileSync(statePath, 'utf8')) ?? {}; }
		catch { state = {}; }
	}

	const nextState = { ...state };
	const results = [];

	for (const entry of releaseEntries) {
		const url = String(entry.record.watch);
		const previous = state[entry.id] ?? null;
		try {
			const response = await fetchImpl(url, {
				signal: AbortSignal.timeout(FETCH_MS),
				headers: { 'User-Agent': USER_AGENT, Accept: '*/*' }
			});
			if (!response.ok) throw new Error(`HTTP ${response.status}`);
			const body = await readBody(response);
			const contentType = response.headers.get('content-type') ?? '';
			const fp = fingerprint(body, contentType);
			const items = parseFeedItems(body, contentType);
			const decision = decideWatchUpdate({ previous, url, fingerprint: fp });
			results.push({ id: entry.id, name: entry.record.name, url, decision, fingerprint: fp, kind: 'release' });

			if (decision.action === 'unchanged') {
				if (items && !Array.isArray(previous?.items)) {
					nextState[entry.id] = { ...previous, items };
				}
				// Leave state untouched so an unchanged run produces no commit or redeploy.
				console.log(`${entry.id}: unchanged`);
				continue;
			}
			if (decision.action === 'changed') {
				console.log(`${entry.id}: CHANGED`);
				const update = entry.record.watch_version
					? versionUpdate(entry, parseFeedItems(body, contentType, 1, true)?.[0])
					: null;
				if (canOpenIssues) {
					// Throws on failure, so the old fingerprint is kept and the next run retries.
					if (!update || !await syncVersionPullRequest(token, repository, entry, update, options.gh)) {
						await openChangeIssue(token, repository, entry, url, decision.oldFingerprint, fp);
					}
				} else if (update) {
					console.log(`Would sync pull request: ${update.title}`);
				} else {
					console.log(`Would open issue: Release watch: ${entry.record.name} changed upstream`);
				}
			} else {
				console.log(`${entry.id}: ${decision.action === 'baseline' ? 'baseline recorded' : 'watch URL changed; re-baselined'}`);
			}
			nextState[entry.id] = { url, fingerprint: fp, checked_at: now(), ...(items ? { items } : {}) };
		} catch (error) {
			console.warn(`${entry.id}: watch failed (${error.message}); keeping previous state`);
			results.push({ id: entry.id, name: entry.record.name, url, error: error.message, kind: 'release' });
		}
	}

	for (const entry of pageEntries) {
		for (const rawUrl of entry.record.watch_pages) {
			const url = String(rawUrl);
			const stateKey = pageWatchStateKey(entry.id, url);
			const previous = state[stateKey] ?? null;
			const fetchUrl = url.replace(/#.*$/, '') || url;
			try {
				const response = await fetchImpl(fetchUrl, {
					signal: AbortSignal.timeout(FETCH_MS),
					headers: { 'User-Agent': USER_AGENT, Accept: 'text/html,*/*' }
				});
				if (!response.ok) throw new Error(`HTTP ${response.status}`);
				const body = await readBody(response);
				let text;
				try {
					text = extractPageWatchText(body, url);
				} catch (error) {
					if (!isMissingFragmentError(error)) throw error;
					console.warn(`${stateKey}: ${error.message}; keeping previous state`);
					const missingTitle = pageWatchMissingIssueTitle(entry, url);
					if (canOpenIssues) {
						await openOrUpdatePageWatchMissingIssue(token, repository, entry, url);
					} else {
						console.log(`Would open issue: ${missingTitle}`);
					}
					results.push({
						id: entry.id,
						name: entry.record.name,
						url,
						error: error.message,
						kind: 'page',
						stateKey,
						missingFragment: true
					});
					continue;
				}
				const release = entry.record.watch_release_after && releaseSignal(entry.record, text);
				if (release) text = release.text;
				const capped = capPageWatchText(text);
				const fp = release?.fingerprint ?? pageWatchFingerprint(text);
				const decision = decideWatchUpdate({ previous, url, fingerprint: fp });
				// Compare against the catalog even on first fetch or migration from a full-page hash.
				if (release && decision.action !== 'unchanged') {
					decision.action = release.matches ? 'baseline' : 'changed';
				}
				results.push({
					id: entry.id,
					name: entry.record.name,
					url,
					decision,
					fingerprint: fp,
					kind: 'page',
					stateKey
				});

				if (decision.action === 'unchanged') {
					console.log(`${stateKey}: unchanged`);
					continue;
				}
				if (decision.action === 'changed') {
					console.log(`${stateKey}: CHANGED`);
					const issueTitle = pageWatchChangedIssueTitle(entry, url);
					if (canOpenIssues) {
						await openOrUpdatePageWatchIssue(
							token,
							repository,
							entry,
							url,
							previous?.text ?? '',
							capped
						);
					} else {
						console.log(`Would open issue: ${issueTitle}`);
						console.log(pageWatchIssueBody(entry, url, previous?.text ?? '', capped));
						if (release && !dryRun) continue; // Retry when issue credentials return.
					}
				} else {
					console.log(`${stateKey}: ${decision.action === 'baseline' ? 'baseline recorded' : 'watch URL changed; re-baselined'}`);
				}
				nextState[stateKey] = {
					url,
					fingerprint: fp,
					text: capped,
					checked_at: now()
				};
			} catch (error) {
				console.warn(`${stateKey}: page watch failed (${error.message}); keeping previous state`);
				results.push({
					id: entry.id,
					name: entry.record.name,
					url,
					error: error.message,
					kind: 'page',
					stateKey
				});
			}
		}
	}

	// YouTube channels named by `youtube_watch`: at most one public feed fetch per unique valid
	// channel, cached under `youtube:<channelId>`. No alerts; a failed or malformed response
	// keeps the old cache, and an unchanged feed leaves state (and checked_at) untouched.
	/** @type {Map<string, Array<{ keywords: string[], match?: 'all' }>>} channel → one rule per project */
	const channels = new Map();
	for (const entry of allEntries) {
		if (entry.record?.youtube_watch === undefined) continue;
		try {
			const rule = normalizeYoutubeWatch(entry.record.youtube_watch, entry.id);
			channels.set(rule.channel, [...(channels.get(rule.channel) ?? []), { keywords: rule.keywords, match: rule.match }]);
		} catch (error) {
			console.warn(`${error.message}; skipped`);
		}
	}
	for (const [channel, rules] of channels) {
		const key = youtubeWatchKey(channel);
		const url = youtubeFeedUrl(channel);
		const previous = state[key] ?? null;
		try {
			const response = await fetchImpl(url, {
				signal: AbortSignal.timeout(FETCH_MS),
				headers: { 'User-Agent': USER_AGENT, Accept: 'application/atom+xml,application/xml,text/xml,*/*' }
			});
			if (!response.ok) throw new Error(`HTTP ${response.status}`);
			const body = await readBody(response);
			const fetched = parseYoutubeFeed(body, response.headers.get('content-type') ?? '', channel);
			const videos = mergeYoutubeVideos(previous, fetched, rules);
			// A new channel with no matching video writes nothing, so it cannot cause a deploy.
			const unchanged = previous
				? previous.url === url && isDeepStrictEqual(previous.videos, videos)
				: videos.length === 0;
			results.push({ id: key, url, kind: 'youtube', videos: videos.length, changed: !unchanged });
			if (unchanged) {
				console.log(`${key}: unchanged`);
				continue;
			}
			nextState[key] = { url, videos, checked_at: now() };
			console.log(`${key}: ${videos.length} videos cached`);
		} catch (error) {
			console.warn(`${key}: youtube feed failed (${error.message}); keeping previous cache`);
			results.push({ id: key, url, error: error.message, kind: 'youtube' });
		}
	}

	// Manual `videos:` publication dates: one cache entry per distinct video, shared across entries.
	// Channel dates (just refreshed above) are used before any page fetch; a dated cache is never
	// refetched; a failure keeps the previous cache and never blocks the other videos.
	const channelDates = channelVideoDates(nextState);
	for (const [id, url] of collectManualVideos(allEntries)) {
		const key = youtubeVideoWatchKey(id);
		const previous = state[key] ?? null;
		try {
			const next = await resolveVideoDate({
				id, url, previous, channelDate: channelDates.get(id), fetchImpl, checkedAt: now()
			});
			results.push({ id: key, url, kind: 'youtube-video', changed: next !== null });
			if (!next) {
				console.log(`${key}: unchanged`);
				continue;
			}
			nextState[key] = next;
			console.log(`${key}: published ${next.published_at}`);
		} catch (error) {
			console.warn(`${key}: video date failed (${error.message}); keeping previous cache`);
			results.push({ id: key, url, error: error.message, kind: 'youtube-video' });
		}
	}

	if (!dryRun) {
		fs.writeFileSync(statePath, serializeState(nextState));
	} else {
		console.log('Dry run: state not written, no issues or pull requests opened.');
	}

	return { results, state: nextState, dryRun };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
	runWatch().catch((error) => {
		console.warn(`watch.js: ${error.message}`);
		process.exitCode = 0;
	});
}
