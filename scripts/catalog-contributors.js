/** Catalog-repo contributor fetch helpers (used by enrich.js). */

export const CATALOG_REPO = '2wenty2wo/samplemods';

/** Logins excluded even when GitHub reports type User (case-insensitive). */
export const AGENT_DENYLIST = new Set([
	'claude',
	'claude-code',
	'anthropic-claude',
	'codex',
	'openai-codex',
	'cursor',
	'cursoragent',
	'copilot',
	'github-copilot',
	'gemini',
	'antigravity',
	'devin'
]);

/**
 * @param {{ login?: string, type?: string } | null | undefined} user
 */
export function isHumanContributor(user) {
	if (!user?.login) return false;
	if (user.type === 'Bot') return false;
	const login = String(user.login);
	if (login.toLowerCase().endsWith('[bot]')) return false;
	if (AGENT_DENYLIST.has(login.toLowerCase())) return false;
	return true;
}

/**
 * Stable filtered contributor list for data/contributors.json (`{ stars, contributors }`).
 * @param {Array<{ login?: string, avatar_url?: string, html_url?: string, contributions?: number, type?: string }>} users
 */
export function normalizeCatalogContributors(users) {
	return users
		.filter(isHumanContributor)
		.map((user) => ({
			login: user.login,
			avatar_url: user.avatar_url,
			html_url: user.html_url,
			contributions: user.contributions ?? 0
		}))
		.sort(
			(a, b) =>
				b.contributions - a.contributions || a.login.localeCompare(b.login, 'en')
		);
}

/**
 * Add merged-PR authors that the contributors API missed, e.g. commits made with an email
 * not linked to their GitHub account. A PR-only author counts one per merged PR.
 * @param {ReturnType<typeof normalizeCatalogContributors>} contributors
 * @param {Array<{ merged_at?: string | null, user?: { login?: string, avatar_url?: string, html_url?: string, type?: string } | null }>} pulls
 */
export function addPullRequestAuthors(contributors, pulls) {
	const known = new Set(contributors.map((c) => c.login.toLowerCase()));
	const extra = new Map();
	for (const { merged_at, user } of pulls) {
		if (!merged_at || !isHumanContributor(user) || known.has(user.login.toLowerCase())) continue;
		const entry = extra.get(user.login) ?? { ...user, contributions: 0 };
		entry.contributions += 1;
		extra.set(user.login, entry);
	}
	return normalizeCatalogContributors([...contributors, ...extra.values()]);
}
