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
