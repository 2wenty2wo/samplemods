import profiles from '$lib/server/makers.json';

/** @param {{ entry_count: number, name: string }} a @param {{ entry_count: number, name: string }} b */
function byProjectsThenName(a, b) {
	if (b.entry_count !== a.entry_count) return b.entry_count - a.entry_count;
	return a.name.localeCompare(b.name, undefined, { sensitivity: 'base' });
}

export function load() {
	// Default order (projects, then name) is SSR'd so no-JS still sees Projects sort.
	const makers = profiles.makers
		.map(({ releases, ...maker }) => maker)
		.sort(byProjectsThenName);
	return { makers };
}
