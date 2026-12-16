import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildEntryReleaseHistories } from './release-history.js';
import { releaseTimeline, releaseHistoryTitle } from '../src/lib/release-timeline.js';
import { entryPath } from '../src/lib/categories.js';

assert.equal(releaseHistoryTitle('MPC Simple', { name: 'MPC-Simple-1.0-Beta-14.zip', tag: 'beta14', label: '1.0 Beta 14' }), 'MPC Simple 1.0 Beta 14');
assert.equal(releaseHistoryTitle('MPC Simple', { tag: '1.0 Beta 14' }), 'MPC Simple 1.0 Beta 14');
assert.equal(releaseHistoryTitle('Example', { name: 'example-v2.tar.gz', tag: 'v2' }), 'Example v2');
assert.equal(releaseHistoryTitle('Melodee', { name: 'Melodee 0.11.0', tag: 'v0.11.0' }), 'Melodee 0.11.0');

// Download labels include third-party hostnames on both the feed and project pages.
const styles = fs.readFileSync(new URL('../src/app.css', import.meta.url), 'utf8');
assert.match(styles, /\.release-ext-link\s*\{[^}]*overflow-wrap:\s*anywhere/, 'long hostnames can break');
for (const component of ['ReleaseRow', 'ReleasesList']) {
	const source = fs.readFileSync(new URL(`../src/lib/components/${component}.svelte`, import.meta.url), 'utf8');
	assert.match(source, /class="release-ext-link"/, component);
	assert.doesNotMatch(source, /\.release-ext-link\s*\{[^}]*white-space:\s*nowrap/, component);
}

const entries = [
	{ id: 'one', repo: 'Maker/Shared', release_prefix: 'v' },
	{ id: 'two', repo: 'Maker/Shared', release_prefix: 'card-' },
	{ id: 'renamed', repo: 'hdslave/hdslave-Synths-and-Drum-Machines' },
	{ id: 'removed', repo: 'Maker/Shared', status: 'removed' },
	{ id: 'external' }, { id: 'empty', repo: 'Maker/Empty' }
];
const history = { releases: [
	{ repo: 'maker/shared', tag: 'v1', name: 'First', published_at: '2026-11-01', html_url: 'https://example.com/v1' },
	{ repo: 'maker/shared', tag: 'v2', published_at: '2026-11-03' },
	{ repo: 'maker/shared', tag: 'card-1', published_at: '2026-11-02' },
	{ repo: 'hdslave/hdslave-MPCSample-Synths-and-Drum-Machines', tag: 'v1' }
] };
const detail = {
	one: { releases: [{ tag: 'v1', name: 'Updated title', body_html: '<b>Body is not timeline data</b>' }] },
	external: { releases: [{ tag: 'beta1', published_at: null, html_url: 'https://download.example/' }, { tag: 'beta2', published_at: '2026-11-02' }] }
};
const result = buildEntryReleaseHistories(entries, history, detail);
assert.deepEqual(result.one.map((release) => release.tag), ['v2', 'v1']);
assert.equal(result.one[1].name, 'Updated title');
assert.equal(result.one[1].published_at, '2026-11-01', 'sparse current cache preserves known history');
assert.equal(result.one[1].html_url, 'https://example.com/v1');
assert.ok(result.one.every((release) => !Object.hasOwn(release, 'body_html')));
assert.deepEqual(result.two.map((release) => release.tag), ['card-1'], 'shared repo tags respect each entry prefix');
assert.equal(result.renamed.length, 1, 'renamed repositories retain history');
assert.ok(result.removed.every((release) => release.html_url === null), 'removed entries never regain outbound links');
assert.deepEqual(result.external.map((release) => release.tag), ['beta2', 'beta1']);
assert.equal(result.external[1].published_at, null);
assert.deepEqual(result.empty, []);
assert.equal(buildEntryReleaseHistories(entries, { releases: [] }, detail).one.length, 1, 'current releases work without git history');

const axis = releaseTimeline([
	{ tag: 'latest', published_at: '2026-11-05' },
	{ tag: 'unknown', published_at: null },
	{ tag: 'first', published_at: '2026-11-01' },
	{ tag: 'middle', published_at: '2026-11-02' }
]);
assert.deepEqual(axis.points.map((point) => point.x), [8, 154, 592], 'one day uses one quarter of a four-day span');
assert.equal(axis.undated, 1);
assert.equal(axis.first.tag, 'first');
assert.equal(axis.last.tag, 'latest');
assert.deepEqual(releaseTimeline([]).points, []);
assert.equal(releaseTimeline([{ published_at: 'invalid' }]).undated, 1);
assert.deepEqual(releaseTimeline([{ published_at: '2026-11-01' }, { published_at: '2026-11-01' }]).points.map((point) => point.x), [300, 300]);

if (process.argv.includes('--require-build')) {
	const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
	const details = JSON.parse(fs.readFileSync(path.join(root, 'src/lib/server/details.json'), 'utf8'));
	const catalog = JSON.parse(fs.readFileSync(path.join(root, 'src/lib/data.json'), 'utf8'));
	for (const entry of catalog) {
		const { id } = entry;
		const route = entryPath(entry);
		const html = fs.readFileSync(path.join(root, 'build', route, 'index.html'), 'utf8');
		const recentCount = Math.min(3, details[id].releases.length);
		const historyCount = details[id].release_history.length;
		assert.equal((html.match(/data-history-tag=/g) ?? []).length, historyCount > recentCount ? historyCount : 0, `${id}: compact history appears when it adds older releases`);
		assert.equal((html.match(/class="release-card[" ]/g) ?? []).length, recentCount, `${id}: recent release cards are preserved`);
		assert.doesNotMatch(html, /One mark per release|honest time axis/);
		assert.doesNotMatch(html, /release-history hydrated/, 'SSR must not activate the client-only cap');
	}
}
console.log('Release timeline checks passed: history selection, dates, removed links, proportional positions' + (process.argv.includes('--require-build') ? ', and full SSR rows.' : '.'));
