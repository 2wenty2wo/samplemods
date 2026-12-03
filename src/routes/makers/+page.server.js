import profiles from '$lib/server/makers.json';

export function load() {
	// The index does not need to ship every maker's release history to the browser.
	return { makers: profiles.makers.map(({ releases, ...maker }) => maker) };
}
