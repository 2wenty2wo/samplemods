/**
 * "What boots what" matrix: boot-menu launchers × catalog targets.
 * Firmware scope comes from compat.json; cells render plain ✓ / — with version tooltips.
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

/**
 * @param {{ versions?: string, versions_1_4?: string } | null | undefined} row
 * @param {boolean} inCompatFile
 * @param {string[]} firmwareLines
 * @returns {{
 *   firmware: Array<'1.3' | '1.4'>,
 *   titles: Record<string, string>
 * }}
 */
function buildCell(row, inCompatFile, firmwareLines) {
	/** @type {Array<'1.3' | '1.4'>} */
	const firmware = [];
	/** @type {Record<string, string>} */
	const titles = {};

	if (inCompatFile && row) {
		const lines = firmwareLines.length ? firmwareLines : ['1.3'];
		const only14 = lines.length === 1 && lines[0] === '1.4';
		if (only14) {
			if (hasVersion(row.versions)) {
				firmware.push('1.4');
				titles['1.4'] = `1.4: ${row.versions}`;
			}
		} else {
			if (hasVersion(row.versions)) {
				firmware.push('1.3');
				titles['1.3'] = `1.3: ${row.versions}`;
			}
			if (hasVersion(row.versions_1_4)) {
				firmware.push('1.4');
				titles['1.4'] = `1.4: ${row.versions_1_4}`;
			}
		}
	}

	titles[''] = firmware.length
		? firmware.map((fw) => titles[fw]).join(' · ')
		: hasVersion(row?.versions)
			? row.versions
			: 'Boots';

	return { firmware, titles };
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
		return {
			id: launcher.id,
			name: launcher.name,
			section: launcher.section,
			path: entryPath(launcher),
			status: launcher.status ?? null,
			archived,
			firmware_lines: Array.isArray(launcher.firmware_lines) ? launcher.firmware_lines : [],
			firmware_label: archived
				? 'Archived'
				: Array.isArray(launcher.firmware_lines) && launcher.firmware_lines.length
					? launcher.firmware_lines.join(' · ')
					: null,
			logo: launcher.logo ?? null,
			screenshot: launcher.screenshots?.[0] ?? null
		};
	});


	let linkCount = 0;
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
			linkCount += 1;
			const compatEntries = compatFile?.[launcher.id]?.entries ?? {};
			const inCompatFile = Object.hasOwn(compatEntries, target.id);
			const row = inCompatFile
				? compatEntries[target.id]
				: hasVersion(launcher.compatible_versions?.[target.id])
					? { versions: launcher.compatible_versions[target.id] }
					: null;
			const cell = buildCell(
				row,
				inCompatFile,
				Array.isArray(launcher.firmware_lines) ? launcher.firmware_lines : []
			);
			cells[launcher.id] = cell;
			if (cell.firmware.includes('1.3')) rowsWith13.add(target.id);
			if (cell.firmware.includes('1.4')) rowsWith14.add(target.id);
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

	/** Launchers that have at least one explicit record for a firmware line. */
	/** @type {Record<'1.3' | '1.4', Set<string>>} */
	const launchersWithFw = { '1.3': new Set(), '1.4': new Set() };
	for (const row of rows) {
		for (const [launcherId, cell] of Object.entries(row.cells)) {
			if (!cell) continue;
			for (const fw of cell.firmware) {
				launchersWithFw[fw].add(launcherId);
			}
		}
	}

	return {
		columns,
		rows,
		stats: {
			entries: rows.length,
			launchers: columns.length,
			links: linkCount,
			fw13: rowsWith13.size,
			fw14: rowsWith14.size
		},
		launchersWithFw: {
			'1.3': [...launchersWithFw['1.3']],
			'1.4': [...launchersWithFw['1.4']]
		}
	};
}

/**
 * @param {ReturnType<typeof buildBootsMatrix>} matrix
 * @param {string} fw  '' | '1.3' | '1.4'
 */
export function filterBootsMatrix(matrix, fw) {
	if (!fw) {
		return {
			rows: matrix.rows,
			dimmedLauncherIds: /** @type {string[]} */ ([])
		};
	}
	const rows = matrix.rows.filter((row) =>
		Object.values(row.cells).some((cell) => cell?.firmware.includes(fw))
	);
	const active = new Set(matrix.launchersWithFw[fw] ?? []);
	const dimmedLauncherIds = matrix.columns.map((c) => c.id).filter((id) => !active.has(id));
	return { rows, dimmedLauncherIds };
}
