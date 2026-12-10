// Parses optional per-entry YouTube selections (`videos:` in mod.yaml and friends).
// Only https links on youtube.com, youtube-nocookie.com or youtu.be are accepted, and
// the video ID must be exactly 11 URL-safe characters, so the ID is safe to put in an
// embed or thumbnail URL.

const VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;
const YOUTUBE_HOSTS = new Set(['youtube.com', 'youtube-nocookie.com']);

/** @param {unknown} value @returns {string | null} 11-character video ID, or null when invalid */
export function youtubeVideoId(value) {
	if (typeof value !== 'string') return null;
	const text = value.trim();
	if (VIDEO_ID.test(text)) return text;
	let url;
	try {
		url = new URL(text);
	} catch {
		return null;
	}
	if (url.protocol !== 'https:' || url.username || url.password) return null;
	const host = url.hostname.toLowerCase().replace(/^(www|m)\./, '');
	let id = null;
	if (host === 'youtu.be') {
		id = url.pathname.match(/^\/([^/]+)\/?$/)?.[1] ?? null;
	} else if (YOUTUBE_HOSTS.has(host)) {
		if (url.pathname === '/watch') {
			id = url.searchParams.get('v');
		} else {
			id = url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)\/?$/)?.[1] ?? null;
		}
	}
	return id && VIDEO_ID.test(id) ? id : null;
}

/**
 * Normalises the `videos` list of one entry record.
 * Returns [] when the field is absent. Throws with the entry label on the first bad item.
 * @param {unknown} videos
 * @param {string} label entry id or file, for error messages
 * @returns {Array<{ id: string, title: string }>}
 */
export function normalizeVideos(videos, label) {
	if (videos === undefined || videos === null) return [];
	if (!Array.isArray(videos)) throw new Error(`${label}: videos must be a list`);
	/** @type {Map<string, number>} video ID → index of its first listing */
	const seen = new Map();
	return videos.map((video, index) => {
		const where = `${label}: videos[${index}]`;
		if (!video || typeof video !== 'object' || Array.isArray(video)) {
			throw new Error(`${where} must have title and url`);
		}
		const title = typeof video.title === 'string' ? video.title.trim() : '';
		if (!title) throw new Error(`${where} needs a title`);
		const id = youtubeVideoId(video.url);
		if (!id) {
			throw new Error(
				`${where} url must be a YouTube watch, youtu.be, shorts or embed link with an 11-character video ID`
			);
		}
		if (seen.has(id)) {
			throw new Error(`${where} lists the same video as videos[${seen.get(id)}] (${id})`);
		}
		seen.set(id, index);
		return { id, title };
	});
}

// ---- Automatic videos: `youtube_watch: { channel, keywords, match? }` ----------------------------
// scripts/watch.js caches a channel's public Atom feed in data/watch.json under
// `youtube:<channelId>`; the build only reads that cache and applies each project's whole-word
// keyword rule (any phrase by default, every phrase with `match: all`).

export const YOUTUBE_CHANNEL_ID = /^UC[A-Za-z0-9_-]{22}$/;

/** @param {string} channel validated channel ID */
export const youtubeWatchKey = (channel) => `youtube:${channel}`;

/** @param {string} id validated video ID */
export const youtubeVideoWatchKey = (id) => `youtube-video:${id}`;

/** @param {string} channel validated channel ID */
export const youtubeFeedUrl = (channel) =>
	`https://www.youtube.com/feeds/videos.xml?channel_id=${channel}`;

/** Lower-case words joined by single spaces: punctuation and extra whitespace are ignored. @param {unknown} text */
export function normalizeWords(text) {
	return String(text ?? '')
		.normalize('NFKC')
		.toLowerCase()
		.replace(/[^\p{L}\p{N}]+/gu, ' ')
		.trim();
}

/** True when the requested phrases appear as whole words. @param {string} title @param {string[]} keywords @param {'all'} [match] */
export function titleMatches(title, keywords, match) {
	const haystack = ` ${normalizeWords(title)} `;
	const contains = (keyword) => {
		const needle = normalizeWords(keyword);
		return needle !== '' && haystack.includes(` ${needle} `);
	};
	return keywords.length > 0 && (match === 'all' ? keywords.every(contains) : keywords.some(contains));
}

/** Decodes XML text entities once, then collapses whitespace. @param {unknown} text */
export function decodeXmlText(text) {
	const named = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
	return String(text ?? '')
		.replace(/&(?:#(\d{1,7})|#[xX]([0-9a-fA-F]{1,6})|(amp|lt|gt|quot|apos));/g, (whole, dec, hex, name) => {
			if (name) return named[name];
			const code = dec ? Number(dec) : parseInt(hex, 16);
			return code > 0 && code <= 0x10ffff && !(code >= 0xd800 && code <= 0xdfff)
				? String.fromCodePoint(code)
				: whole;
		})
		.replace(/[\uFFFC\u200B-\u200D\u2060\uFEFF]/g, '') // object-replacement and zero-width characters
		.replace(/[\s\p{Cc}]+/gu, ' ')
		.trim();
}

