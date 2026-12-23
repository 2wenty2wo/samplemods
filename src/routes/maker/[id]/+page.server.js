import { error } from '@sveltejs/kit';
import catalog from '#lib/data.json';
import profiles from '#lib/server/makers.json';

export function entries() {
	return profiles.makers.map((maker) => ({ id: maker.id }));
}

/** @type {import('./$types').PageServerLoad} */
export function load({ params }) {
	const maker = profiles.makers.find((profile) => profile.id === params.id);
	if (!maker) error(404, 'Maker not found');
	return {
		maker,
		projects: catalog.filter((entry) => maker.entry_ids.includes(entry.id)),
		history: profiles.history
	};
}
