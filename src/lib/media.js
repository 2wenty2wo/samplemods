import { withBase } from '#lib/site-paths.js';

/** @param {string | null | undefined} rel */
export function assetUrl(rel) {
	if (!rel) return null;
	if (/^https?:\/\//i.test(rel)) return rel;
	return withBase(String(rel));
}
