/**
 * "What boots what" matrix: boot-menu launchers × catalog targets.
 * Per-firmware cell state comes from no_boot / compat.json / compatible_firmware /
 * compatible membership. `.firmware` stays positive-only for firmware.js.
 */

import { entryPath } from './categories.js';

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
 * @param {Array<{ id: string }>} launchers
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

/** @param {Record<string, any> | null | undefined} launcher */
function launcherLines(launcher) {
	return Array.isArray(launcher?.firmware_lines) ? launcher.firmware_lines.map(String) : [];
}

/** @param {Record<string, any> | null | undefined} launcher */
function only14Launcher(launcher) {
	const lines = launcherLines(launcher);
	return lines.length === 1 && lines[0] === '1.4';
}

/**
 * Per-firmware boot state for one launcher × target pair.
 * Precedence: no_boot → fail; imported compat versions → ok; compatible_firmware → ok;
 * then target firmware_lines gate unknown vs none; else unknown.
 * `compatible_versions` is not consulted. Recorded ok/fail beat the target-lines gate.
 *
 * @param {Record<string, any> | null | undefined} launcher
 * @param {string} targetId
 * @param {'1.3' | '1.4' | string} firmware
 * @param {{ versions?: string, versions_1_4?: string } | null | undefined} [importedRow]
 * @param {string[] | null | undefined} [targetFirmwareLines]
 * @returns {'ok' | 'fail' | 'unknown' | 'none'}
 */
export function bootFirmwareState(
	launcher,
	targetId,
	firmware,
	importedRow = null,
	targetFirmwareLines = []
) {
	const fw = String(firmware);
	if (!(launcher?.compatible ?? []).includes(targetId)) return 'none';
	const lines = launcherLines(launcher);
	if (lines.length && !lines.includes(fw)) return 'none';

	const noBoot = launcher?.no_boot?.[targetId];
	if (Array.isArray(noBoot) && noBoot.map(String).includes(fw)) return 'fail';

	const only14 = only14Launcher(launcher);
	if (importedRow) {
		if (fw === '1.4') {
			if (only14 && hasVersion(importedRow.versions)) return 'ok';
			if (hasVersion(importedRow.versions_1_4)) return 'ok';
		} else if (fw === '1.3' && !only14 && hasVersion(importedRow.versions)) {
			return 'ok';
		}
	}

	const positives = launcher?.compatible_firmware?.[targetId];
	if (Array.isArray(positives) && positives.map(String).includes(fw)) return 'ok';

	const targetLines = Array.isArray(targetFirmwareLines)
		? targetFirmwareLines.map(String)
		: [];
	if (targetLines.length && !targetLines.includes(fw)) return 'none';

	return 'unknown';
}

/**
 * @param {Record<string, any>} launcher
 * @param {string} targetId
 * @param {{ versions?: string, versions_1_4?: string } | null | undefined} importedRow
 * @param {string[] | null | undefined} [targetFirmwareLines]
 */
function buildCell(launcher, targetId, importedRow, targetFirmwareLines = []) {
	const applicable = launcherLines(launcher);
	const only14 = only14Launcher(launcher);

	/** @type {Record<string, 'ok' | 'fail' | 'unknown' | 'none'>} */
	const states = {};
	/** @type {Record<string, string>} */
	const titles = {};
	/** @type {Array<'1.3' | '1.4'>} */
	const firmware = [];

	for (const fw of applicable) {
		const state = bootFirmwareState(launcher, targetId, fw, importedRow, targetFirmwareLines);
		states[fw] = state;
		if (state === 'none') continue;
		if (state === 'fail') {
			titles[fw] = `Didn't boot on ${fw}`;
		} else if (state === 'unknown') {
			titles[fw] = `Not confirmed on ${fw}`;
		} else if (fw === '1.4' && only14 && hasVersion(importedRow?.versions)) {
			titles[fw] = `1.4: ${importedRow.versions}`;
			firmware.push('1.4');
		} else if (fw === '1.4' && hasVersion(importedRow?.versions_1_4)) {
			titles[fw] = `1.4: ${importedRow.versions_1_4}`;
			firmware.push('1.4');
		} else if (fw === '1.3' && hasVersion(importedRow?.versions)) {
			titles[fw] = `1.3: ${importedRow.versions}`;
			firmware.push('1.3');
		} else {
			titles[fw] = `${fw}: Boots`;
			firmware.push(/** @type {'1.3' | '1.4'} */ (fw));
		}
	}

	titles[''] = firmware.length
		? firmware.map((fw) => titles[fw]).join(' · ')
		: Object.keys(titles)
				.filter((key) => key !== '')
				.map((key) => titles[key])
				.join(' · ') || 'Boots';

	return { firmware, states, titles };
}

