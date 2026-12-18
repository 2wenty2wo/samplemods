import { createHash } from 'node:crypto';
import { GITHUB_REPO_RE } from './catalog.js';
import { contentsPath, PACKAGE_PATH, packageKey, resolvePackages, STABLE_VERSION as stable } from './downloads.js';
import { downloadZip, readZip } from './plugin-controls.js';

const order = new Intl.Collator('en', { numeric: true });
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
		url: file.browser_download_url, fingerprint: file.digest, releases };
}

async function committed(repo, row, old, get) {
	const base = `https://raw.githubusercontent.com/${repo}/`;
	const ref = old.url.slice(base.length).split('/')[0];
	if (!/^[a-f0-9]{40}$/.test(ref) || old.url !== `${base}${ref}/${row.path.replace('*', old.version)}`) return null;
	const sha = (await get('/commits?per_page=1'))[0]?.sha;
	if (!/^[a-f0-9]{40}$/.test(sha)) return null;
	const [, folder = '', stem, suffix] = PACKAGE_PATH.exec(row.path);
	const files = await get(contentsPath(folder, sha));
	const candidates = files.filter(f => f.name.endsWith(suffix)).map(file => {
		const parts = /^([\w.-]+-[vV]?)([\d.]+)$/.exec(file.name.slice(0, -suffix.length));
		// Keep the version marker distinct from a product name ending in V.
		return parts && parts[1].endsWith(stem.at(-1)) && { prefix: parts[1], version: parts[2], file };
	});
	const best = latest(candidates, stem, old.version);
	if (!best) return null;
	return { updated: { ...row, path: `${folder}${best.prefix}*${suffix}` }, version: best.version,
		url: best.file.download_url, fingerprint: best.file.sha, directories: { [folder]: { files, sha } } };
}

function effects(value) {
	const bundle = Array.isArray(value);
	if (bundle && (value.length < 2 || value.length > 32)) return null;
	const members = new Map();
	for (const plugin of bundle ? value : [value]) {
		if (!plugin?.name?.trim() || members.has(plugin.name)
			|| (bundle && (typeof plugin.version !== 'string' || !stable.test(plugin.version)))) return null;
		members.set(plugin.name, plugin);
	}
	return members;
}

function sameEffects(before, after, version) {
	if (before.size !== after?.size) return false;
	for (const [name, plugin] of after) {
		if (!before.has(name) || !Array.isArray(plugin.architectures) || !plugin.architectures.includes('ARM64')) return false;
		if (after.size === 1 ? plugin.version !== version : order.compare(plugin.version, before.get(name).version) < 0) return false;
	}
	return true;
}

async function identicalZip(url, fetcher, path, fingerprint) {
	const bytes = await downloadZip(url, fetcher);
	if (bytes.subarray(0, 4).toString('latin1') !== 'PK\x03\x04') return false;
	const actual = path
		? createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex')
		: `sha256:${createHash('sha256').update(bytes).digest('hex')}`;
	return actual === fingerprint;
}

export function repairableSelector(row) {
	if (row.url || row.pin_reason) return false;
	return row.path ? PACKAGE_PATH.test(row.path) && !row.release_prefix && !row.asset_pattern
		: Boolean(row.release_prefix && row.asset_pattern?.endsWith('*-mpc.zip'));
}

export async function findReplacement({ repo, number, row, old, baseline, section = 'knob-fx' }, fetcher = fetch, inspect = readZip) {
	async function get(path) {
		const response = await fetcher(`https://api.github.com/repos/${repo}${path}`, {
			credentials: 'omit', redirect: 'error', signal: AbortSignal.timeout(15000)
		});
		if (!response.ok) throw new Error('GitHub lookup failed');
		return response.json();
	}
	try {
		if (!GITHUB_REPO_RE.test(repo) || !Number.isSafeInteger(number) || number <= 0 || !repairableSelector(row)
			|| !old?.url || !stable.test(old.version)) return null;
		const fx = section === 'knob-fx';
		const before = fx && effects(baseline);
		if (fx && !before) return null;
		if (!fx) {
			const format = row.path ? /^[a-f0-9]{40}$/ : /^sha256:[a-f0-9]{64}$/;
			if (!['mods', 'apps', 'plugins', 'games', 'tools'].includes(section) || !format.test(old.fingerprint)) return null;
		}
		const info = await get('');
		if (info.id !== number || info.full_name !== repo || info.private !== false
			|| (info.visibility && info.visibility !== 'public') || info.disabled !== false || info.archived !== false) return null;
		const candidate = row.path ? await committed(repo, row, old, get)
			: released(repo, row, old, await get('/releases?per_page=100'));
		if (!candidate) return null;
		const { updated, url, version, releases, directories } = candidate;
		if (packageKey(updated) === packageKey(row) || url === old.url) return null;
		const resolved = resolvePackages(repo, [updated], {}, releases, directories, () => {})[packageKey(updated)];
		if (!resolved || resolved.url !== url || resolved.version !== version) return null;
		if (fx) {
			if (!sameEffects(before, effects(await inspect(url, fetcher, true)), version)) return null;
		} else {
			if (version !== old.version || (candidate.fingerprint != null && candidate.fingerprint !== old.fingerprint)) return null;
			if (!await identicalZip(url, fetcher, row.path, old.fingerprint)) return null;
		}
		return { row: updated, url, version };
	} catch {
		return null;
	}
}
