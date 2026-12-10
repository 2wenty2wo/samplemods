import assert from 'node:assert/strict';
import {
	cachedVideos,
	decodeXmlText,
	matchingVideos,
	mergeVideos,
	newestFirst,
	normalizeVideos,
	normalizeWords,
	normalizeYoutubeWatch,
	titleMatches,
	youtubeVideoId
} from './youtube.js';

const ID = 'dQw4w9WgXcQ';

// Accepted forms resolve to the bare 11-character ID.
for (const url of [
	`https://www.youtube.com/watch?v=${ID}`,
	`https://youtube.com/watch?v=${ID}&t=42s`,
	`https://m.youtube.com/watch?feature=share&v=${ID}`,
	`https://youtu.be/${ID}`,
	`https://youtu.be/${ID}?si=abc123`,
	`https://www.youtube.com/embed/${ID}`,
	`https://www.youtube-nocookie.com/embed/${ID}?rel=0`,
	`https://www.youtube.com/shorts/${ID}`,
	`https://www.youtube.com/live/${ID}`,
	`  https://youtu.be/${ID}  `,
	ID
]) {
	assert.equal(youtubeVideoId(url), ID, `should accept ${url}`);
}

// Anything else is rejected, including lookalike hosts and IDs that could smuggle markup.
for (const bad of [
	`http://www.youtube.com/watch?v=${ID}`,
	`javascript:alert(1)//${ID}`,
	`https://www.youtube.com.evil.example/watch?v=${ID}`,
	`https://evil.example/?https://youtu.be/${ID}`,
	`https://user@youtube.com/watch?v=${ID}`,
	`https://www.youtube.com/watch?v=short`,
	`https://www.youtube.com/watch?v=${ID}x`,
	`https://www.youtube.com/watch`,
	`https://youtu.be/`,
	`https://youtu.be/${ID}/extra`,
	`https://www.youtube.com/embed/${ID}"><script>`,
	`https://www.youtube.com/watch?v=${ID.slice(0, 10)}<`,
	'not a url',
	'',
	null,
	42
]) {
	assert.equal(youtubeVideoId(bad), null, `should reject ${JSON.stringify(bad)}`);
}

// normalizeVideos: missing list is empty, valid items keep their order and get bare IDs.
assert.deepEqual(normalizeVideos(undefined, 'x'), []);
assert.deepEqual(normalizeVideos(null, 'x'), []);
assert.deepEqual(
	normalizeVideos(
		[
			{ title: '  Full walkthrough ', url: `https://youtu.be/${ID}` },
			{ title: 'Short demo', url: 'https://www.youtube.com/shorts/abcdefghijk' }
		],
		'x'
	),
	[
		{ id: ID, title: 'Full walkthrough' },
		{ id: 'abcdefghijk', title: 'Short demo' }
	]
);

const throwsWith = (value, pattern) => {
	assert.throws(() => normalizeVideos(value, 'data/mods/x/mod.yaml'), (error) => {
		assert.match(error.message, /^data\/mods\/x\/mod\.yaml: /);
		assert.match(error.message, pattern);
		return true;
	});
};
throwsWith('https://youtu.be/' + ID, /must be a list/);
throwsWith([{ title: 'No link' }], /videos\[0\] url must be/);
throwsWith([{ title: '', url: `https://youtu.be/${ID}` }], /videos\[0\] needs a title/);
throwsWith([{ url: `https://youtu.be/${ID}` }], /needs a title/);
throwsWith([null], /videos\[0\] must have title and url/);
throwsWith([{ title: 'ok', url: `https://youtu.be/${ID}` }, { title: 'bad', url: 'https://vimeo.com/123' }], /videos\[1\] url must be/);
// The same video under different link forms (or the bare ID) is a duplicate.
throwsWith(
	[
		{ title: 'First', url: `https://youtu.be/${ID}` },
		{ title: 'Other', url: 'https://www.youtube.com/watch?v=abcdefghijk' },
		{ title: 'Again', url: `https://www.youtube.com/watch?v=${ID}&t=5s` }
	],
	/videos\[2\] lists the same video as videos\[0\]/
);
throwsWith([{ title: 'A', url: ID }, { title: 'B', url: `https://www.youtube.com/shorts/${ID}` }], /videos\[1\] lists the same video/);

