/**
 * "What boots what" matrix: boot-menu launchers × catalog targets.
 * Per-firmware cell state comes from no_boot / compat.json / compatible_firmware /
 * compatible membership. `.firmware` stays positive-only for firmware.js.
 */

import { entryPath } from './categories.js';

/**
 * @typedef {{ versions?: string | null, versions_1_4?: string | null }} BootVersions
 * @typedef {Record<string, { entries?: Record<string, BootVersions>, source?: string }>} BootCompat
 * @typedef {{
 *   firmware_lines?: string[], compatible?: string[],
 *   no_boot?: Record<string, string[] | undefined>, compatible_firmware?: Record<string, string[] | undefined>
 * }} BootEvidence
 * @typedef {BootEvidence & {
 *   id: string, name: string, section: string, tags?: string[], status?: string | null,
 *   archived?: boolean | null, logo?: string | null, screenshots?: string[]
 * }} BootEntry
 * @typedef {Record<string, ReturnType<typeof bootFirmwareState>>} BootStates
 * @typedef {{
 *   id: string, name: string, section: string, path: string, status: string | null,
 *   logo: string | null, screenshot: string | null
 * }} MatrixEntry
 * @typedef {MatrixEntry & { archived: boolean, firmware_lines: string[] }} BootColumn
 * @typedef {MatrixEntry & { cells: Record<string, ReturnType<typeof buildCell> | null> }} BootRow
 */

/** Preferred column order; archived launchers still sort last within unknowns. */
const LAUNCHER_ORDER = ['sampleboot', 'mpselector', 'hs-boot', 'mpc-boot-thingy'];

/**
 * Boot menus only — tools tagged boot-menu (not companions / plug-and-play cards).
 * @param {{ section?: string, tags?: string[] } | null | undefined} entry
 */
export function isBootLauncher(entry) {
	return entry?.section === 'tools' && (entry.tags ?? []).includes('boot-menu');
}

/** @param {string | null | undefined} value */
function hasVersion(value) {
	return typeof value === 'string' && !/^(?:[-–—]|not yet)?$/i.test(value.trim());
}

/**
 * @param {BootEntry[]} launchers
 */
function sortLaunchers(launchers) {
	return [...launchers].sort((a, b) => {
		const aArch = a.status === 'removed' || a.archived ? 1 : 0;
		const bArch = b.status === 'removed' || b.archived ? 1 : 0;
		if (aArch !== bArch) return aArch - bArch;
		const ai = LAUNCHER_ORDER.indexOf(a.id);
		const bi = LAUNCHER_ORDER.indexOf(b.id);
		if (ai !== -1 || bi !== -1) {
			return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
		}
		return a.name.localeCompare(b.name);
	});
}

/**
 * One boot result per launcher, project and firmware. Failure wins; a version label
 * alone is never firmware evidence. Inputs use normalized catalog firmware strings.
 * @param {BootEvidence} launcher
 * @param {string} targetId
 * @param {string} fw
 * @param {BootVersions | null} [importedRow]
 * @param {string[]} [targetLines]
 * @returns {'ok' | 'fail' | 'unknown' | 'none'}
 */
export function bootFirmwareState(launcher, targetId, fw, importedRow = null, targetLines = []) {
	const lines = launcher.firmware_lines ?? [];
	if (!(launcher.compatible ?? []).includes(targetId) || !lines.includes(fw)) return 'none';
	if (launcher.no_boot?.[targetId]?.includes(fw)) return 'fail';
	const version = fw === '1.3' || lines.length === 1 ? importedRow?.versions : importedRow?.versions_1_4;
	if (hasVersion(version) || launcher.compatible_firmware?.[targetId]?.includes(fw)) return 'ok';
	return targetLines.length && !targetLines.includes(fw) ? 'none' : 'unknown';
}

/**
 * @param {BootEntry} launcher
 * @param {BootEntry} target
 * @param {BootVersions | null} importedRow
 */
