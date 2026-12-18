const order = new Intl.Collator('en', { numeric: true });
export const STABLE_VERSION = /^(?:0|[1-9]\d{0,8})(?:\.(?:0|[1-9]\d{0,8})){2}$/;

export const ASSET_PATTERN = /^(?:[\w.-]*\*-mpc|[a-zA-Z0-9][\w.-]*-\*-akai-vst2)\.zip$/;

export function packageKey(row) {
	return row.path ?? `${row.release_prefix}:${row.asset_pattern}`;
}

function select(repo, { release_prefix: tag, asset_pattern }, releases) {
	const versions = releases.filter(r => !r.draft && !r.prerelease && r.tag_name.startsWith(tag))
		.map(r => ({ version: r.tag_name.slice(tag.length), assets: r.assets }))
		.filter(r => STABLE_VERSION.test(r.version)).sort((a, b) => order.compare(b.version, a.version));
	if (!versions.length) return null;
	const { version, assets } = versions[0];
	if (!Array.isArray(assets)) return null;
	if (!ASSET_PATTERN.test(asset_pattern)) return null;
	const [prefix, suffix] = asset_pattern.split('*');
	const matches = suffix === '-akai-vst2.zip'
		? assets.filter(a => a.name === prefix + version + suffix)
		: assets.filter(a => /^[\w.-]+-mpc\.zip$/.test(a.name) && a.name.startsWith(prefix)
			&& a.name.slice(prefix.length).endsWith(suffix));
	if (matches.length !== 1) return null;
	const [asset] = matches;
	const url = `https://github.com/${repo}/releases/download/${tag}${version}/${asset.name}`;
	return asset.state === 'uploaded' && asset.size > 0 && asset.browser_download_url === url
		? { version, url, fingerprint: asset.digest || `${asset.id}:${asset.updated_at}` } : null;
}

export const PACKAGE_PATH = /^(downloads\/)?([\w.-]+-[vV]?)\*((?:-[\w-]+)?\.zip)$/;

export function contentsPath(folder, sha) {
	return `/contents${folder ? '/downloads' : ''}?ref=${sha}`;
}

function selectFile(repo, path, directories) {
	const match = PACKAGE_PATH.exec(path);
	if (!match) return null;
	const [, folder = '', prefix, suffix] = match;
	const { files = [], sha } = directories?.[folder] ?? {};
	if (!/^[a-f0-9]{40}$/.test(sha) || files.length >= 1000) return null;
	const candidates = files.filter(f => f.name.startsWith(prefix) && f.name.endsWith(suffix))
		.map(file => ({ file, version: file.name.slice(prefix.length, -suffix.length) }))
		.filter(f => STABLE_VERSION.test(f.version)).sort((a, b) => order.compare(b.version, a.version));
	if (!candidates.length || candidates[0].version === candidates[1]?.version) return null;
	const { file, version } = candidates[0];
	const url = `https://raw.githubusercontent.com/${repo}/${sha}/${folder}${file.name}`;
	return file.type === 'file' && file.size > 0 && file.download_url === url ? { version, url, fingerprint: file.sha } : null;
}

export function resolvePackages(repo, rows, previous, releases, directories, warn = console.warn) {
	const packages = {};
	for (const row of rows) {
		const key = packageKey(row);
		const old = previous?.[key];
		const next = row.path ? selectFile(repo, row.path, directories) : select(repo, row, releases);
		if (next && (!old || order.compare(next.version, old.version) >= 0)) packages[key] = next;
		else {
			if (old) packages[key] = { ...old, held: true };
			warn(`::warning::${repo}: ${key} — no verified update; ${old ? `retaining ${old.version}` : 'button omitted'}`);
		}
	}
	return packages;
}