/**
 * @param {string | null | undefined} state
 */
function isListedState(state) {
	return state === 'ok' || state === 'fail' || state === 'unknown';
}

/**
 * @param {Array<Record<string, any>>} mods
 * @param {Record<string, { entries?: Record<string, any> }> | null | undefined} compatFile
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

	/** @type {Array<{
	 *   id: string,
	 *   name: string,
	 *   section: string,
	 *   path: string,
	 *   status: string | null,
	 *   archived: boolean,
	 *   firmware_lines: string[],
	 *   firmware_label: string | null,
	 *   logo: string | null,
	 *   screenshot: string | null
	 * }>} */
	const columns = launchers.map((launcher) => {
		const archived = Boolean(launcher.archived) || launcher.status === 'removed';
		const firmware_lines = launcherLines(launcher);
		return {
			id: launcher.id,
			name: launcher.name,
			section: launcher.section,
			path: entryPath(launcher),
			status: launcher.status ?? null,
			archived,
			firmware_lines,
			firmware_label: archived
				? 'Archived'
				: firmware_lines.length
					? firmware_lines.join(' · ')
					: null,
			logo: launcher.logo ?? null,
			screenshot: launcher.screenshots?.[0] ?? null
		};
	});

	/** @type {Set<string>} */
	const rowsWith13 = new Set();
	/** @type {Set<string>} */
	const rowsWith14 = new Set();

	const rows = targets.map((target) => {
		/** @type {Record<string, ReturnType<typeof buildCell> | null>} */
		const cells = {};
		for (const launcher of launchers) {
			const listed = (launcher.compatible ?? []).includes(target.id);
			if (!listed) {
				cells[launcher.id] = null;
				continue;
			}
			const compatEntries = compatFile?.[launcher.id]?.entries ?? {};
			const importedRow = Object.hasOwn(compatEntries, target.id) ? compatEntries[target.id] : null;
			const cell = buildCell(launcher, target.id, importedRow, target.firmware_lines ?? []);
			cells[launcher.id] = cell;
			if (isListedState(cell.states['1.3'])) rowsWith13.add(target.id);
			if (isListedState(cell.states['1.4'])) rowsWith14.add(target.id);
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

	const listedRows = rows.filter((row) =>
		columns.some(
			(col) =>
				col.firmware_lines.length > 0 &&
				col.firmware_lines.some((line) => isListedState(row.cells[col.id]?.states?.[line]))
		)
	);

	return {
		columns,
		rows,
		stats: {
			// Match filterBootsMatrix('', …) / fw filters so rocker counts stay consistent.
			entries: listedRows.length,
			launchers: columns.filter((col) => col.firmware_lines.length > 0).length,
			fw13: rowsWith13.size,
			fw14: rowsWith14.size
		}
	};
}

/**
 * @param {ReturnType<typeof buildBootsMatrix>['columns'][number]} col
 * @param {string} fw
 */
function columnForFilter(col, fw) {
	if (!fw) return col;
	const firmware_lines = col.firmware_lines.filter((line) => line === fw);
	return {
		...col,
		firmware_lines,
		firmware_label: col.archived
			? 'Archived'
			: firmware_lines.length
				? firmware_lines.join(' · ')
				: null
	};
}

/**
 * @param {ReturnType<typeof buildBootsMatrix>} matrix
 * @param {string} fw  '' | '1.3' | '1.4'
 */
export function filterBootsMatrix(matrix, fw) {
	const columns = matrix.columns
		.filter((col) => col.firmware_lines.length > 0 && (!fw || col.firmware_lines.includes(fw)))
		.map((col) => columnForFilter(col, fw));
	const rows = matrix.rows.filter((row) =>
		columns.some((col) =>
			fw
				? isListedState(row.cells[col.id]?.states?.[fw])
				: col.firmware_lines.some((line) => isListedState(row.cells[col.id]?.states?.[line]))
		)
	);
	return { rows, columns };
}
