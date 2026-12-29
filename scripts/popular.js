import words from 'an-array-of-english-words' with { type: 'json' };
import { makerId } from '../src/lib/makers.js';

const dictionary = new Set(words);

export function linkOnly(name) {
	return dictionary.has(name.toLowerCase());
}

// Treat links into a GitHub repo (including releases and files) as repo links.
// Preserve case and query strings for other sites, which can distinguish projects.
function linkKey(value) {
	const url = URL.parse(value);
	if (!url) return null;
	const host = url.host.replace(/^www\./, '');
	const path = url.pathname.replace(/\/+$/, '');
	if (host === 'github.com') {
		return host + path.split('/').slice(0, 3).join('/').toLowerCase().replace(/\.git$/, '');
	}
	return host + path + url.search;
}

function documentFor(entry, markdown) {
	const links = new Set();
	// Don't credit a project for its name appearing in an unrelated URL.
	const text = markdown.replace(/https?:\/\/[^\s<>"'()]+/gi, (url) => {
		const key = linkKey(url.replace(/[.,;!?\]]+$/, ''));
		if (key) links.add(key);
		return ' ';
	});
	return { maker: makerId(entry.author), text: text.toLowerCase(), links };
}

function mentionCount(entry, documents) {
	const own = makerId(entry.author);
	const repo = entry.repo && linkKey('https://github.com/' + entry.repo);
	const site = entry.website && linkKey(entry.website);
	const name = entry.name.toLowerCase();
	const escaped = name.replace(/[.*+?^$()|[\]\\]/g, '\\$&');
	const pattern = linkOnly(name) ? null : new RegExp('(?<![\\p{L}\\p{N}_])' + escaped + '(?![\\p{L}\\p{N}_])', 'u');
	const makers = new Set();
	for (const { maker, links, text } of documents) {
		if (maker === own || makers.has(maker)) continue;
		if (links.has(repo) || links.has(site) || (pattern && text.includes(name) && pattern.test(text))) {
			makers.add(maker);
		}
	}
	return makers.size;
}

// Competition ranks: 1, 2, 2, 4. Null excludes a signal, zero keeps it in the average.
function positions(values) {
	const sorted = values.filter(value => value > 0).sort((a, b) => b - a);
	const ranks = new Map();
	sorted.forEach((value, i) => {
		if (!ranks.has(value)) ranks.set(value, i + 1);
	});
	return values.map(value => value === null ? null : ranks.get(value) ?? 0);
}

export function popularRanks(entries, counts, readmes) {
	const documents = entries.filter(entry => readmes.get(entry.id))
		.map(entry => documentFor(entry, readmes.get(entry.id)));
	const stars = positions(entries.map(e => e.repo && !e.multi_device ? e.stars ?? 0 : null));
	const hearts = positions(entries.map(e => counts[e.id] ?? 0));
	const mentions = positions(entries.map(e =>
		e.multi_device || e.section === 'dev' ? null : mentionCount(e, documents)));

	return new Map(entries.map(({ id }, i) => {
		const ranks = { stars: stars[i], hearts: hearts[i], mentions: mentions[i] };
		const eligible = Object.values(ranks).filter(rank => rank !== null);
		const total = eligible.reduce((sum, rank) => sum + (rank ? 1 / (10 + rank) : 0), 0);
		// Discard floating-point noise so equivalent averages tie.
		return [id, { ...ranks, score: Number((total / eligible.length).toFixed(15)) }];
	}));
}
