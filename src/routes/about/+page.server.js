import mods from '$lib/data.json';
import profiles from '$lib/server/makers.json';
import { SECTIONS } from '$lib/categories.js';

export function load() {
	return {
		counts: {
			projects: mods.length,
			makers: profiles.makers.length,
			sections: SECTIONS.length
		}
	};
}
