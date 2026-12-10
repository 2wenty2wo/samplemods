import assert from 'node:assert/strict';
import {
	addPullRequestAuthors,
	isHumanContributor,
	normalizeCatalogContributors
} from './catalog-contributors.js';

assert.equal(isHumanContributor({ login: '2wenty2wo', type: 'User' }), true);
assert.equal(isHumanContributor({ login: 'dependabot[bot]', type: 'Bot' }), false);
assert.equal(isHumanContributor({ login: 'renovate[bot]', type: 'User' }), false);
assert.equal(isHumanContributor({ login: 'claude', type: 'User' }), false);
assert.equal(isHumanContributor({ login: 'Claude-Code', type: 'User' }), false);
assert.equal(isHumanContributor({ login: 'cursor', type: 'User' }), false);
assert.equal(isHumanContributor({ login: 'Codex', type: 'User' }), false);
assert.equal(isHumanContributor({ login: 'gemini', type: 'User' }), false);
assert.equal(isHumanContributor({ login: 'antigravity', type: 'User' }), false);
assert.equal(isHumanContributor(null), false);

const normalized = normalizeCatalogContributors([
	{
		login: 'claude',
		type: 'User',
		avatar_url: 'https://example.com/c',
		html_url: 'https://github.com/claude',
		contributions: 99
	},
	{
		login: 'bob',
		type: 'User',
		avatar_url: 'https://example.com/b',
		html_url: 'https://github.com/bob',
		contributions: 2
	},
	{
		login: 'alice',
		type: 'User',
		avatar_url: 'https://example.com/a',
		html_url: 'https://github.com/alice',
		contributions: 5
	},
	{
		login: 'helper[bot]',
		type: 'Bot',
		avatar_url: 'https://example.com/h',
		html_url: 'https://github.com/helper',
		contributions: 3
	}
]);

assert.deepEqual(normalized, [
	{
		login: 'alice',
		avatar_url: 'https://example.com/a',
		html_url: 'https://github.com/alice',
		contributions: 5
	},
	{
		login: 'bob',
		avatar_url: 'https://example.com/b',
		html_url: 'https://github.com/bob',
		contributions: 2
	}
]);

// Merged-PR authors fill gaps (unlinked commit email); bots, unmerged PRs and known logins don't.
const pr = (login, type = 'User', merged_at = '2026-12-01T21:01:06Z') => ({
	merged_at,
	user: { login, type, avatar_url: `https://example.com/${login}`, html_url: `https://github.com/${login}` }
});
assert.deepEqual(
	addPullRequestAuthors(normalized, [
		pr('justinknight93'),
		pr('justinknight93'),
		pr('dependabot[bot]', 'Bot'),
		pr('Alice'),
		pr('unmerged', 'User', null)
	]),
	[
		normalized[0],
		normalized[1],
		{
			login: 'justinknight93',
			avatar_url: 'https://example.com/justinknight93',
			html_url: 'https://github.com/justinknight93',
			contributions: 2
		}
	]
);

console.log('Catalog-contributor filter checks passed.');
