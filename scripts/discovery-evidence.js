export const INCOMPATIBLE = 'Waiting — MPC Sample incompatibility stated';
export const RESEARCH = 'Waiting — likely unrelated research';

function prose(text) {
	return text.replace(/```[\s\S]*?(?:```|$)|<!--[\s\S]*?(?:-->|$)/g, '\n');
}

// A reason to keep watching, never a dismissal. Mixed statements need review.
function exclusion(line) {
	if (line.match(/\bmpc sample\b/gi).length !== 1) return false;
	return /(?:^|[.;!] )(?:the )?(?:akai )?mpc sample (?:is (?:not supported|unsupported|incompatible)|does not load instruments)[.!]?$/i.test(line)
		|| /(?:^|[.;!] )(?:it does not run on|incompatible with) (?:the )?(?:akai )?mpc sample[.!]?$/i.test(line)
		|| /^mpc sample: (?:it loads, but )?(?:its |the )?small screen is not supported[.:!]/i.test(line);
}

const unstable = /(?:^|[-_.])(?:alpha|beta|rc|nightly|preview)\d*(?:[-_.]|$)/i;

function committedZip(file) {
	if (file?.type !== 'blob' || !['100644', '100755'].includes(file.mode) ||
		!Number.isSafeInteger(file.size) || file.size < 4 || typeof file.path !== 'string') return false;
	const parts = file.path.split('/');
	const name = parts.pop();
	return parts.every(part => /^[\w-][\w.-]*$/.test(part)) && !unstable.test(name) && deviceZipName(name);
}

export async function assess(repo, get, fetchImpl = globalThis.fetch) {
	if (!/^[a-z0-9-]+\/[\w-][\w.-]*$/i.test(repo)) return 'Waiting — invalid repository';
	const doc = await get(`repos/${repo}/readme`);
	const release = await get(`repos/${repo}/releases/latest`);
	const readme = doc?.encoding === 'base64' && typeof doc.content === 'string'
		? Buffer.from(doc.content, 'base64').toString('utf8') : '';
	const documents = [readme, release?.body ?? ''];
	const text = documents.map(prose).join('\n').replaceAll('**', '');
	const research = /\b(?:model predictive control|tube mpc|parametric qps?|massively parallel algorithms|federated learning|secure multi-party computation)\b/i;
	if (research.test(text) && !/\b(?:akai|mpc[-_ ]sample|knob fx|midi|vst2?|music|audio|sampler)\b/i.test(text)) {
		return RESEARCH;
	}
	const mentions = text.split(/\r?\n/)
		.filter(line => /\bmpc sample\b/i.test(line) && !/^\s*>/.test(line))
		.map(line => line.trim().replace(/^[-*] +/, ''));
	if (mentions.length && mentions.every(exclusion)) return INCOMPATIBLE;
	if (release === null && mentions.length) {
		const listing = await get(`repos/${repo}/git/trees/HEAD?recursive=1`);
		if (listing?.truncated !== false || !Array.isArray(listing.tree)) return 'Waiting — evidence unavailable';
		if (listing.tree.some(committedZip)) {
			return 'Waiting — committed MPC ZIP found, review package and support';
		}
	}
	if (release?.draft !== false || release.prerelease !== false) return 'Waiting — no stable release';
	if (!sampleClaims(documents, repo.split('/')[1]).length) return 'Waiting — MPC Sample support unclear';
	const url = deviceZip(repo, release);
	if (!url) return 'Waiting — no unambiguous MPC ZIP';
	return await probe(url, fetchImpl)
		? 'Ready — MPC Sample support and ZIP signature confirmed'
		: 'Waiting — ZIP signature not confirmed';
}

export async function probe(url, fetchImpl) {
	const options = {
		credentials: 'omit', redirect: 'manual', headers: { Range: 'bytes=0-3' },
		signal: AbortSignal.timeout(5000)
	};
	let response = await fetchImpl(url, options);
	if ([301, 302, 303, 307, 308].includes(response.status)) {
		await response.body?.cancel();
		const target = URL.parse(response.headers.get('location'));
		if (target?.protocol !== 'https:' || target.host !== 'release-assets.githubusercontent.com' || target.username || target.password) return false;
		response = await fetchImpl(target.href, options);
	}
	const { status } = response;
	if (![200, 206].includes(status) || !response.body) {
		await response.body?.cancel();
		if (status >= 500 || [403, 408, 429].includes(status)) throw new Error(`ZIP probe HTTP ${status}`);
		return false;
	}
	const reader = response.body.getReader();
	const signature = [80, 75, 3, 4];
	let offset = 0;
	try {
		while (true) {
			const { done, value } = await reader.read();
			if (done) return false;
			for (const byte of value) {
				if (byte !== signature[offset++]) return false;
				if (offset === signature.length) return true;
			}
		}
	} finally {
		await reader.cancel();
	}
}

