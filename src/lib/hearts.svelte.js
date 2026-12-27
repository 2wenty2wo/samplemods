import {
	HEARTS_API_BASE,
	normalizeApiBase,
	fetchHeartCounts,
	bootstrapHearts,
	postHeart,
	heartErrorMessage
} from '#lib/hearts.js';

let initialized = false;
let bootstrapped = false;
let retryUntil = 0;

/** Shared reactive state for anonymous project hearts. */
export const hearts = $state({
	/** True only after HEARTS_API_BASE is configured AND GET / counts succeeded. */
	available: false,
	/** @type {Record<string, number>} */
	counts: {},
	/** @type {Record<string, boolean>} */
	hearted: {},
	/** @type {Record<string, boolean>} */
	pending: {},
	/** Polite screen-reader feedback for transient errors (429 / 503 / network). */
	statusMessage: ''
});

/**
 * Load all heart counts once per browser session, then bootstrap the voter cookie.
 * Does nothing when HEARTS_API_BASE is empty; leaves hearts hidden if counts fail.
 */
export async function initHearts() {
	if (initialized || typeof window === 'undefined') return;
	const base = normalizeApiBase(HEARTS_API_BASE);
	if (!base) return;
	initialized = true;

	const countsResult = await fetchHeartCounts(base);
	if (!countsResult.ok) {
		hearts.available = false;
		return;
	}

	hearts.counts = countsResult.counts;
	hearts.available = true;

	const bootResult = await bootstrapHearts(base);
	if (bootResult.ok) {
		bootstrapped = true;
		/** @type {Record<string, boolean>} */
		const nextHearted = {};
		for (const id of bootResult.hearted) nextHearted[id] = true;
		hearts.hearted = nextHearted;
	}
}

/**
 * Optimistically toggle a project's heart state and roll back cleanly on error.
 * @param {string} id
 */
export async function toggleHeart(id) {
	const base = normalizeApiBase(HEARTS_API_BASE);
	if (!base || !hearts.available || !id || hearts.pending[id]) return;

	const now = Date.now();
	if (now < retryUntil) {
		hearts.statusMessage = heartErrorMessage({ status: 429, retryAfterMs: retryUntil - now });
		return;
	}

	const prevHearted = Boolean(hearts.hearted[id]);
	const prevCount = hearts.counts[id] ?? 0;
	const nextHearted = !prevHearted;
	const nextCount = Math.max(0, prevCount + (nextHearted ? 1 : -1));

	hearts.hearted[id] = nextHearted;
	hearts.counts[id] = nextCount;
	hearts.pending[id] = true;
	hearts.statusMessage = '';

	try {
		if (!bootstrapped) {
			const boot = await bootstrapHearts(base);
			if (boot.ok) bootstrapped = true;
		}
		const result = await postHeart(base, id, nextHearted);
		if (result.ok) {
			hearts.hearted[id] = result.hearted;
			hearts.counts[id] = result.count;
		} else {
			hearts.hearted[id] = prevHearted;
			hearts.counts[id] = prevCount;
			if (result.status === 429) {
				retryUntil = Date.now() + (result.retryAfterMs ?? 15_000);
			}
			hearts.statusMessage = heartErrorMessage(result);
		}
	} finally {
		hearts.pending[id] = false;
	}
}
