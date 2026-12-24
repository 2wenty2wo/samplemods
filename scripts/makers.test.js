import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { makerId, makerPath } from '../src/lib/makers.js';
import { buildMakers, makerNames, readMakerProfiles } from './makers.js';
import { collectReleaseHistory, mergeReleaseSnapshot } from './release-history.js';

assert.equal(makerId('KillaVic Cheat Codes'), 'killavic-cheat-codes');
assert.equal(makerPath('Mike Feedback'), '/maker/mike-feedback/');
assert.notEqual(makerId('Mike Feedback'), makerId('mikefeedback'));
assert.throws(() => makerNames([{ author: 'A B' }, { author: 'A-B' }]), /collision/);

const releases = new Map();
mergeReleaseSnapshot(releases, {
	'hdslave/hdslave-MPCSample-Synths-and-Drum-Machines': { releases: [{ tag: 'v1', name: 'First title', published_at: '2026-11-14T00:00:00Z' }] }
});
mergeReleaseSnapshot(releases, {
	'hdslave/hdslave-Synths-and-Drum-Machines': { latest_release: { tag: 'v1' }, releases: [{ tag: 'v2', name: 'Second title' }] }
});
assert.equal(releases.size, 2, 'repository rename must not duplicate releases');
assert.equal([...releases.values()][0].name, 'First title', 'sparse latest_release preserves title');

const projects = [
	{ id: 'one', author: 'Maker', name: 'One', section: 'apps', repo: 'Maker/shared', release_prefix: 'v', stars: 12, added: '2026-11-16', screenshots: ['one.webp'], thumbs: ['media/one/thumbs/01.webp'] },
	{ id: 'two', author: 'Maker', name: 'Two', section: 'plugins', repo: 'Maker/shared', release_prefix: 'v2', stars: 12, added: '2026-11-14', author_url: 'https://maker.example/', thumbs: ['media/two/thumbs/01.webp', 'media/two/thumbs/02.webp'] },
	{ id: 'three', author: 'Someone Else', name: 'Three', section: 'tools', repo: 'Owner/tool', stars: null },
	{ id: 'four', author: 'No Repo', name: 'Four', section: 'guides' }
];
const makers = buildMakers(projects, { releases: [{ repo: 'maker/shared', key: 'maker/shared:v2', tag: 'v2', published_at: '2026-11-17' }] }, { maker: { bio: 'A supplied biography.', links: { website: 'https://override.example/' } } });
assert.equal(makers[0].entry_count, 2);
assert.deepEqual(makers[0].thumbs, ['media/one/thumbs/01.webp', 'media/two/thumbs/01.webp'], 'maker collage picks first thumb per project in project order');
assert.deepEqual(makers.find((maker) => maker.name === 'No Repo').thumbs, [], 'maker without screenshots gets empty thumbs');
assert.equal(makers[0].stars, 12, 'shared repository stars count once');
assert.equal(makers[0].release_count, 1, 'shared repository releases count once');
assert.equal(makers[0].releases[0].entryId, 'two', 'more specific release prefix wins');
const sharedTags = ['v1', 'v2'].map(tag => ({
	repo: 'maker/shared', key: `maker/shared:${tag}`, tag, html_url: `https://github.com/Maker/shared/releases/tag/${tag}`
}));
const unrelated = { ...sharedTags[0], key: 'maker/shared:other', tag: 'other', published_at: '2026-11-18' };
const historyWithOther = { releases: [...sharedTags, unrelated] };
const [scoped] = buildMakers(projects, historyWithOther);
assert.equal(scoped.release_count, 2);
assert.equal(scoped.latest_release_at, null);
const [fallback] = buildMakers([{ ...projects[0], release_prefix: undefined }, projects[1]], historyWithOther);
assert.equal(fallback.releases.find(r => r.tag === 'other').entryId, 'one');
const [mixed] = buildMakers([projects[0], { ...projects[1], status: 'removed' }], { releases: sharedTags });
assert.deepEqual(mixed.releases.map(r => [r.entryId, r.html_url]), [['one', sharedTags[0].html_url], ['two', null]]);
const [outage] = buildMakers(projects.map(p => ({ ...p, repo_unavailable: true })), { releases: sharedTags });
assert.deepEqual(outage.releases.map(r => [r.entryId, r.html_url]), [['one', null], ['two', null]]);
assert.ok(sharedTags[1].html_url, 'do not mutate the history used by other entries');
assert.equal(makers[0].making_since, '2026-11-14');
assert.equal(makers[0].links.website, 'https://override.example/');
assert.equal(makers[0].links.github, 'https://github.com/Maker');
assert.equal(makers.find((maker) => maker.name === 'Someone Else').avatar, null, 'repository owner must match maker');
assert.equal(makers.find((maker) => maker.name === 'No Repo').release_count, null, 'unknown is not zero');
const withWatchedRelease = buildMakers(projects, { releases: [] }, {}, {
	four: { releases: [{ tag: 'v1', published_at: null, html_url: 'https://example.com/' }, { tag: 'v1', published_at: null }] }
}).find((maker) => maker.name === 'No Repo');
assert.equal(withWatchedRelease.release_count, 1, 'known non-GitHub releases count once per entry/tag');
assert.equal(withWatchedRelease.releases[0].published_at, null, 'unknown publication dates stay unknown');