// ---- youtube_watch: phrase matching ----
assert.equal(normalizeWords('  MP   Selector: Day-One, Update!! '), 'mp selector day one update');
assert.equal(normalizeWords("It's DOOM — ported"), 'it s doom ported');
assert.ok(titleMatches('MP Selector Day One Update', ['mp selector']), 'case-insensitive phrase');
assert.ok(titleMatches('mp-selector: day one', ['MP Selector']), 'punctuation and spacing are normalised');
assert.ok(titleMatches('Finally! The full DOOM game on the MPC Sample!', ['Doom ported', 'DOOM game on']), 'any phrase matches');
assert.ok(titleMatches('Full walkthrough of Doom ported onto the MPC Sample', ['Doom ported']));
assert.ok(!titleMatches('MP Selectors are great', ['MP Selector']), 'no partial-word match at the end');
assert.ok(!titleMatches('Gramp Selector', ['MP Selector']), 'no partial-word match at the start');
assert.ok(!titleMatches('DOOM sounds sample kit for the MPC', ['Doom ported', 'DOOM game on']), 'unrelated title is excluded');
assert.ok(!titleMatches('anything', ['!!!']), 'a phrase with no letters or digits never matches');
assert.ok(!titleMatches('', ['mp selector']));
assert.ok(titleMatches('Desk: new PULSE demo', ['Pulse', 'Desk'], 'all'), 'all phrases may appear in any order');
assert.ok(!titleMatches('Pulse workflow', ['Pulse', 'Desk'], 'all'), 'all matching rejects a missing word');
assert.ok(!titleMatches('Pulse Desktops', ['Pulse', 'Desk'], 'all'), 'all matching keeps whole-word boundaries');
assert.ok(titleMatches('Pulse workflow', ['Pulse', 'Desk']), 'omitted mode still accepts any phrase');
assert.ok(!titleMatches('Anything', [], 'all'), 'empty rules never match');

// ---- youtube_watch: decoding ----
assert.equal(decodeXmlText('Tom &amp; Jerry&#39;s &quot;MPC&quot; &lt;3 &#x1F3B5;'), 'Tom & Jerry\'s "MPC" <3 \u{1F3B5}');
assert.equal(decodeXmlText('&amp;lt;b&amp;gt;'), '&lt;b&gt;', 'entities decode once only');
assert.equal(decodeXmlText('a \n  b\t c'), 'a b c');
assert.equal(decodeXmlText('Play DOOM on MPC Sample\uFFFC! \u200Bnow'), 'Play DOOM on MPC Sample! now', 'object-replacement and zero-width characters are dropped');
assert.equal(decodeXmlText('&#0;&#xD800;&#99999999;'), '&#0;&#xD800;&#99999999;', 'invalid code points are left alone');

// ---- youtube_watch: rule validation ----
const CHANNEL = 'UC3r0pH_hFFBhU8iv73BTQaA';
assert.deepEqual(
	normalizeYoutubeWatch({ channel: ` ${CHANNEL} `, keywords: [' MP Selector '] }, 'x'),
	{ channel: CHANNEL, keywords: ['MP Selector'] }
);
const watchThrows = (rule, pattern) =>
	assert.throws(() => normalizeYoutubeWatch(rule, 'data/tools/x/tool.yaml'), (error) => {
		assert.match(error.message, /^data\/tools\/x\/tool\.yaml: youtube_watch/);
		assert.match(error.message, pattern);
		return true;
	});
