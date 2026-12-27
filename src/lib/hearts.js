/**
 * Base URL for the hearts API (for example 'https://hearts.samplemods.com').
 * Leave empty until the backend is live so the site stays completely unchanged.
 */
export const HEARTS_API_BASE = 'https://hearts.samplemods.com';

/** @param {string | null | undefined} base */
export function normalizeApiBase(base) {
	return String(base ?? '').trim().replace(/\/+$/, '');
}

/**
 * Sum heart counts across a list of project IDs (e.g. a maker's projects).
 * @param {readonly string[] | null | undefined} entryIds
 * @param {Record<string, number> | null | undefined} counts
 * @returns {number}
 */
export function sumHeartCounts(entryIds, counts) {
	if (!Array.isArray(entryIds) || !counts) return 0;
	let total = 0;
	for (const id of entryIds) {
		const n = counts[id];
		if (typeof n === 'number' && Number.isFinite(n) && n > 0) total += n;
	}
	return total;
}

/**
 * Parse a non-negative integer count from untrusted JSON.
 * @param {unknown} value
 * @returns {number | null}
 */
function parseNonNegativeInt(value) {
	if (typeof value !== 'number' || !Number.isFinite(value) || value < 0 || !Number.isInteger(value)) {
		return null;
	}
	return value;
}

/**
 * Parse GET / -> { counts: { "<id>": N, ... } }.
 * Returns null if the payload is not a valid counts envelope.
 * @param {unknown} data
 * @returns {Record<string, number> | null}
 */
export function parseCountsResponse(data) {
	if (!data || typeof data !== 'object' || Array.isArray(data)) return null;
	const raw = /** @type {{ counts?: unknown }} */ (data).counts;
	if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
	/** @type {Record<string, number>} */
	const counts = {};
	for (const [id, value] of Object.entries(raw)) {
		if (!id) continue;
		const parsed = parseNonNegativeInt(value);
		if (parsed !== null) counts[id] = parsed;
	}
	return counts;
}

/**
 * Parse POST /?action=bootstrap -> { hearted: ["id", ...] }.
 * @param {unknown} data
 * @returns {string[] | null}
 */
export function parseBootstrapResponse(data) {
	if (!data || typeof data !== 'object' || Array.isArray(data)) return null;
	const raw = /** @type {{ hearted?: unknown }} */ (data).hearted;
	if (!Array.isArray(raw)) return null;
	/** @type {string[]} */
	const out = [];
	const seen = new Set();
	for (const item of raw) {
		if (typeof item === 'string' && item && !seen.has(item)) {
			seen.add(item);
			out.push(item);
		}
	}
	return out;
}

/**
 * Parse POST /?action=heart -> { id, hearted, count }.
 * @param {unknown} data
 * @returns {{ id: string, hearted: boolean, count: number } | null}
 */
export function parseHeartResponse(data) {
	if (!data || typeof data !== 'object' || Array.isArray(data)) return null;
	const obj = /** @type {{ id?: unknown, hearted?: unknown, count?: unknown }} */ (data);
	if (typeof obj.id !== 'string' || !obj.id) return null;
	if (typeof obj.hearted !== 'boolean') return null;
	const count = parseNonNegativeInt(obj.count);
	if (count === null) return null;
	return { id: obj.id, hearted: obj.hearted, count };
}

/**
 * Parse an HTTP Retry-After header (delta-seconds or HTTP-date) into milliseconds.
 * @param {string | null | undefined} headerValue
 * @param {number} [nowMs]
 * @returns {number | null}
 */
export function parseRetryAfter(headerValue, nowMs = Date.now()) {
	if (!headerValue) return null;
	const trimmed = String(headerValue).trim();
	if (!trimmed) return null;
	if (/^\d+$/.test(trimmed)) {
		const seconds = Number.parseInt(trimmed, 10);
		return Number.isFinite(seconds) ? Math.min(seconds * 1000, 3_600_000) : null;
	}
	const targetMs = Date.parse(trimmed);
	if (Number.isNaN(targetMs)) return null;
	return Math.min(Math.max(0, targetMs - nowMs), 3_600_000);
}