function buildCell(launcher, target, importedRow) {
	/** @type {BootStates} */
	const states = {};
	/** @type {Record<string, string>} */
	const titles = {};
	for (const fw of launcher.firmware_lines ?? []) {
		const state = bootFirmwareState(launcher, target.id, fw, importedRow, target.firmware_lines);
		const version = fw === '1.3' || launcher.firmware_lines?.length === 1
			? importedRow?.versions : importedRow?.versions_1_4;
		const label = { ok: 'Boots', fail: "Didn't boot", unknown: 'Not confirmed', none: 'Not listed' }[state];
		states[fw] = state;
		titles[fw] = state === 'ok' && hasVersion(version) ? `Boots on ${fw} (${version})` : `${label} on ${fw}`;
	}
	return { states, titles, firmware: Object.keys(states).filter((fw) => states[fw] === 'ok') };
}

/**
 * @param {BootEntry[]} mods
 * @param {BootCompat | null | undefined} compatFile
 */
export function buildBootsMatrix(mods, compatFile = {}) {
	const byId = Object.fromEntries(mods.map((m) => [m.id, m]));
	const launchers = sortLaunchers(mods.filter(isBootLauncher));

	/** @type {Set<string>} */
	const targetIds = new Set();
	for (const launcher of launchers) {
		for (const id of launcher.compatible ?? []) {
			if (byId[id] && id !== launcher.id) targetIds.add(id);
		}
	}

	const targets = [...targetIds]
		.map((id) => byId[id])
		.sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }));

	/** @type {BootColumn[]} */
	const columns = launchers.map((launcher) => {
		const archived = Boolean(launcher.archived) || launcher.status === 'removed';
		const firmware_lines = launcher.firmware_lines ?? [];
		return {
			id: launcher.id,
			name: launcher.name,
			section: launcher.section,
			path: entryPath(launcher),
			status: launcher.status ?? null,
			archived,
			firmware_lines,
			logo: launcher.logo ?? null,
			screenshot: launcher.screenshots?.[0] ?? null
		};
	});

	/** @type {Set<string>} */
	const rowsWith13 = new Set();
	/** @type {Set<string>} */
	const rowsWith14 = new Set();

	/** @type {BootRow[]} */
	const rows = targets.map((target) => {
		/** @type {BootRow['cells']} */
		const cells = {};
		for (const launcher of launchers) {
			const listed = (launcher.compatible ?? []).includes(target.id);
			if (!listed) {
				cells[launcher.id] = null;
				continue;
			}
			const compatEntries = compatFile?.[launcher.id]?.entries ?? {};
			const importedRow = Object.hasOwn(compatEntries, target.id) ? compatEntries[target.id] : null;
			const cell = buildCell(launcher, target, importedRow);
			cells[launcher.id] = cell;
			if (cell.states['1.3'] && cell.states['1.3'] !== 'none') rowsWith13.add(target.id);
			if (cell.states['1.4'] && cell.states['1.4'] !== 'none') rowsWith14.add(target.id);
		}
		return {
			id: target.id,
			name: target.name,
			section: target.section,
			path: entryPath(target),
			status: target.status ?? null,
			logo: target.logo ?? null,
			screenshot: target.screenshots?.[0] ?? null,
			cells
		};
	});

	const matrix = { columns, rows };
	return {
		...matrix,
		stats: {
			entries: filterBootsMatrix(matrix, '').rows.length,
			launchers: columns.filter((col) => col.firmware_lines.length).length,
			fw13: rowsWith13.size,
			fw14: rowsWith14.size
		}
	};
}

/**
 * Hide other firmware columns, keeping confirmed and unconfirmed applicable pairs.
 * @param {{ columns: BootColumn[], rows: BootRow[] }} matrix
 * @param {string} fw
 */
export function filterBootsMatrix(matrix, fw) {
	const columns = matrix.columns
		.map((col) => ({ ...col, firmware_lines: col.firmware_lines.filter((line) => !fw || line === fw) }))
		.filter((col) => col.firmware_lines.length);
	const rows = matrix.rows.filter((row) => columns.some((col) =>
		col.firmware_lines.some((line) => (row.cells[col.id]?.states[line] ?? 'none') !== 'none')
	));
	return { rows, columns };
}