watchThrows(null, /must have channel and keywords/);
watchThrows([], /must have channel and keywords/);
watchThrows({ keywords: ['a'] }, /channel must be a YouTube channel ID/);
watchThrows({ channel: '@fomoPhil', keywords: ['a'] }, /channel must be a YouTube channel ID/);
watchThrows({ channel: CHANNEL.slice(1), keywords: ['a'] }, /channel must be a YouTube channel ID/);
watchThrows({ channel: `${CHANNEL}x`, keywords: ['a'] }, /channel must be a YouTube channel ID/);
watchThrows({ channel: CHANNEL }, /keywords must list at least one/);
watchThrows({ channel: CHANNEL, keywords: [] }, /keywords must list at least one/);
watchThrows({ channel: CHANNEL, keywords: ['ok', '  !! '] }, /keywords\[1\] must contain a letter or number/);
watchThrows({ channel: CHANNEL, keywords: [42] }, /keywords\[0\] must contain a letter or number/);
assert.deepEqual(
	normalizeYoutubeWatch({ channel: CHANNEL, keywords: ['Pulse', 'Desk'], match: 'all' }, 'x'),
	{ channel: CHANNEL, keywords: ['Pulse', 'Desk'], match: 'all' }
);
for (const match of ['any', 'ALL', 'some', '', null, false]) {
	watchThrows({ channel: CHANNEL, keywords: ['Pulse'], match }, /match must be "all" when provided/);
}

// ---- youtube_watch: cache → matches → merge ----
const cache = {
	videos: [
		{ id: 'aaaaaaaaaa1', title: 'MP Selector one', published_at: '2026-11-01T00:00:00.000Z' },
		{ id: 'bbbbbbbbbb2', title: 'Unrelated upload', published_at: '2026-12-01T00:00:00.000Z' },
		{ id: 'cccccccccc3', title: 'The MP Selector update', published_at: '2026-12-03T00:00:00.000Z' },
		{ id: 'bad id', title: 'MP Selector bad id', published_at: '2026-12-04T00:00:00.000Z' },
		{ id: 'dddddddddd4', title: '   ', published_at: '2026-12-05T00:00:00.000Z' },
		null
	]
};
assert.deepEqual(cachedVideos(cache).map((v) => v.id), ['aaaaaaaaaa1', 'bbbbbbbbbb2', 'cccccccccc3'], 'malformed cache items are ignored');
assert.deepEqual(cachedVideos(undefined), []);
assert.deepEqual(cachedVideos({ videos: 'nope' }), []);
const matches = matchingVideos({ keywords: ['MP Selector'] }, cache);
assert.deepEqual(matches, [
	{ id: 'cccccccccc3', title: 'The MP Selector update' },
	{ id: 'aaaaaaaaaa1', title: 'MP Selector one' }
], 'matches are newest first');
assert.deepEqual(matchingVideos({ keywords: ['nothing'] }, cache), []);
assert.deepEqual(matchingVideos({ keywords: ['MP Selector'] }, undefined), []);
assert.deepEqual(
	mergeVideos(
		[{ id: 'aaaaaaaaaa1', title: 'Manual title wins' }, { id: 'zzzzzzzzzz9', title: 'Manual only' }],
		matches
	),
	[
		{ id: 'aaaaaaaaaa1', title: 'Manual title wins' },
		{ id: 'zzzzzzzzzz9', title: 'Manual only' },
		{ id: 'cccccccccc3', title: 'The MP Selector update' }
	],
	'manual videos keep order and titles; duplicates are dropped; automatic ones follow'
);
assert.deepEqual(mergeVideos([], []), []);

