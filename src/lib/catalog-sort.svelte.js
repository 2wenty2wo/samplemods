import { afterNavigate } from '$app/navigation';
import { sortFromParam } from '#lib/categories.js';
import { hearts, HEARTS_SNAPSHOT_READY } from '#lib/hearts.svelte.js';

/** Most loved is the default only when the build baked in counts, so the first paint never reorders. */
export function createCatalogSort() {
	let requested = $state(/** @type {string | null} */ (null));
	afterNavigate(({ to }) => {
		requested = to?.url.searchParams.get('sort') ?? null;
	});

	return {
		get value() {
			return requested ? sortFromParam(requested, hearts.available) : sortFromParam(null, HEARTS_SNAPSHOT_READY);
		},
		set value(next) {
			requested = next;
			const url = new URL(window.location.href);
			if (next === sortFromParam(null, HEARTS_SNAPSHOT_READY)) url.searchParams.delete('sort');
			else url.searchParams.set('sort', next);
			window.history.replaceState(window.history.state, '', url);
		}
	};
}
