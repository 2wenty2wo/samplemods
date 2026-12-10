/**
 * Display label for a release: keep tags that already look like versions;
 * otherwise use a versioned title/name or the rolling tag.
 *
 * @param {string | null | undefined} tag
 * @param {string | null | undefined} name
 * @returns {string}
 */
export function releaseDisplayLabel(tag, name) {
	const t = String(tag ?? '').trim();
	const n = String(name ?? '').trim();
	if (/\d/.test(t)) return t || n;
	if (/\bv\d+\b|\b\d+\.\d+\b/i.test(n)) return n;
	return t || n;
}
