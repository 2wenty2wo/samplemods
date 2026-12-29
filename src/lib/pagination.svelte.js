import { showLimitFromParam } from '#lib/categories.js';

/** @param {number} pageSize @param {number} [initialLimit] */
export function createPagination(pageSize, initialLimit = pageSize) {
	let limit = $state(initialLimit);
	let showingAll = $state(false);

	return {
		pageSize,
		get limit() { return limit; },
		get showingAll() { return showingAll; },
		/** @param {URLSearchParams} params */
		restore(params) {
			limit = showLimitFromParam(params.get('show'), pageSize);
			showingAll = false;
		},
		/** @param {string} name @param {string} value */
		setFilter(name, value) {
			limit = pageSize;
			showingAll = false;
			const url = new URL(window.location.href);
			if (value) url.searchParams.set(name, value);
			else url.searchParams.delete(name);
			url.searchParams.delete('show');
			window.history.replaceState(window.history.state, '', url);
		},
		/** @param {number} next @param {number} total */
		reveal(next, total) {
			limit = next;
			showingAll = limit >= total;
			const url = new URL(window.location.href);
			url.searchParams.set('show', String(limit));
			window.history.replaceState(window.history.state, '', url);
		}
	};
}
