// The reviewed URL doubles as a cold-start fallback and an exact filename template.
const order = new Intl.Collator('en', { numeric: true });
const stable = /^(?:0|[1-9]\d{0,8})(?:\.(?:0|[1-9]\d{0,8})){2}$/;

export function packageRule(repo, url) {
	const raw = `https://raw.githubusercontent.com/${repo}/`;
	const dir = `${raw}main/downloads/`;
	if (url.startsWith(dir)) {
		const match = /^([\w.-]+-)([\d.]+)-mpc\.zip$/.exec(url.slice(dir.length));
		return match && stable.test(match[2]) ? { raw, prefix: match[1], floor: match[2] } : null;
	}
	const base = `https://github.com/${repo}/releases/download/`;
	if (!url.startsWith(base)) return null;
	const match = /^([\w.-]+-v)([\d.]+)\/([\w.-]+-)\2-mpc\.zip$/.exec(url.slice(base.length));
	if (!match || !stable.test(match[2])) return null;
	const [, tag, floor, prefix] = match;
	return { base, tag, floor, prefix };
}

function select(rule, releases) {
	const versions = releases.filter(r => !r.draft && !r.prerelease && r.tag_name.startsWith(rule.tag))
		.map(r => ({ version: r.tag_name.slice(rule.tag.length), assets: r.assets }))
		.filter(r => stable.test(r.version)).sort((a, b) => order.compare(b.version, a.version));
	if (!versions.length) return null;
	const { version, assets } = versions[0];
	const name = `${rule.prefix}${version}-mpc.zip`;
	const url = `${rule.base}${rule.tag}${version}/${name}`;
	if (!Array.isArray(assets)) return null;
	const matches = assets.filter(a => a.name === name && a.state === 'uploaded' && a.size > 0 && a.browser_download_url === url);
	return matches.length === 1 ? { version, url } : null;
}

function selectFile(rule, { files = [], sha } = {}) {
	if (!/^[a-f0-9]{40}$/.test(sha) || files.length >= 1000) return null;
	const suffix = '-mpc.zip';
	const candidates = files.filter(f => f.name.startsWith(rule.prefix) && f.name.endsWith(suffix))
		.map(file => ({ file, version: file.name.slice(rule.prefix.length, -suffix.length) }))
		.filter(f => stable.test(f.version)).sort((a, b) => order.compare(b.version, a.version));
	if (!candidates.length || candidates[0].version === candidates[1]?.version) return null;
	const { file, version } = candidates[0];
	const url = `${rule.raw}${sha}/downloads/${file.name}`;
	return file.type === 'file' && file.size > 0 && file.download_url === url ? { version, url } : null;
}

export function resolvePackages(repo, rows, previous, releases, directory, warn = console.warn) {
	const packages = {};
	for (const { label, url } of rows) {
		const rule = packageRule(repo, url);
		if (!rule) throw new Error(`Invalid automatic download for ${repo}`);
		const old = previous?.[url] ?? { version: rule.floor, url };
		const next = rule.raw ? selectFile(rule, directory) : select(rule, releases);
		if (next && order.compare(next.version, old.version) >= 0) packages[url] = next;
		else {
			packages[url] = { ...old, held: true };
			warn(`::warning::${repo}: ${label.replace(/[\r\n%]/g, ' ')} — no verified update; retaining ${old.version}`);
		}
	}
	return packages;
}