/**
 * Validates one entry's `youtube_watch` rule. Throws with the entry label on the first problem.
 * @param {unknown} rule
 * @param {string} label entry id or file, for error messages
 * @returns {{ channel: string, keywords: string[], match?: 'all' }}
 */
export function normalizeYoutubeWatch(rule, label) {
	const where = `${label}: youtube_watch`;
	if (!rule || typeof rule !== 'object' || Array.isArray(rule)) {
		throw new Error(`${where} must have channel and keywords`);
	}
	const channel = typeof rule.channel === 'string' ? rule.channel.trim() : '';
	if (!YOUTUBE_CHANNEL_ID.test(channel)) {
		throw new Error(`${where}.channel must be a YouTube channel ID (UC followed by 22 characters)`);
	}
	if (!Array.isArray(rule.keywords) || !rule.keywords.length) {
		throw new Error(`${where}.keywords must list at least one title phrase`);
	}
	if (rule.match !== undefined && rule.match !== 'all') {
		throw new Error(`${where}.match must be "all" when provided`);
	}
	const keywords = rule.keywords.map((keyword, index) => {
		if (typeof keyword !== 'string' || !normalizeWords(keyword)) {
			throw new Error(`${where}.keywords[${index}] must contain a letter or number`);
		}
		return keyword.trim();
	});
	return { channel, keywords, ...(rule.match === 'all' ? { match: 'all' } : {}) };
}

/** Newest first, ties by ID, so cache order never churns. */
export function newestFirst(a, b) {
	const ta = Date.parse(a.published_at ?? '');
	const tb = Date.parse(b.published_at ?? '');
	const na = Number.isFinite(ta);
	const nb = Number.isFinite(tb);
	if (na && nb && ta !== tb) return tb - ta;
	if (na !== nb) return na ? -1 : 1;
	return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
}

/**
 * Cached channel videos that pass a quick shape check (the cache is a bot-edited file).
 * @param {any} cache `state['youtube:<id>']`
 * @returns {Array<{ id: string, title: string, published_at: string | null }>}
 */
export function cachedVideos(cache) {
	if (!Array.isArray(cache?.videos)) return [];
	const seen = new Set();
	return cache.videos
		.filter((v) => v && typeof v.id === 'string' && VIDEO_ID.test(v.id) && typeof v.title === 'string' && v.title.trim())
		.filter((v) => !seen.has(v.id) && seen.add(v.id)) // first listing wins; IDs are unique downstream
		.map((v) => ({ id: v.id, title: v.title.trim(), published_at: typeof v.published_at === 'string' ? v.published_at : null }));
}

/**
 * Cached videos whose title matches the rule, newest first.
 * @param {{ keywords: string[], match?: 'all' }} rule
 * @param {any} cache
 * @returns {Array<{ id: string, title: string }>}
 */
export function matchingVideos(rule, cache) {
	return cachedVideos(cache)
		.filter((video) => titleMatches(video.title, rule.keywords, rule.match))
		.sort(newestFirst)
		.map(({ id, title }) => ({ id, title }));
}

/** Combine unique videos, keeping manual titles, then sort by cached dates. Undated ties keep input order. */
export function mergeVideos(manual, automatic, cache = {}) {
	const ids = new Set(manual.map((video) => video.id));
	const videos = [...manual, ...automatic.filter((video) => !ids.has(video.id) && ids.add(video.id))];
	if (videos.length < 2) return videos;
	const dates = new Map();
	// Channel timestamps can include a time that the individual video's metadata omits.
	for (const [key, value] of Object.entries(cache)) {
		if (!key.startsWith('youtube:')) continue;
		for (const video of cachedVideos(value)) {
			const time = Date.parse(video.published_at ?? '');
			if (Number.isFinite(time)) dates.set(video.id, time);
		}
	}
	for (const video of videos) {
		if (dates.has(video.id)) continue;
		const date = cache[youtubeVideoWatchKey(video.id)]?.published_at;
		const time = typeof date === 'string' ? Date.parse(date) : NaN;
		if (Number.isFinite(time)) dates.set(video.id, time);
	}
	return videos.sort((a, b) => {
		const ta = dates.get(a.id) ?? -Infinity;
		const tb = dates.get(b.id) ?? -Infinity;
		return ta === tb ? 0 : tb - ta;
	});
}
