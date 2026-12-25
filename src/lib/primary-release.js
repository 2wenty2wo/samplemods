/**
 * History is chronological; the catalog may select an older stable release.
 * @typedef {{ tag?: string, html_url?: string | null }} Release
 * @param {{ repo?: string, repo_unavailable?: boolean, status?: string, latest_release?: Release | null, releases?: Release[] }} mod
 */
export function primaryRelease(mod) {
	const release = mod.latest_release ?? mod.releases?.[0] ?? null;
	if (!release || mod.repo_unavailable || mod.status === 'removed') return { release, url: null };
	const url = release.html_url ?? mod.releases?.find(r => r.tag === release.tag)?.html_url
		?? (mod.repo && release.tag ? `https://github.com/${mod.repo}/releases/tag/${encodeURIComponent(release.tag)}` : null);
	return { release, url };
}