// Manual and automatic videos share dates; missing/invalid dates and equal dates keep input order.
{
	const manual = [
		{ id: 'zzzzzzzzzz9', title: 'Undated first' },
		{ id: 'aaaaaaaaaa1', title: 'Manual title wins' },
		{ id: 'yyyyyyyyyy8', title: 'Undated second' },
		{ id: 'xxxxxxxxxx7', title: 'Manual dated' }
	];
	const state = {
		[`youtube:${CHANNEL}`]: cache,
		'youtube-video:zzzzzzzzzz9': { published_at: 42 },
		'youtube-video:xxxxxxxxxx7': { published_at: '2026-12-02T00:00:00Z' },
		'youtube-video:yyyyyyyyyy8': { published_at: 'not a date' },
		'youtube-video:aaaaaaaaaa1': { published_at: '2026-12-09' }
	};
	assert.deepEqual(mergeVideos(manual, matches, state), [
		{ id: 'cccccccccc3', title: 'The MP Selector update' },
		{ id: 'xxxxxxxxxx7', title: 'Manual dated' },
		{ id: 'aaaaaaaaaa1', title: 'Manual title wins' },
		{ id: 'zzzzzzzzzz9', title: 'Undated first' },
		{ id: 'yyyyyyyyyy8', title: 'Undated second' }
	]);
	const equalDates = {
		'youtube-video:zzzzzzzzzz9': { published_at: '2026-12-02T00:00:00Z' },
		'youtube-video:aaaaaaaaaa1': { published_at: '2026-12-02T00:00:00Z' }
	};
	assert.deepEqual(mergeVideos(manual.slice(0, 2), [], equalDates), manual.slice(0, 2));
	assert.deepEqual(manual.map((v) => v.id), ['zzzzzzzzzz9', 'aaaaaaaaaa1', 'yyyyyyyyyy8', 'xxxxxxxxxx7'], 'inputs are not reordered');
}

// Duplicate IDs never reach the page (it keys its list by video ID).
const dupCache = {
	videos: [
		{ id: 'aaaaaaaaaa1', title: 'MP Selector first listing', published_at: '2026-12-02T00:00:00.000Z' },
		{ id: 'aaaaaaaaaa1', title: 'MP Selector second listing', published_at: '2026-12-01T00:00:00.000Z' },
		{ id: 'cccccccccc3', title: 'MP Selector other', published_at: '2026-12-03T00:00:00.000Z' }
	]
};
assert.deepEqual(cachedVideos(dupCache).map((v) => v.id), ['aaaaaaaaaa1', 'cccccccccc3'], 'cache duplicates collapse to the first listing');
assert.deepEqual(
	matchingVideos({ keywords: ['MP Selector'] }, dupCache),
	[{ id: 'cccccccccc3', title: 'MP Selector other' }, { id: 'aaaaaaaaaa1', title: 'MP Selector first listing' }]
);
assert.deepEqual(
	mergeVideos(
		[{ id: 'zzzzzzzzzz9', title: 'Manual' }],
		[{ id: 'aaaaaaaaaa1', title: 'A' }, { id: 'aaaaaaaaaa1', title: 'A again' }, { id: 'zzzzzzzzzz9', title: 'Z again' }]
	),
	[{ id: 'zzzzzzzzzz9', title: 'Manual' }, { id: 'aaaaaaaaaa1', title: 'A' }],
	'duplicates inside the automatic list and against manual videos are dropped'
);

// Valid publication dates sort ahead of missing or invalid ones, whichever operand comes first.
{
	const dated = { id: 'bbbbbbbbbb2', published_at: '2026-12-01T00:00:00.000Z' };
	const missing = { id: 'aaaaaaaaaa1', published_at: null };
	const invalid = { id: 'cccccccccc3', published_at: 'not a date' };
	for (const undated of [missing, invalid]) {
		assert.equal(newestFirst(dated, undated), -1, 'dated before undated');
		assert.equal(newestFirst(undated, dated), 1, 'undated after dated');
		assert.deepEqual([undated, dated].sort(newestFirst), [dated, undated]);
		assert.deepEqual([dated, undated].sort(newestFirst), [dated, undated]);
	}
	// Undated videos fall back to ID order among themselves.
	assert.deepEqual([invalid, missing].sort(newestFirst), [missing, invalid]);
}

console.log('youtube.test.js passed');
