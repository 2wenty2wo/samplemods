import { afterNavigate } from '$app/navigation';
import { sortFromParam } from '#lib/categories.js';
import { hearts } from '#lib/hearts.svelte.js';

/** Keep the default stable when live heart counts arrive. */
export function createCatalogSort(defaultSort = 'popular') {
	let requested = $state(/** @type {string | null} */ (null));
	afterNavigate(({ to }) => {
		requested = to?.url.searchParams.get('sort') ?? null;
	});

	return {
		get value() {
			return requested ? sortFromParam(requested, hearts.available) : defaultSort;
		},
		set value(next) {
			requested = next;
			const url = new URL(window.location.href);
			if (next === defaultSort) url.searchParams.delete('sort');
			else url.searchParams.set('sort', next);
			window.history.replaceState(window.history.state, '', url);
		}
	};
}
