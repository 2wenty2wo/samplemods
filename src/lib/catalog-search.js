import { installLabel, runsOnLabel, sectionLabel } from './categories.js';

// Keep dots and plus signs literal: a build number isn't a list of separate words.
function normalize(text) {
	return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
		.replace(/([\p{L}\p{N}])[-_‐‑–](?=[\p{L}\p{N}])/gu, '$1 ')
		.replace(/\b(lo|hi)\s+fi\b/g, '$1fi');
}

// The generated entries are immutable. Build their search text only on first use.
const index = new WeakMap();
function searchText(entry) {
	if (!index.has(entry)) {
		index.set(entry, normalize([
			entry.name, entry.description, entry.author, entry.firmware, entry.firmware_label,
			...(entry.tags ?? []), entry.section, sectionLabel(entry.section),
			installLabel(entry.install), ...(entry.runs_on ?? []).map(runsOnLabel),
			...(entry.host_names ?? []), ...(entry.downloads ?? []).map(row => row.label)
		].join(' ')));
	}
	return index.get(entry);
}

export function searchCatalog(entries, query) {
	const terms = normalize(query).trim().split(/\s+/);
	if (!terms[0]) return entries;
	return entries.filter(entry => {
		const text = searchText(entry);
		return terms.every(term => text.includes(term));
	});
}

/** Only on an empty result: drop one word, never a firmware/build number. */
export function shorterSearches(entries, query) {
	if (query.length > 64 || /\d/.test(query)) return [];
	const words = query.trim().split(/\s+/);
	if (words.length < 2 || words.length > 5) return [];
	const options = [];
	for (let i = words.length - 1; i >= 0 && options.length < 3; i--) {
		const shorter = words.filter((_, j) => j !== i).join(' ');
		const count = searchCatalog(entries, shorter).length;
		if (count) options.push({ query: shorter, count });
	}
	return options;
}
