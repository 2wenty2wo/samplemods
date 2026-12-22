/** The YAML author label remains the identity; similar names are never merged.
 * @param {string} name
 */
export function makerId(name) {
	return String(name).normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
		.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

/** @param {string} name */
export function makerPath(name) {
	return `/maker/${makerId(name)}/`;
}
