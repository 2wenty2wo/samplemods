import { afterNavigate } from '$app/navigation';
import { sortFromParam } from '#lib/categories.js';
import { hearts } from '#lib/hearts.svelte.js';

/** Keep explicit choices separate from the default while heart counts load. */
export function createCatalogSort() {
	let requested = $state(/** @type {string | null} */ (null));
	afterNavigate(({ to }) => {
		requested = to?.url.searchParams.get('sort') ?? null;
	});

	return {
		get value() {
			return sortFromParam(requested, hearts.available);
		},
		set value(next) {
			requested = next;
			const url = new URL(window.location.href);
			if (next === sortFromParam(null, hearts.available)) url.searchParams.delete('sort');
			else url.searchParams.set('sort', next);
			window.history.replaceState(window.history.state, '', url);
		}
	};
}
