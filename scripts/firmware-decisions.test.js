import assert from 'node:assert/strict';
import test from 'node:test';
import { evidenceKey, preserveReviews } from './firmware-decisions.js';

const release = ['tested', 'Works '.repeat(40) + 'on hardware', 'release', 'v1'];
const readme = ['mention', 'Firmware 1.4.0.8', 'readme', null];
const flag = { id: 'demo', build: '1.4.0.8', evidence: [release, readme] };

test('review keys ignore order but include the entry, build and every full evidence field', () => {
	const key = evidenceKey(flag);
	assert.match(key, /^[a-f0-9]{64}$/);
	assert.equal(evidenceKey({ ...flag, evidence: [readme, release] }), key);
	assert.notEqual(evidenceKey({ ...flag, id: 'other' }), key);
	assert.notEqual(evidenceKey({ ...flag, build: '1.4.0.9' }), key);
	assert.notEqual(evidenceKey({ ...flag, evidence: [release] }), key);
	for (const [index, value] of release.entries()) {
		const changed = release.with(index, value + '!');
		assert.notEqual(evidenceKey({ ...flag, evidence: [changed, readme] }), key);
	}
});

const a = evidenceKey(flag);
const b = evidenceKey({ ...flag, id: 'other' });
const c = evidenceKey({ ...flag, evidence: [readme] });
const row = (key, tick = ' ') => `- [${tick}] demo <!-- fw:${key} -->`;

test('only ticks follow matching rows across refreshes', () => {
	const old = [row(a, 'X').replace('demo', 'untrusted'), row(b, 'x'), row(c)].join('\r\n');
	const fresh = [row(c), row(b), row(a)].join('\n');
	assert.equal(preserveReviews(fresh, old), [row(c), row(b, 'x'), row(a, 'x')].join('\n'));
	assert.equal(preserveReviews(fresh, ''), fresh);
	assert.equal(preserveReviews(fresh, null), fresh);
	assert.equal(preserveReviews('', old), '');
});

test('quoted, embedded and trailing text cannot supply or receive a review', () => {
	const fake = (line) => `  > ${line}\ntext ${line}\n${line} extra\n  > text\u2028${line}`;
	assert.equal(preserveReviews(row(a), fake(row(a, 'x'))), row(a));
	assert.equal(preserveReviews(fake(row(a)), row(a, 'x')), fake(row(a)));
});
