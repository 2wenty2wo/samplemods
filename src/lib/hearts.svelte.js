import {
	HEARTS_API_BASE,
	normalizeApiBase,
	fetchHeartCounts,
	bootstrapHearts,
	postHeart,
	heartErrorMessage
} from '#lib/hearts.js';

let initialized = false;
/** @type {Promise<boolean> | null} */
let bootPromise = null;
let booting = false;
let retryUntil = 0;
/** Bumped on every saved heart; a bootstrap never overwrites writes newer than its start. */
let writeSeq = 0;
/** @type {Record<string, number>} */
const savedAt = {};

/**
 * One shared bootstrap: sets the voter cookie and loads this visitor's hearts.
 * Toggles await it so a returning visitor's state is known before flipping.
 * @param {string} base
 * @param {boolean} [force] re-run after a 401 (cookie expired or missing); joins one already in flight
 */
function ensureBootstrap(base, force = false) {
	if (bootPromise && (booting || !force)) return bootPromise;
	const startSeq = writeSeq;
	booting = true;
	bootPromise = bootstrapHearts(base).then((result) => {
		booting = false;
		if (!result.ok) {
			bootPromise = null;
			return false;
		}
		/** @type {Record<string, boolean>} */
		const nextHearted = {};
		for (const id of result.hearted) nextHearted[id] = true;
		for (const [id, seq] of Object.entries(savedAt)) {
			if (seq > startSeq) nextHearted[id] = Boolean(hearts.hearted[id]);
		}
		hearts.hearted = nextHearted;
		return true;
	});
	return bootPromise;
}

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

	await ensureBootstrap(base);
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

	hearts.pending[id] = true;
	hearts.statusMessage = '';

	try {
		// Know this visitor's hearts before deciding which way to flip.
		if (!(await ensureBootstrap(base))) {
			hearts.statusMessage = heartErrorMessage({ status: 503, retryAfterMs: null });
			return;
		}

		const prevHearted = Boolean(hearts.hearted[id]);
		const prevCount = hearts.counts[id] ?? 0;
		const nextHearted = !prevHearted;
		hearts.hearted[id] = nextHearted;
		hearts.counts[id] = Math.max(0, prevCount + (nextHearted ? 1 : -1));

		let result = await postHeart(base, id, nextHearted);
		if (!result.ok && result.status === 401 && (await ensureBootstrap(base, true))) {
			result = await postHeart(base, id, nextHearted);
		}
		if (result.ok) {
			savedAt[id] = ++writeSeq;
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
