/**
 * Display label for a release: keep tags that already look like versions;
 * otherwise use a versioned title/name or the rolling tag.
 *
 * @param {string | null | undefined} tag
 * @param {string | null | undefined} name
 * @param {Record<string, string>} [firmwareByTag] Exact tag to required firmware build.
 * @returns {string}
 */
export function releaseDisplayLabel(tag, name, firmwareByTag) {
	const t = String(tag ?? '').trim();
	const n = String(name ?? '').trim();
	const label = !/\d/.test(t) && /\bv\d+\b|\b\d+\.\d+\b/i.test(n) ? n : t || n;
	if (!tag || !firmwareByTag || !Object.hasOwn(firmwareByTag, tag)) return label;
	const line = firmwareByTag[tag].split('.').slice(0, 2).join('.');
	return `${label} · FW ${line} only`;
}
