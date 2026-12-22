import { createHash } from 'node:crypto';

// Section names, platforms and package formats don't describe what a project does.
const generic = new Set([
	'app', 'apps', 'mod', 'mods', 'plugins', 'plugin', 'games', 'game', 'tools', 'tool', 'guides', 'guide', 'dev',
	'mpc', 'sample', 'mpc-sample', 'knob-fx', 'effect', 'effects', 'vst', 'clap', 'audio-plugin', 'audio',
	'ios', 'android', 'windows', 'macos', 'linux', 'desktop', 'browser', 'usb', 'melodee', 'sampqol',
	'companion', 'community', 'development', 'os', 'reference', 'utility', 'workflow'
]);

/**
 * @typedef {{ id: string, name: string, author: string, section: string,
 *   status?: string | null, archived?: boolean | null, tags?: string[],
 *   hosts?: string[], thumbs?: string[], logo?: string | null }} Project
 * @typedef {{ entry: Project, sameSection: boolean, tags: string[], shared: string[], order: string }} Candidate
 */

/** @param {Project} entry */
function features(entry) {
	const tags = (entry.tags ?? []).map(tag => tag.trim().toLowerCase());
	return [...new Set(tags.filter(tag => tag && !generic.has(tag)))];
}

/**
 * @param {Candidate} candidate
 * @returns {Pick<Project, 'id' | 'name' | 'author' | 'section'> & { image: string | null, feature: string | undefined }}
 */
function card({ entry, tags, shared }) {
	const { id, name, author, section } = entry;
	return { id, name, author, section, image: entry.thumbs?.[0] ?? entry.logo ?? null, feature: shared[0] ?? tags[0] };
}

/**
 * @param {Project} current
 * @param {Project[]} entries
 * @param {ReadonlySet<string>} [relatedIds]
 */
export function projectSuggestions(current, entries, relatedIds = new Set()) {
	if (current.status === 'removed') return { maker: [], similar: [], other: [] };
	const wanted = features(current);
	/** @type {Candidate[]} */
	const maker = [];
	/** @type {Candidate[]} */
	const similar = [];
	/** @type {Candidate[]} */
	const other = [];
	for (const entry of entries) {
		if (entry.id === current.id || relatedIds.has(entry.id) || entry.archived || ['removed', 'archived', 'concept'].includes(entry.status ?? '')) continue;
		const sameSection = entry.section === current.section;
		const sameMaker = entry.author === current.author;
		if (!sameMaker && !sameSection) continue;
		const tags = features(entry);
		const shared = wanted.filter(tag => tags.includes(tag));
		if (!sameMaker && current.section === 'plugins' && !current.hosts?.some(id => entry.hosts?.includes(id))) continue;
		const group = sameMaker ? maker : shared.length ? similar : other;
		group.push({ entry, sameSection, tags, shared, order: '' });
	}
	// Prefer a focused match to a suite with the same overlap. Never rank by stars or host site.
	/** @param {Candidate} a @param {Candidate} b */
	function rank(a, b) {
		return Number(b.sameSection) - Number(a.sameSection) || b.shared.length - a.shared.length ||
			a.tags.length - b.tags.length || a.entry.id.localeCompare(b.entry.id);
	}
	/**
	 * @param {Candidate[]} candidates
	 * @param {'feature' | 'author'} key
	 * @param {typeof rank} [compare]
	 */
	function pick(candidates, key, compare = rank) {
		/** @type {Map<string | undefined, ReturnType<typeof card>>} */
		const first = new Map();
		const rest = [];
		for (const item of candidates.sort(compare).map(card)) {
			if (first.has(item[key])) rest.push(item);
			else first.set(item[key], item);
		}
		return [...first.values(), ...rest].slice(0, 4);
	}
	// Stable per page. Rank makers first so a larger catalog doesn't buy more chances.
	if (!similar.length) {
		/** @param {string} value */
		const score = value => createHash('sha256').update(`${current.id}:${value}`).digest('hex');
		for (const item of other) item.order = score(item.entry.author) + score(item.entry.id);
	}
	return {
		maker: pick(maker, 'feature'),
		similar: pick(similar, 'author'),
		other: similar.length ? [] : pick(other, 'author', (a, b) => a.order.localeCompare(b.order))
	};
}
