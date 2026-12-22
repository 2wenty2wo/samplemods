import { resolve } from '$app/paths';

/**
 * Prefix a site pathname with the base path. Accepts '/maker/x/' or 'maker/x/',
 * and keeps any query or hash ('/?section=mod').
 * @param {string} pathname
 */
export function withBase(pathname) {
	return resolve(String(pathname).replace(/^\/+/, ''));
}

/** The base path with no trailing slash: '' when the site is served from the root. */
export function basePath() {
	return resolve('').replace(/\/$/, '');
}