// Require a direct statement, not a keyword inside a quote, credit or comparison.
export function sampleClaims(documents, project, extraClaim = () => false, vetoText = line => line) {
	const statement = /^(?:this (?:plugin|app|mod|tool|release) |it )?(?:supports|adds support for|runs on|works on|(?:is )?(?:compatible with|tested on|(?:built|made|designed) for))$/i;
	const product = /^(?:an? )?(?:synth|plugin|app|mod|knob fx|effect|instrument) for$/i;
	const claims = [];
	for (const [index, text] of documents.entries()) {
		let excluded = false;
		for (const raw of prose(text).split('\n')) {
			const line = raw.replaceAll('**', '').trim().replace(/^(?:#{1,6}|[-*])\s+/, '');
			const heading = /^#/.test(raw.trim());
			if (heading) excluded = false;
			if (/^(?:credits|thanks|acknowledgements?|acknowledgments?|warnings?|roadmap|todo|references|fork(?:ed)?)\b/i.test(line)) excluded = true;
			if (!/\bmpc sample\b/i.test(line)) continue;
			const check = vetoText(line);
			if (/\b(?:not|never|no|unsupported|incompatible|untested|warning|cannot|doesn't|planned|might|may)\b|\?/i.test(check)) return [];
			if (/\b(?:drop(?:s|ped|ping)?|remov(?:es?|ed|ing|al)|withdraw(?:s|n|ing|al)?|withdrew|discontinu(?:es?|ed|ing|ation)|end(?:s|ed|ing)?|deprecat(?:es?|ed|ing|ion)|revok(?:es?|ed|ing)|revocation)\b/i.test(check)) return [];
			if (excluded) continue;
			const prefix = line.match(/^(.+?) (?:the )?(?:akai )?mpc sample[.!]?$/i)?.[1];
			const subject = line.match(/^([\w.-]+) (?:also )?runs on (?:the )?(?:akai )?mpc sample as (?:a )?knob fx[.!]/i)?.[1];
			if (extraClaim(line, index, heading) || subject?.toLowerCase() === project.toLowerCase() ||
				/^an? (?:[\w-]+ ){0,3}effect for (?:the )?(?:akai )?mpc sample \(as a knob fx\)(?: and |[.!]|$)/i.test(line) ||
				statement.test(prefix) || product.test(prefix) ||
				/^(?:the )?(?:akai )?mpc sample(?: is|:) supported[.!]?$/i.test(line)) claims.push({ line, index, heading });
		}
	}
	return claims;
}

function deviceZipName(name, allowSdk = false, aarch64 = false) {
	const desktop = /(?:desktop|source|src|macos|darwin|osx|windows|linux|x64|x86|amd64|intel|vst|standalone|(?:^|[-_.])(?:mac|win)\d*(?:[-_.]|$))/i;
	const target = aarch64 ? /-mpc-aarch64\.zip$/i : /(?:^|[-_.])mpc(?:[-_.]?sample)?(?:[-_.]v\d+(?:\.\d+)*)?\.zip$/i;
	return /^[\w-][\w.-]*\.zip$/i.test(name) && !desktop.test(name) &&
		(target.test(name) || (allowSdk && !aarch64 && /-mpc-sdk\.zip$/i.test(name)));
}

export function deviceZip(repo, { tag_name: tag, assets }, { allowSdk = false, aarch64 = false } = {}) {
	if (!Array.isArray(assets) || typeof tag !== 'string' || !/^[\w-][\w.-]*$/.test(tag)) return;
	const matches = assets.filter(a => deviceZipName(a?.name, allowSdk, aarch64));
	if (matches.length !== 1 || unstable.test(tag)) return;
	const [file] = matches;
	if (file.state !== 'uploaded' || !Number.isSafeInteger(file.size) || file.size < 4 || unstable.test(file.name)) return;
	const url = file.browser_download_url;
	const canonical = /^https:\/\/github\.com\/([\w-]+\/[\w.-]+)\//.exec(url)?.[1];
	if (canonical?.toLowerCase() === repo.toLowerCase() &&
		url === `https://github.com/${canonical}/releases/download/${tag}/${file.name}`) return url;
}
