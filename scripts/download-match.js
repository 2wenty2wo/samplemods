import { GITHUB_REPO_RE } from './catalog.js';
import { packageKey, resolvePackages } from './downloads.js';
import { readZip } from './plugin-controls.js';

const order = new Intl.Collator('en', { numeric: true });
const stable = /^(?:0|[1-9]\d{0,8})(?:\.(?:0|[1-9]\d{0,8})){2}$/;
const identity = prefix => prefix.toLowerCase().replace(/[._-]/g, '');

// Compare whole stems, not substrings. Never pick between competing channels.
function latest(items, stem, minimum, normalize = identity) {
	const matches = items.filter(item => item && normalize(item.prefix) === normalize(stem)
		&& stable.test(item.version) && order.compare(item.version, minimum) >= 0);
	if (new Set(matches.map(item => item.prefix)).size !== 1) return null;
	matches.sort((a, b) => order.compare(b.version, a.version));
	return matches[0].version === matches[1]?.version ? null : matches[0];
}

function zip(file) {
	const parts = /^([\w.-]+[-_])([\d.]+)-mpc\.zip$/.exec(file.name);
	return parts && { prefix: parts[1], version: parts[2], file };
}

function released(repo, row, old, releases) {
	if (!Array.isArray(releases) || releases.length > 100) return null;
	const tags = releases.filter(r => !r.draft && !r.prerelease).map(r => {
		const parts = /^([\w.-]*?[._-]v?|v)([\d.]+)$/i.exec(r.tag_name);
		return parts && { prefix: parts[1], version: parts[2], assets: r.assets };
	});
	const best = latest(tags, row.release_prefix, old.version, p => identity(p.replace(/v$/i, '')));
	if (!best || !Array.isArray(best.assets)) return null;
	const base = `https://github.com/${repo}/releases/download/${row.release_prefix}${old.version}/`;
	if (!old.url.startsWith(base)) return null;
	const prior = zip({ name: old.url.slice(base.length) });
	const literal = row.asset_pattern.split('*')[0];
	if (!prior || prior.version !== old.version || !prior.prefix.startsWith(literal)) return null;
	const matches = best.assets.map(zip).filter(a => a && identity(a.prefix) === identity(prior.prefix));
	if (matches.length !== 1 || matches[0].version !== best.version) return null;
	const [{ prefix, file }] = matches;
	if (!prefix.startsWith(literal) && best.assets.some(a => a.name.startsWith(literal) && a.name.endsWith('-mpc.zip'))) return null;
	const asset_pattern = prefix.startsWith(literal) ? row.asset_pattern : `${prefix}*-mpc.zip`;
	return { updated: { ...row, release_prefix: best.prefix, asset_pattern }, version: best.version,
		url: file.browser_download_url, releases };
}

async function committed(repo, row, old, get) {
	const base = `https://raw.githubusercontent.com/${repo}/`;
	const ref = old.url.slice(base.length).split('/')[0];
	if (!/^[a-f0-9]{40}$/.test(ref) || old.url !== `${base}${ref}/${row.path.replace('*', old.version)}`) return null;
	const sha = (await get('/commits?per_page=1'))[0]?.sha;
	if (!/^[a-f0-9]{40}$/.test(sha)) return null;
	const files = await get(`/contents/downloads?ref=${sha}`);
	const stem = /^downloads\/([\w.-]+-)\*-mpc\.zip$/.exec(row.path)?.[1];
	const best = latest(files.map(zip).filter(item => item?.prefix.endsWith('-')), stem, old.version);
	if (!best) return null;
	return { updated: { ...row, path: `downloads/${best.prefix}*-mpc.zip` }, version: best.version,
		url: best.file.download_url, directory: { files, sha } };
}

export async function findReplacement({ repo, number, row, old, baseline }, fetcher = fetch, inspect = readZip) {
	async function get(path) {
		const response = await fetcher(`https://api.github.com/repos/${repo}${path}`, {
			redirect: 'error', signal: AbortSignal.timeout(15000)
		});
		if (!response.ok) throw new Error('GitHub lookup failed');
		return response.json();
	}
	try {
		if (!GITHUB_REPO_RE.test(repo) || !Number.isSafeInteger(number) || number <= 0 || row.url
			|| (row.path ? row.release_prefix || row.asset_pattern : !row.release_prefix || !row.asset_pattern)
			|| !old?.url || !stable.test(old.version) || !baseline?.name?.trim() || Array.isArray(baseline)) return null;
		const info = await get('');
		if (info.id !== number || info.full_name !== repo || info.private !== false
			|| (info.visibility && info.visibility !== 'public') || info.disabled !== false || info.archived !== false) return null;
		const candidate = row.path ? await committed(repo, row, old, get)
			: released(repo, row, old, await get('/releases?per_page=100'));
		if (!candidate) return null;
		const { updated, url, version, releases, directory } = candidate;
		if (packageKey(updated) === packageKey(row) || url === old.url) return null;
		const resolved = resolvePackages(repo, [updated], {}, releases, directory, () => {})[packageKey(updated)];
		if (!resolved || resolved.url !== url || resolved.version !== version) return null;
		const plugin = await inspect(url, fetcher, true);
		if (Array.isArray(plugin) || plugin?.name !== baseline.name || plugin.version !== version
			|| !Array.isArray(plugin.architectures) || !plugin.architectures.includes('ARM64')) return null;
		return { row: updated, url, version };
	} catch {
		return null;
	}
}
