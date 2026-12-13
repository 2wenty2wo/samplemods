import { GITHUB_REPO_RE } from './catalog.js';
import { packageKey } from './downloads.js';

function supported(value, repo) {
	const url = URL.parse(value);
	if (!url || url.href !== value || url.username || url.password || url.search || url.hash) return false;
	const [, owner, name, ...parts] = url.pathname.split('/');
	const target = `${owner}/${name}`;
	if (!GITHUB_REPO_RE.test(target)) return false;
	if (url.origin === 'https://raw.githubusercontent.com') {
		return target.toLowerCase() === repo?.toLowerCase() && parts.length >= 2 && parts.every(Boolean);
	}
	// Fixed buttons can point to a separate firmware variant's release page.
	return url.origin === 'https://github.com'
		&& /^releases(?:\/latest|\/tag\/[^/]+|\/(?:download\/[^/]+|latest\/download)\/[^/]+)?\/?$/.test(parts.join('/'));
}

export function downloadUrls(record, metadata) {
	if (['removed', 'archived'].includes(record.status)) return [];
	return (record.downloads ?? []).map(row => row.url ?? metadata?.packages?.[packageKey(row)]?.url)
		.filter(url => supported(url, record.repo));
}

export async function checkDownloads(entries, github, previous = {}, fetcher = fetch, day = Math.floor(Date.now() / 86400000)) {
	const urls = [...new Set(entries.flatMap(({ record }) => downloadUrls(record, github[record.repo])))];
	const failures = {};
	for (const url of urls) {
		if ([1, 2].includes(previous[url])) failures[url] = previous[url];
	}
	const limit = 12;
	for (let i = 0; i < Math.min(limit, urls.length); i++) {
		const url = urls[(day * limit + i) % urls.length];
		try {
			const options = { redirect: 'manual', credentials: 'omit', signal: AbortSignal.timeout(8000), headers: { Range: 'bytes=0-3' } };
			let response = await fetcher(url, options);
			if ([301, 302, 303, 307, 308].includes(response.status)) {
				await response.body?.cancel();
				const next = URL.parse(response.headers.get('location'), url);
				if (!next || next.username || next.password) continue;
				if (next.origin !== 'https://release-assets.githubusercontent.com' && !supported(next.href)) continue;
				response = await fetcher(next.href, options);
			}
			const { status, body } = response;
			if (status === 404 || status === 410) failures[url] = failures[url] ? 2 : 1;
			else if (status >= 200 && status < 300) delete failures[url];
			await body?.cancel();
		} catch {
			// A failed request supplies no evidence of a missing file.
		}
	}
	return failures;
}
