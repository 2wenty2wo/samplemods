import assert from 'node:assert/strict';
import { normalizeVideos, youtubeVideoId } from './youtube.js';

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

console.log('youtube.test.js passed');
