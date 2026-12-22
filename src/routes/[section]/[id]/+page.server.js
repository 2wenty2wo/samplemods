import { error } from '@sveltejs/kit';
import catalog from '#lib/data.json';
import launcherData from '../../../../data/compat.json';
import entryDetails from '#lib/server/details.json';
import { SECTION_SINGULAR, sectionSingular, entryPath } from '#lib/categories.js';
import { projectSuggestions } from '#lib/server/project-suggestions.js';
import { launcherCompatMeta } from '#lib/firmware.js';

/** @typedef {{ checked_by: string, versions: string, notes: string, status?: string, versions_1_4?: string }} CompatRow */
/** @typedef {Record<string, string[] | undefined>} FirmwareById */
/** @type {Array<{
 *   id: string, section: string, name: string, description: string, author: string,
 *   status?: string, price?: string, install?: string, website?: string, repo?: string,
 *   tags?: string[], runs_on?: string[], audience?: string[], redirect_from?: string[],
 *   screenshots: string[], logo: string | null, thumbs?: string[],
 *   latest_release: { tag?: string, html_url?: string | null } | null,
 *   last_commit_at: string | null, pushed_at: string | null,
 *   compatible_fx?: string[], fx_panels?: string[], requires?: string[], required_by: string[],
 *   based_on?: string[], derived?: string[], compatible?: string[], launchers?: string[],
 *   hosts?: string[], plugins?: string[], firmware_lines: string[],
 *   compatible_firmware?: FirmwareById, no_boot?: FirmwareById
 * }>} */
const mods = catalog;
/** @type {Record<string, {
 *   readme_html: string, videos?: Array<{ id: string, title: string }>,
 *   releases: Array<{ html_url?: string | null }>, compat_rows?: Record<string, CompatRow>,
 *   plugin_controls?: Array<{ name: string, knobs: (string | null)[], shiftKnobs: (string | null)[], changes: string[] }>
 * }>} */
const details = entryDetails;
/** @type {Record<string, { source?: string, entries?: Record<string, CompatRow> }>} */
const compat = launcherData;

const COMPAT_LAUNCHER_META = launcherCompatMeta(compat);

const VALID_SINGULARS = new Set(Object.values(SECTION_SINGULAR));

/**
 * @param {Array<{ section: string, id: string }>} list
 * @param {string} sectionSingularName
 * @param {string} id
 */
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
			...(mod.compatible_fx ?? []),
			...(mod.fx_panels ?? []),
			...(mod.requires ?? []),
			...mod.required_by,
			...(mod.based_on ?? []),
			...(mod.derived ?? []),
			...(mod.compatible ?? []),
			...(mod.launchers ?? []),
			...(mod.hosts ?? []),
			...(mod.plugins ?? [])
		]);
		const related = mods.filter((entry) => relatedIds.has(entry.id)).map((entry) => ({
			id: entry.id,
			section: entry.section,
			name: entry.name,
			status: entry.status,
			logo: entry.logo,
			tags: entry.tags ?? [],
			screenshots: entry.screenshots.slice(0, 1),
			...(entry.section === 'tools' && (entry.tags ?? []).includes('boot-menu') ? {
				firmware_lines: entry.firmware_lines,
				compatible: entry.compatible,
				compatible_firmware: entry.compatible_firmware,
				no_boot: entry.no_boot,
				imported_compat_row: compat[entry.id]?.entries?.[mod.id]
			} : {})
		}));
		const suggestions = projectSuggestions(summary, mods, relatedIds);
		return { mod, mods: related, suggestions, compatMeta: COMPAT_LAUNCHER_META, redirectTo: null, canonicalPath };
	}
	if (params.section === 'mod' && canonicalSection !== 'mod') {
		return { id: params.id, redirectTo: canonicalPath };
	}
	if (params.section === 'plugin' && canonicalSection === 'knob-fx') {
		return { id: params.id, redirectTo: canonicalPath };
	}
	throw error(404, `Entry "${params.id}" not found in /${params.section}/`);
}
