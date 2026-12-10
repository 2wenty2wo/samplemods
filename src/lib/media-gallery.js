/** Max tiles shown in a sidebar gallery before collapsing overflow into a "+N" mosaic tile. */
export const MEDIA_TILE_LIMIT = 3;

/**
 * Split a gallery list into visible tiles and hidden overflow tiles.
 * - Up to `limit` items: all visible, none collapsed.
 * - More than `limit` items (when collapsed): `limit - 1` visible tiles plus one "+N" mosaic tile
 *   representing `hidden` (up to 4 thumbnails in `collage`).
 * - When expanded: all items visible, `canCollapse` stays true so callers can offer "Show less".
 * @template T
 * @param {T[]} items
 * @param {boolean} [expanded]
 * @param {number} [limit]
 * @returns {{ visible: T[], hidden: T[], collage: T[], collapsed: boolean, canCollapse: boolean }}
 */
export function partitionMediaTiles(items, expanded = false, limit = MEDIA_TILE_LIMIT) {
	const list = Array.isArray(items) ? items : [];
	const canCollapse = list.length > limit;
	if (!canCollapse || expanded) {
		return { visible: list, hidden: [], collage: [], collapsed: false, canCollapse };
	}
	const keep = Math.max(0, limit - 1);
	const hidden = list.slice(keep);
	return {
		visible: list.slice(0, keep),
		hidden,
		collage: hidden.slice(0, 4),
		collapsed: true,
		canCollapse: true
	};
}
