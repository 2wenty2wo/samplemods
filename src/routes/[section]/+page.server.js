import { error } from '@sveltejs/kit';
import { SECTIONS, sectionSingular } from '$lib/categories.js';

/** Plural section paths like /mods/ → home filter. Static routes (makers, boots, …) win over this param. */
export function entries() {
	return SECTIONS.map((section) => ({ section }));
}

/** @type {import('./$types').PageServerLoad} */
export function load({ params }) {
	if (!SECTIONS.includes(params.section)) {
		error(404, `Section "${params.section}" not found`);
	}
	return { sectionParam: sectionSingular(params.section) };
}
