import assert from 'node:assert/strict';
import {
	HEARTS_API_BASE,
	normalizeApiBase,
	sumHeartCounts,
	parseCountsResponse,
	parseBootstrapResponse,
	parseHeartResponse,
	parseRetryAfter,
	heartErrorMessage,
	fetchHeartCounts,
	bootstrapHearts,
	postHeart
} from '../src/lib/hearts.js';

// Live hearts server; must stay https on the samplemods.com site.
assert.equal(HEARTS_API_BASE, 'https://hearts.samplemods.com');
assert.equal(normalizeApiBase(' https://hearts.samplemods.com/// '), 'https://hearts.samplemods.com');
assert.equal(normalizeApiBase(''), '');
assert.equal(normalizeApiBase(null), '');

// sumHeartCounts: sums positive finite counts for the given entry IDs.
assert.equal(sumHeartCounts(['a', 'b', 'missing'], { a: 12, b: 5, other: 99 }), 17);
assert.equal(sumHeartCounts(['a', 'neg', 'nan'], { a: 0, neg: -4, nan: Number.NaN }), 0);
assert.equal(sumHeartCounts([], { a: 10 }), 0);
assert.equal(sumHeartCounts(['a'], null), 0);
assert.equal(sumHeartCounts(null, { a: 10 }), 0);

// parseCountsResponse: accepts valid maps, ignores invalid entries, rejects malformed envelopes.
assert.deepEqual(parseCountsResponse({ counts: { alpha: 12, beta: 0, bad: -1, float: 1.5, str: '3', '': 2 } }), {
	alpha: 12,
	beta: 0
});
for (const bad of [null, undefined, 'str', [], {}, { counts: null }, { counts: [] }]) {
	assert.equal(parseCountsResponse(bad), null);
}

// parseBootstrapResponse: deduplicates non-empty string IDs, rejects non-arrays.
assert.deepEqual(parseBootstrapResponse({ hearted: ['a', 'b', 'a', '', 42, null] }), ['a', 'b']);
for (const bad of [null, {}, { hearted: 'a' }, { hearted: null }]) {
	assert.equal(parseBootstrapResponse(bad), null);
}

// parseHeartResponse: strict validation of { id, hearted, count }.
assert.deepEqual(parseHeartResponse({ id: 'demo', hearted: true, count: 5 }), {
	id: 'demo',
	hearted: true,
	count: 5
});
assert.deepEqual(parseHeartResponse({ id: 'demo', hearted: false, count: 0 }), {
	id: 'demo',
	hearted: false,
	count: 0
});
for (const bad of [
	null,
	{},
	{ id: '', hearted: true, count: 1 },
	{ id: 'demo', hearted: 'yes', count: 1 },
	{ id: 'demo', hearted: true, count: -1 },
	{ id: 'demo', hearted: true, count: 2.5 }
]) {
	assert.equal(parseHeartResponse(bad), null);
}

// parseRetryAfter: seconds and HTTP-date forms.
const now = Date.parse('2026-12-27T12:00:00Z');
assert.equal(parseRetryAfter('15', now), 15_000);
assert.equal(parseRetryAfter('0', now), 0);
assert.equal(parseRetryAfter('Sun, 27 Dec 2026 12:00:30 GMT', now), 30_000);
assert.equal(parseRetryAfter('Sun, 27 Dec 2026 11:59:00 GMT', now), 0);
assert.equal(parseRetryAfter('not-a-date', now), null);
assert.equal(parseRetryAfter(null, now), null);

assert.match(heartErrorMessage({ status: 429, retryAfterMs: 12_200 }), /13 seconds/);
assert.match(heartErrorMessage({ status: 429, retryAfterMs: 1000 }), /1 second\./);
assert.match(heartErrorMessage({ status: 503 }), /temporarily unavailable/i);
assert.match(heartErrorMessage({ status: 0 }), /Could not save/i);

