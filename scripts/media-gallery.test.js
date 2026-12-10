import assert from 'node:assert/strict';
import { MEDIA_TILE_LIMIT, partitionMediaTiles } from '../src/lib/media-gallery.js';

assert.equal(MEDIA_TILE_LIMIT, 3);

// Empty and <=3 lists never collapse.
for (const items of [[], ['a'], ['a', 'b'], ['a', 'b', 'c']]) {
	const split = partitionMediaTiles(items, false);
	assert.deepEqual(split.visible, items);
	assert.deepEqual(split.hidden, []);
	assert.deepEqual(split.collage, []);
	assert.equal(split.collapsed, false);
	assert.equal(split.canCollapse, false);
}

// 4 items -> 2 visible + "+2" mosaic of 2 hidden thumbs.
const four = partitionMediaTiles(['a', 'b', 'c', 'd'], false);
assert.deepEqual(four.visible, ['a', 'b']);
assert.deepEqual(four.hidden, ['c', 'd']);
assert.deepEqual(four.collage, ['c', 'd']);
assert.equal(four.collapsed, true);
assert.equal(four.canCollapse, true);

// 7 items -> 2 visible + "+5" mosaic capped at 4 thumbnails (2x2).
const seven = partitionMediaTiles(['a', 'b', 'c', 'd', 'e', 'f', 'g'], false);
assert.deepEqual(seven.visible, ['a', 'b']);
assert.deepEqual(seven.hidden, ['c', 'd', 'e', 'f', 'g']);
assert.deepEqual(seven.collage, ['c', 'd', 'e', 'f']);
assert.equal(seven.collapsed, true);
assert.equal(seven.canCollapse, true);

// Expanded -> all items visible, canCollapse remains true for "Show less".
const expanded = partitionMediaTiles(['a', 'b', 'c', 'd', 'e', 'f', 'g'], true);
assert.deepEqual(expanded.visible, ['a', 'b', 'c', 'd', 'e', 'f', 'g']);
assert.deepEqual(expanded.hidden, []);
assert.deepEqual(expanded.collage, []);
assert.equal(expanded.collapsed, false);
assert.equal(expanded.canCollapse, true);

console.log('Media gallery checks passed: <=3 uncollapsed, >3 splits into 2 + "+N" mosaic, expand keeps Show less.');
