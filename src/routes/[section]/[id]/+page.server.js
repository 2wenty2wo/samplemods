import { error } from '@sveltejs/kit';
import mods from '$lib/data.json';
import compat from '../../../../data/compat.json';
import details from '$lib/server/details.json';
import { SECTION_SINGULAR, sectionSingular, entryPath } from '$lib/categories.js';
import { launcherCompatMeta } from '$lib/firmware.js';

const COMPAT_LAUNCHER_META = launcherCompatMeta(compat);

const VALID_SINGULARS = new Set(Object.values(SECTION_SINGULAR));

/** @param {string | undefined} sectionSingularName @param {string} id */
function pushEntryPaths(list, sectionSingularName, id) {
	list.push({ section: sectionSingularName, id });
	if (sectionSingularName !== 'mod') {
		list.push({ section: 'mod', id });
	}
	// Legacy /plugin/<id>/ URLs after Knob FX split out of Plugins
	if (sectionSingularName === 'knob-fx') {
		list.push({ section: 'plugin', id });
	}
}

export function entries() {
	/** @type {Array<{ section: string, id: string }>} */
	const list = [];
	for (const m of mods) {
		const sing = sectionSingular(m.section);
		pushEntryPaths(list, sing, m.id);
		for (const alias of m.redirect_from ?? []) {
			pushEntryPaths(list, sing, alias);
		}
	}
	return list;
}

/** @type {import('./$types').PageServerLoad} */
export function load({ params }) {
	if (!VALID_SINGULARS.has(params.section)) {
		throw error(404, `Section "${params.section}" not found`);
	}
	const summary = mods.find((m) => m.id === params.id)
		?? mods.find((m) => m.redirect_from?.includes(params.id));
	if (!summary) {
		throw error(404, `Entry "${params.id}" not found`);
	}
	const isAlias = summary.id !== params.id;
	const canonicalSection = sectionSingular(summary.section);
	const canonicalPath = entryPath(summary);

	if (params.section === canonicalSection) {
		if (isAlias) {
			return { id: params.id, redirectTo: canonicalPath };
		}
		const mod = { ...summary, ...details[summary.id] };
		const relatedIds = new Set([
			...(mod.requires ?? []),
			...mod.required_by,
			...(mod.based_on ?? []),
			...(mod.derived ?? []),
			...(mod.compatible ?? []),
			...(mod.launchers ?? []),
			...(mod.hosts ?? []),
			...(mod.plugins ?? [])
		]);
		const related = mods.filter((entry) => relatedIds.has(entry.id)).map((entry) => {
			const baseEntry = {
				id: entry.id,
				section: entry.section,
				name: entry.name,
				status: entry.status,
				logo: entry.logo,
				tags: entry.tags ?? [],
				screenshots: entry.screenshots.slice(0, 1)
			};
			if (entry.section === 'tools' && (entry.tags ?? []).includes('boot-menu')) {
				const compatEntries = compat[entry.id]?.entries ?? {};
				return {
					...baseEntry,
					firmware_lines: entry.firmware_lines ?? [],
					compatible: (entry.compatible ?? []).includes(mod.id) ? [mod.id] : [],
					...(entry.compatible_firmware?.[mod.id]
						? { compatible_firmware: { [mod.id]: entry.compatible_firmware[mod.id] } }
						: {}),
					...(entry.no_boot?.[mod.id]
						? { no_boot: { [mod.id]: entry.no_boot[mod.id] } }
						: {}),
					...(Object.hasOwn(compatEntries, mod.id)
						? { imported_compat_row: compatEntries[mod.id] }
						: {})
				};
			}
			return baseEntry;
		});
		return { mod, mods: related, compatMeta: COMPAT_LAUNCHER_META, redirectTo: null, canonicalPath };
	}
	if (params.section === 'mod' && canonicalSection !== 'mod') {
		return { id: params.id, redirectTo: canonicalPath };
	}
	if (params.section === 'plugin' && canonicalSection === 'knob-fx') {
		return { id: params.id, redirectTo: canonicalPath };
	}
	throw error(404, `Entry "${params.id}" not found in /${params.section}/`);
}
