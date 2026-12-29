import assert from 'node:assert/strict';
import test from 'node:test';
import { sortEntries } from '../src/lib/categories.js';
import { popularRanks } from './popular.js';

function project(id, fields = {}) {
	return { id, name: 'Project ' + id, author: id, repo: 'maker/' + id, ...fields };
}

function close(actual, expected) {
	assert.ok(Math.abs(actual - expected) < 1e-14, actual + ' vs ' + expected);
}

test('ties share the best position and zero signals contribute nothing', () => {
	const entries = ['a', 'b', 'c', 'd', 'e'].map(id => project(id));
	const ranks = popularRanks(entries, { a: 7, b: 4, c: 4, d: 1 }, new Map());
	assert.deepEqual([...ranks.values()].map(r => r.hearts), [1, 2, 2, 4, 0]);
	close(ranks.get('d').score, 1 / 14 / 3);
	assert.equal(ranks.get('e').score, 0);
});

test('only eligible signals take positions and enter the average', () => {
	const entries = [
		project('many', { multi_device: true, stars: 99 }),
		project('kit', { section: 'dev', stars: 8 }),
		project('web', { repo: null }),
		project('docs', { section: 'dev', repo: null }),
		project('app', { stars: 3 })
	];
	const ranks = popularRanks(entries, { many: 2, docs: 2, web: 1 }, new Map([
		['app', 'Project many, Project kit, Project web, Project docs'],
		['docs', 'Project many, Project kit']
	]));
	close(ranks.get('many').score, 1 / 11);
	close(ranks.get('docs').score, 1 / 11);
	close(ranks.get('kit').score, 1 / 11 / 2);
	close(ranks.get('web').score, (1 / 13 + 1 / 11) / 2);
	close(ranks.get('app').score, 1 / 12 / 3);
});

test('count distinct external makers across READMEs and match literal names outside URLs', () => {
	const entries = [
		project('a', { name: 'Pad.X+' }), project('b'), project('c', { author: 'a' }),
		project('d', { author: 'b' }), project('e')
	];
	const ranks = popularRanks(entries, {}, new Map([
		['a', 'Pad.X+'], ['c', 'Pad.X+'], ['b', 'PAD.X+ and Pad.X+'], ['d', 'Pad.X+ Project c'],
		['e', 'MyPad.X+ Pad.X+Plus Pad0X+ https://example.org/Pad.X+ Project c']
	]));
	assert.equal(ranks.get('c').mentions, 1);
	assert.equal(ranks.get('a').mentions, 2);
});

test('dictionary words require matching links, with GitHub and website normalization', () => {
	const entries = [
		project('a', { name: 'Window' }),
		project('b', { name: 'Light', website: 'https://example.org/app/' }),
		project('c'), project('d')
	];
	const readmes = new Map([['c', 'Window Light https://github.com/maker/abc https://example.org/apps']]);
	const bare = popularRanks(entries, {}, readmes);
	assert.equal(bare.get('a').mentions, 0);
	assert.equal(bare.get('b').mentions, 0);
	readmes.set('c', '[here](http://www.GitHub.com/MAKER/A.git/) http://www.example.org/app#install');
	readmes.set('d', 'https://github.com/maker/a/releases/latest');
	const linked = popularRanks(entries, {}, readmes);
	assert.equal(linked.get('a').mentions, 1);
	assert.equal(linked.get('b').mentions, 2);
});

test('Popular ignores live counts and breaks score ties by name', () => {
	const entries = [project('b', { popular: 0.02 }), project('c'), project('a', { popular: 0.02 })];
	for (const counts of [null, { c: 100, b: 10 }]) {
		assert.deepEqual(sortEntries(entries, 'popular', counts).map(e => e.id), ['a', 'b', 'c']);
	}
});
