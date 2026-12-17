import { createHash } from 'node:crypto';

// Section names, platforms and package formats don't describe what a project does.
const generic = new Set([
	'app', 'apps', 'mod', 'mods', 'plugins', 'plugin', 'games', 'game', 'tools', 'tool', 'guides', 'guide', 'dev',
	'mpc', 'sample', 'mpc-sample', 'knob-fx', 'effect', 'effects', 'vst', 'clap', 'audio-plugin', 'audio',
	'ios', 'android', 'windows', 'macos', 'linux', 'desktop', 'browser', 'usb', 'melodee', 'sampqol',
	'companion', 'community', 'development', 'os', 'reference', 'utility', 'workflow'
]);

function features(entry) {
	const tags = (entry.tags ?? []).map(tag => tag.trim().toLowerCase());
	return [...new Set(tags.filter(tag => tag && !generic.has(tag)))];
}

function card({ entry, tags, shared }) {
	const { id, name, author, section } = entry;
	return { id, name, author, section, image: entry.thumbs?.[0] ?? entry.logo ?? null, feature: shared[0] ?? tags[0] };
}

export function projectSuggestions(current, entries, relatedIds = new Set()) {
	if (current.status === 'removed') return { maker: [], similar: [], other: [] };
	const wanted = features(current);
	const maker = [], similar = [], other = [];
	for (const entry of entries) {
		if (entry.id === current.id || relatedIds.has(entry.id) || entry.archived || ['removed', 'archived', 'concept'].includes(entry.status)) continue;
		const sameSection = entry.section === current.section;
		const sameMaker = entry.author === current.author;
		if (!sameMaker && !sameSection) continue;
		const tags = features(entry);
		const shared = wanted.filter(tag => tags.includes(tag));
		if (!sameMaker && current.section === 'plugins' && !current.hosts?.some(id => entry.hosts?.includes(id))) continue;
		const group = sameMaker ? maker : shared.length ? similar : other;
		group.push({ entry, sameSection, tags, shared });
	}
	// Prefer a focused match to a suite with the same overlap. Never rank by stars or host site.
	function rank(a, b) {
		return Number(b.sameSection) - Number(a.sameSection) || b.shared.length - a.shared.length ||
			a.tags.length - b.tags.length || a.entry.id.localeCompare(b.entry.id);
	}
	function pick(candidates, key, compare = rank) {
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
		const score = value => createHash('sha256').update(`${current.id}:${value}`).digest('hex');
		for (const item of other) item.order = score(item.entry.author) + score(item.entry.id);
	}
	return {
		maker: pick(maker, 'feature'),
		similar: pick(similar, 'author'),
		other: similar.length ? [] : pick(other, 'author', (a, b) => a.order.localeCompare(b.order))
	};
}
