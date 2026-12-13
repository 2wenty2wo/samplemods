import { createHash } from 'node:crypto';

export function evidenceKey({ id, build, evidence }) {
	const tuples = evidence.map((tuple) => JSON.stringify(tuple)).sort();
	return createHash('sha256').update(JSON.stringify([id, build, tuples])).digest('hex');
}

// Only LF/CRLF delimit Markdown rows, not Unicode separators inside quotes.
const rows = /(?<=^|\n)- \[([ xX])\] .+ <!-- fw:([a-f0-9]{64}) -->(?=\r?\n|$)/g;

export function preserveReviews(newBody, previousBody) {
	const checked = new Set();
	for (const [, tick, key] of (previousBody ?? '').matchAll(rows)) {
		if (tick !== ' ') checked.add(key);
	}
	return newBody.replace(rows, (row, tick, key) =>
		tick === ' ' && checked.has(key) ? row.replace('[ ]', '[x]') : row
	);
}