/**
 * Plain-language message for a failed heart write (429 / 503 / network).
 * @param {{ status?: number, retryAfterMs?: number | null }} failure
 */
export function heartErrorMessage(failure) {
	if (failure?.status === 429) {
		const seconds = failure.retryAfterMs ? Math.max(1, Math.ceil(failure.retryAfterMs / 1000)) : 0;
		return seconds > 0
			? `Too many requests. Try again in ${seconds} ${seconds === 1 ? 'second' : 'seconds'}.`
			: 'Too many requests. Please wait a moment and try again.';
	}
	if (failure?.status === 503) {
		return 'Hearts are temporarily unavailable. Please try again shortly.';
	}
	return 'Could not save your heart right now. Please try again.';
}

/**
 * @param {Response} response
 * @param {number} [nowMs]
 */
function failResult(response, nowMs = Date.now()) {
	const retryAfterMs = parseRetryAfter(response.headers?.get?.('retry-after'), nowMs);
	return { ok: /** @type {const} */ (false), status: response.status, retryAfterMs };
}

/**
 * Fetch all project heart counts in one public GET request.
 * @param {string} base
 * @param {typeof fetch} [fetchFn]
 */
export async function fetchHeartCounts(base, fetchFn = fetch) {
	const api = normalizeApiBase(base);
	if (!api) return { ok: /** @type {const} */ (false), status: 0, retryAfterMs: null };
	try {
		const response = await fetchFn(`${api}/`, {
			method: 'GET',
			headers: { Accept: 'application/json' }
		});
		if (!response.ok) return failResult(response);
		const counts = parseCountsResponse(await response.json());
		if (!counts) return { ok: /** @type {const} */ (false), status: response.status, retryAfterMs: null };
		return { ok: /** @type {const} */ (true), counts };
	} catch {
		return { ok: /** @type {const} */ (false), status: 0, retryAfterMs: null };
	}
}

/**
 * Bootstrap the visitor's cookie and retrieve already-hearted project IDs.
 * @param {string} base
 * @param {typeof fetch} [fetchFn]
 */
export async function bootstrapHearts(base, fetchFn = fetch) {
	const api = normalizeApiBase(base);
	if (!api) return { ok: /** @type {const} */ (false), status: 0, retryAfterMs: null };
	try {
		const response = await fetchFn(`${api}/?action=bootstrap`, {
			method: 'POST',
			credentials: 'include',
			headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
			body: '{}'
		});
		if (!response.ok) return failResult(response);
		const hearted = parseBootstrapResponse(await response.json());
		if (!hearted) return { ok: /** @type {const} */ (false), status: response.status, retryAfterMs: null };
		return { ok: /** @type {const} */ (true), hearted };
	} catch {
		return { ok: /** @type {const} */ (false), status: 0, retryAfterMs: null };
	}
}

/**
 * Set a project's desired heart state (idempotent on the server).
 * @param {string} base
 * @param {string} id
 * @param {boolean} hearted
 * @param {typeof fetch} [fetchFn]
 */
export async function postHeart(base, id, hearted, fetchFn = fetch) {
	const api = normalizeApiBase(base);
	if (!api || !id) return { ok: /** @type {const} */ (false), status: 0, retryAfterMs: null };
	try {
		const response = await fetchFn(`${api}/?action=heart`, {
			method: 'POST',
			credentials: 'include',
			headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
			body: JSON.stringify({ id, hearted: Boolean(hearted) })
		});
		if (!response.ok) return failResult(response);
		const parsed = parseHeartResponse(await response.json());
		if (!parsed) return { ok: /** @type {const} */ (false), status: response.status, retryAfterMs: null };
		return { ok: /** @type {const} */ (true), ...parsed };
	} catch {
		return { ok: /** @type {const} */ (false), status: 0, retryAfterMs: null };
	}
}
