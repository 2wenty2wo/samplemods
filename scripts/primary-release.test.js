import assert from 'node:assert/strict';
import { primaryRelease } from '#lib/primary-release.js';

const alpha = { tag: 'v2a', label: 'v2a · FW 1.4 only', html_url: 'https://example.org/alpha', prerelease: true };
const stable = { tag: 'v1', label: 'v1', published_at: '2026-01-01' };
const history = [alpha, { ...stable, html_url: 'https://example.org/stable' }];
const mod = { repo: 'owner/project', latest_release: stable, releases: history };

assert.deepEqual(primaryRelease(mod), { release: stable, url: 'https://example.org/stable' });
assert.deepEqual(history.map(r => r.tag), ['v2a', 'v1']);
const older = { tag: 'build#1' };
assert.deepEqual(primaryRelease({ ...mod, latest_release: older }), {
	release: older, url: 'https://github.com/owner/project/releases/tag/build%231'
});
assert.deepEqual(primaryRelease({ releases: [alpha] }), { release: alpha, url: alpha.html_url });
assert.deepEqual(primaryRelease({ latest_release: alpha }), { release: alpha, url: alpha.html_url });
assert.deepEqual(primaryRelease({ ...mod, status: 'removed' }), { release: stable, url: null });
assert.deepEqual(primaryRelease({ ...mod, repo_unavailable: true }), { release: stable, url: null });
assert.deepEqual(primaryRelease({}), { release: null, url: null });