const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'samplemods-makers-test-'));
try {
	const data = path.join(directory, 'data');
	fs.mkdirSync(path.join(data, 'makers'), { recursive: true });
	const profile = path.join(data, 'makers', 'maker.yaml');
	fs.writeFileSync(profile, '{}');
	assert.deepEqual(readMakerProfiles(data, projects), { maker: {} });
	for (const invalid of ['unknown: true', 'links:\n  tiktok: https://example.com', 'links:\n  website: javascript:alert(1)', 'links:\n  website: https://user:pass@example.com']) {
		fs.writeFileSync(profile, invalid);
		assert.throws(() => readMakerProfiles(data, projects));
	}
	fs.writeFileSync(profile, 'bio: Supplied by the maker.\nlinks:\n  bandcamp: https://example.bandcamp.com');
	assert.equal(readMakerProfiles(data, projects).maker.links.bandcamp, 'https://example.bandcamp.com');
	fs.writeFileSync(path.join(data, 'makers', 'unknown.yaml'), '{}');
	assert.throws(() => readMakerProfiles(data, projects), /existing maker id/);

	const repo = path.join(directory, 'repo');
	fs.mkdirSync(path.join(repo, 'data'), { recursive: true });
	const git = (...args) => execFileSync('git', args, { cwd: repo, stdio: 'pipe' });
	git('init'); git('config', 'user.email', 'test@example.com'); git('config', 'user.name', 'Test');
	const github = path.join(repo, 'data/github.json');
	const first = { 'Maker/shared': { releases: [{ tag: 'v1', name: 'Café 🎵', published_at: '2026-11-14' }] } };
	fs.writeFileSync(github, JSON.stringify(first)); git('add', '.'); git('commit', '-m', 'First snapshot');
	const second = { 'Maker/shared': { latest_release: { tag: 'v2', published_at: '2026-11-16' }, releases: [{ tag: 'v2', name: 'Second' }] } };
	fs.writeFileSync(github, JSON.stringify(second)); git('add', '.'); git('commit', '-m', 'Second snapshot');
	const history = await collectReleaseHistory(repo, second);
	assert.equal(history.complete, true);
	assert.equal(history.snapshots, 2);
	assert.equal(history.releases.length, 2);
	assert.equal(history.releases.find((release) => release.tag === 'v1').name, 'Café 🎵', 'blob framing uses bytes, not characters');
	const shallow = path.join(directory, 'shallow');
	git('clone', '--depth=1', pathToFileURL(repo).href, shallow);
	const warnings = [];
	const fallback = await collectReleaseHistory(shallow, second, { warn: (message) => warnings.push(message) });
	assert.equal(fallback.complete, false);
	assert.equal(fallback.releases.length, 1);
	assert.match(warnings[0], /shallow checkout.*current data\/github.json/);
	const absent = await collectReleaseHistory(directory, second, { warn: () => {} });
	assert.equal(absent.releases.length, 1, 'source archives without .git still build');
} finally {
	const resolved = path.resolve(directory);
	assert.ok(resolved.startsWith(path.resolve(os.tmpdir()) + path.sep));
	fs.rmSync(resolved, { recursive: true, force: true });
}

console.log('Maker aggregation, profiles and release history checks passed.');