/**
 * Minimal mock Response helper.
 * @param {number} status
 * @param {unknown} body
 * @param {Record<string, string>} [headers]
 */
function mockResponse(status, body, headers = {}) {
	const map = new Map(Object.entries(headers).map(([k, v]) => [k.toLowerCase(), v]));
	return /** @type {Response} */ (/** @type {unknown} */ ({
		ok: status >= 200 && status < 300,
		status,
		headers: { get: (/** @type {string} */ k) => map.get(k.toLowerCase()) ?? null },
		json: async () => body
	}));
}

// fetchHeartCounts: public GET /, fails closed on 503 / network / malformed payload.
{
	/** @type {Array<{ url: string, opts: RequestInit | undefined }>} */
	const calls = [];
	const ok = await fetchHeartCounts('https://hearts.example/', async (url, opts) => {
		calls.push({ url: String(url), opts });
		return mockResponse(200, { counts: { 'am-mod': 14, dfos: 9 } });
	});
	assert.deepEqual(ok, { ok: true, counts: { 'am-mod': 14, dfos: 9 } });
	assert.equal(calls[0].url, 'https://hearts.example/');
	assert.equal(calls[0].opts?.method, 'GET');

	const down = await fetchHeartCounts('https://hearts.example', async () => mockResponse(503, {}));
	assert.deepEqual(down, { ok: false, status: 503, retryAfterMs: null });

	const netErr = await fetchHeartCounts('https://hearts.example', async () => {
		throw new TypeError('offline');
	});
	assert.deepEqual(netErr, { ok: false, status: 0, retryAfterMs: null });

	const emptyBase = await fetchHeartCounts('', async () => {
		throw new Error('should not call fetch when base is empty');
	});
	assert.deepEqual(emptyBase, { ok: false, status: 0, retryAfterMs: null });
}

// bootstrapHearts: POST /?action=bootstrap with credentials: 'include' and body '{}'.
{
	/** @type {Array<{ url: string, opts: RequestInit | undefined }>} */
	const calls = [];
	const res = await bootstrapHearts('https://hearts.example/', async (url, opts) => {
		calls.push({ url: String(url), opts });
		return mockResponse(200, { hearted: ['am-mod'] });
	});
	assert.deepEqual(res, { ok: true, hearted: ['am-mod'] });
	assert.equal(calls[0].url, 'https://hearts.example/?action=bootstrap');
	assert.equal(calls[0].opts?.method, 'POST');
	assert.equal(calls[0].opts?.credentials, 'include');
	assert.equal(calls[0].opts?.body, '{}');
}

// postHeart: POST /?action=heart with credentials: 'include', handles 200, 429 Retry-After, and 503.
{
	/** @type {Array<{ url: string, opts: RequestInit | undefined }>} */
	const calls = [];
	const ok = await postHeart('https://hearts.example', 'am-mod', true, async (url, opts) => {
		calls.push({ url: String(url), opts });
		return mockResponse(200, { id: 'am-mod', hearted: true, count: 15 });
	});
	assert.deepEqual(ok, { ok: true, id: 'am-mod', hearted: true, count: 15 });
	assert.equal(calls[0].url, 'https://hearts.example/?action=heart');
	assert.equal(calls[0].opts?.credentials, 'include');
	assert.deepEqual(JSON.parse(String(calls[0].opts?.body)), { id: 'am-mod', hearted: true });

	const throttled = await postHeart('https://hearts.example', 'am-mod', true, async () =>
		mockResponse(429, { error: 'rate_limited' }, { 'Retry-After': '20' })
	);
	assert.deepEqual(throttled, { ok: false, status: 429, retryAfterMs: 20_000 });

	const unavailable = await postHeart('https://hearts.example', 'am-mod', false, async () =>
		mockResponse(503, { error: 'unavailable' })
	);
	assert.deepEqual(unavailable, { ok: false, status: 503, retryAfterMs: null });
}

console.log('Hearts API parsing and error-handling checks passed.');
