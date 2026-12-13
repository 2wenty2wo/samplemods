import { GITHUB_REPO_RE } from './catalog.js';
import { probe } from './discovery-evidence.js';
import { git } from './publish-repairs.js';

const order = new Intl.Collator('en', { numeric: true });
const identity = name => name.toLowerCase().replace(/[._/-]/g, '');

function parse(tag) {
	const parts = /^([a-z][a-z0-9]*(?:[._-][a-z0-9]+)*[._/-])(v?)((?:0|[1-9]\d{0,8})(?:\.(?:0|[1-9]\d{0,8})){2})$/i.exec(tag);
	return parts && { stem: identity(parts[1]), prefix: parts[1] + parts[2], version: parts[3] };
}

// The build uses publication order, not the API order or the largest version.
function newest(a, b) {
	const aTime = Date.parse(a.published_at);
	const bTime = Date.parse(b.published_at);
	const aValid = Number.isFinite(aTime);
	const bValid = Number.isFinite(bTime);
	if (aValid && bValid) return bTime - aTime;
	if (aValid) return -1;
	if (bValid) return 1;
	return 0;
}

function selected(releases, prefix) {
	return releases.filter(r => r.tag.startsWith(prefix))
		.sort(newest)[0];
}

// startsWith() would also display siblings and previews. Check the whole page,
// then require both the live enrichment window and the cache to select the winner.
function candidate(releases, cached, old, prefix) {
	if (!Array.isArray(releases) || releases.length >= 100) return null;
	const rows = releases.map(r => ({ ...r, tag: r.tag_name }));
	if (new Set(rows.map(r => r.tag)).size !== rows.length) return null;
	const [best] = rows.filter(r => parse(r.tag)?.stem === old.stem).sort(newest);
	if (!best) return null;
	const next = parse(best.tag);
	const channel = next.prefix;
	for (const row of [...rows, ...cached]) {
		if (row.tag.startsWith(prefix)) return null;
		const key = identity(row.tag);
		const sameProduct = key.startsWith(old.stem) && /^v?\d/.test(key.slice(old.stem.length));
		if (!sameProduct && !row.tag.startsWith(channel)) continue;
		const parsed = parse(row.tag);
		if (parsed?.prefix !== channel || row.prerelease !== false || row.draft || !Number.isFinite(Date.parse(row.published_at))) return null;
		if (order.compare(parsed.version, next.version) > 0) return null;
	}
	if (order.compare(next.version, old.version) < 0 || best.draft !== false
		|| selected(rows.slice(0, 10), channel) !== best || selected(cached, channel)?.tag !== best.tag) return null;
	return { best, next };
}

function prior(root, repo, prefix, id) {
	const commits = git(root, 'log', '--first-parent', '-20', '--format=%H', 'HEAD', '--', 'data/github.json');
	for (const commit of commits.split('\n').slice(1)) {
		const snapshot = JSON.parse(git(root, 'show', `${commit}:data/github.json`))[repo];
		if (snapshot?.database_id !== id || snapshot.full_name !== repo) return null;
		const match = selected(snapshot.releases, prefix);
		if (!match) continue;
		const old = parse(match.tag);
		if (!old || match.prerelease !== false || !Number.isFinite(Date.parse(match.published_at))) return null;
		return old.prefix === prefix || old.prefix.replace(/v$/i, '') === prefix ? old : null;
	}
	return null;
}

export async function releaseRepair(root, entry, meta, fetcher = fetch) {
	const { repo, release_prefix: prefix } = entry.record;
	async function get(path) {
		const response = await fetcher(`https://api.github.com/repos/${repo}${path}`, {
			credentials: 'omit', redirect: 'error', signal: AbortSignal.timeout(15000)
		});
		if (!response.ok) throw Error('GitHub lookup failed');
		return response.json();
	}
	try {
		const id = meta.database_id;
		if (!GITHUB_REPO_RE.test(repo) || !Number.isSafeInteger(id) || id <= 0 || meta.full_name !== repo
			|| meta.archived !== false || !prefix || entry.record.downloads || selected(meta.releases, prefix)) return null;
		const old = prior(root, repo, prefix, id);
		if (!old) return null;
		const info = await get('');
		if (info.id !== id || info.full_name !== repo || info.private !== false || info.archived !== false
			|| info.disabled !== false || (info.visibility && info.visibility !== 'public')) return null;
		const match = candidate(await get('/releases?per_page=100'), meta.releases, old, prefix);
		if (!match) return null;
		const { best, next } = match;
		const url = `https://github.com/${repo}/releases/tag/${best.tag}`;
		if (best.html_url !== url) return null;
		const zips = best.assets.filter(a => /\.zip$/i.test(a.name));
		if (zips.length !== 1) return null;
		const [asset] = zips;
		const product = parse(asset.name.replace(/(?:-mpc)?\.zip$/i, ''));
		const download = `https://github.com/${repo}/releases/download/${best.tag}/${asset.name}`;
		if (!/^[\w.-]+$/.test(asset.name) || product?.stem !== old.stem || product.version !== next.version || asset.state !== 'uploaded'
			|| !(asset.size > 0) || asset.browser_download_url !== download || !await probe(download, fetcher)) return null;
		return { prefix: next.prefix, url };
	} catch {
		return null;
	}
}