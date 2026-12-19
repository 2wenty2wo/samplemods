import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { buildSceneStats, collectCatalogGrowth, parseCatalogGrowth } from './scene-stats.js';

const growth = parseCatalogGrowth([
	'COMMIT:2026-11-14T10:00:00Z', 'A\tdata/mods/old.yaml', 'A\tdata/mods/gone.yaml', 'A\tdata/github.json',
	'COMMIT:2026-11-15T10:00:00Z', 'R095\tdata/mods/old.yaml\tdata/apps/old/app.yaml', 'D\tdata/mods/gone.yaml',
	'COMMIT:2026-11-15T11:00:00Z', 'A\tdata/apps/old/screenshots/test.webp'
].join('\n'), '2026-11-16', 1);
assert.deepEqual(growth.map((day) => day.cumulative_entries), [2, 1, 1]);
assert.equal(growth[1].net_change, -1);
assert.equal(parseCatalogGrowth('', '2026-11-16', 1), null);
assert.equal(parseCatalogGrowth('COMMIT:2026-11-14T10:00:00Z\nA\tdata/mods/one.yaml', '2026-11-16', 2), null);

const warnings = [];
// A file cannot be git's working directory; unavailable history must stay non-fatal.
assert.equal(collectCatalogGrowth(fileURLToPath(import.meta.url), '2026-11-16', 1, { warn: (message) => warnings.push(message) }), null);
assert.equal(warnings.length, 1);
assert.match(warnings[0], /^Catalog growth unavailable \(.+\); leaving history unknown\.$/s);

const scene = buildSceneStats([
	{ id: 'host', name: 'Host', section: 'apps', author: 'Maker', repo: 'Maker/Host', firmware_lines: ['1.3', '1.4'], screenshots: ['media/host/screenshots/ui.webp'], added: '2026-11-14T10:00:00Z' },
	{ id: 'plugin', name: 'Plugin', section: 'plugins', author: 'Maker', repo: 'Maker/Host', hosts: ['host', 'host'], compatible_fx: ['unknown'], required_by: ['host'], firmware_lines: ['1.4'], status: 'beta' },
	{ id: 'manual', name: 'Manual', section: 'apps', author: 'Other', released: '2026-11-15', version: 'v1', watch: 'https://example.com/rss', watch_pages: ['https://example.com/news'], compatible: ['host'], added: '2026-11-15T10:00:00Z' },
	{ id: 'unknown', name: 'Unknown', section: 'knob-fx', author: 'Other', fx_panels: ['plugin'] }
], [{ id: 'maker', name: 'Maker', avatar: null, entry_count: 2, release_count: 1, latest_release_at: '2026-11-15', releases: [{ key: 'maker/host:v1', repo: 'maker/host' }] }], {
	complete: true, snapshots: 2,
	releases: [
		{ repo: 'Maker/Host', tag: 'v1', published_at: '2026-11-15T23:00:00Z' },
		{ repo: 'maker/host', tag: 'v1', published_at: '2026-11-15T23:00:00Z' },
		{ repo: 'maker/host', tag: 'v2', published_at: '2026-11-16T00:00:00Z' },
		{ repo: 'maker/host', tag: 'undated', published_at: null }
	]
}, {
	asOf: '2026-11-18', growth,
	details: { manual: { release_history: [{ tag: 'v1', published_at: '2026-11-15' }, { tag: 'v0', published_at: null }] } },
	watch: { manual: { url: 'https://example.com/rss', checked_at: '2026-11-18T00:00:00Z', items: [{}] } },
	mediaSources: { host: [{ file: 'screenshots/ui.webp', note: 'Captured in Virtual MPC Sample' }, { file: 'screenshots/missing.webp', note: 'Virtual MPC Sample' }] }
});
assert.equal(scene.totals.releases, 3);
assert.equal(scene.totals.repositories, 1);
assert.equal(scene.totals.undated_releases, 1);
assert.deepEqual(scene.releases_per_week.map((week) => [week.week_start, week.release_count, week.partial]), [['2026-11-09', 1, false], ['2026-11-16', 1, true]]);
assert.equal(scene.top_hubs_by_incoming_links[0].incoming_links, 2);
assert.equal(scene.totals.entry_relationships, 3, 'count the FX link once, not its generated backlink');
assert.equal(scene.top_hubs_by_incoming_links[1].incoming_by_relationship.compatible_fx, 1);
assert.deepEqual(scene.firmware_split.exclusive.map((row) => row.entries), [0, 1, 1, 2]);
assert.equal(scene.status_totals.unspecified, 3);
assert.equal(scene.newest_entries[0].id, 'manual');
assert.equal(scene.media.emulator_capture_files, 1);
assert.equal(scene.non_github.entries, 2);
assert.equal(scene.non_github.known_releases, 2);
assert.equal(scene.non_github.undated_releases, 1);
assert.equal(scene.non_github.with_manual_released_date, 1);
assert.equal(scene.non_github.with_cached_feed, 1);
assert.equal(scene.non_github.records[0].feeds[1].checked_at, null);
assert.equal(scene.non_github.records[1].release_count, null);
assert.equal(scene.non_github.records[1].released, null);
console.log('Scene stats checks passed: growth/removals, release deduplication, UTC weeks, relationships, firmware and unknown non-GitHub values.');
