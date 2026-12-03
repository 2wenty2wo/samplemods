/**
 * "What boots what" matrix: boot-menu launchers × catalog targets.
 * Firmware badges only where compat.json (or equivalent) scopes them.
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
 * @param {{ versions?: string, versions_1_4?: string, status?: string } | null | undefined} row
 * @param {boolean} inCompatFile
 * @param {string[]} firmwareLines
 * @returns {{
 *   works: true,
 *   badges: Array<{ fw: '1.3' | '1.4', version: string }>,
 *   plainVersion: string | null,
 *   plainCheck: boolean
 * }}
 */
function buildCell(row, inCompatFile, firmwareLines) {
	/** @type {Array<{ fw: '1.3' | '1.4', version: string }>} */
	const badges = [];

	if (inCompatFile && row) {
		const lines = firmwareLines.length ? firmwareLines : ['1.3'];
		const only14 = lines.length === 1 && lines[0] === '1.4';
		if (only14) {
			if (hasVersion(row.versions)) badges.push({ fw: '1.4', version: row.versions });
		} else {
			if (hasVersion(row.versions)) badges.push({ fw: '1.3', version: row.versions });
			if (hasVersion(row.versions_1_4)) badges.push({ fw: '1.4', version: row.versions_1_4 });
		}
		if (badges.length) {
			return { works: true, badges, plainVersion: null, plainCheck: false };
		}
	}

	const plainVersion = hasVersion(row?.versions) ? row.versions : null;
	return {
		works: true,
		badges: [],
		plainVersion,
		plainCheck: !plainVersion
	};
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
	 *   short_label: string,
	 *   logo: string | null,
	 *   screenshot: string | null
	 * }>} */
	const columns = launchers.map((launcher) => {
		const archived = Boolean(launcher.archived) || launcher.status === 'removed';
		const short = launcher.id === 'mpc-boot-thingy' ? 'Boot Thingy' : launcher.name;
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
			short_label: short,
			logo: launcher.logo ?? null,
			screenshot: launcher.screenshots?.[0] ?? null
		};
	});


	let linkCount = 0;
	let scopedCellCount = 0;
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
					? {
							versions: launcher.compatible_versions[target.id],
							status: 'Works',
							checked_by: '',
							notes: ''
						}
					: null;
			const cell = buildCell(
				row,
				inCompatFile,
				Array.isArray(launcher.firmware_lines) ? launcher.firmware_lines : []
			);
			cells[launcher.id] = cell;
			for (const badge of cell.badges) {
				scopedCellCount += 1;
				if (badge.fw === '1.3') rowsWith13.add(target.id);
				if (badge.fw === '1.4') rowsWith14.add(target.id);
			}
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

	/** Launchers that have at least one scoped badge for a firmware line. */
	/** @type {Record<'1.3' | '1.4', Set<string>>} */
	const launchersWithFw = { '1.3': new Set(), '1.4': new Set() };
	for (const row of rows) {
		for (const [launcherId, cell] of Object.entries(row.cells)) {
			if (!cell) continue;
			for (const badge of cell.badges) {
				launchersWithFw[badge.fw].add(launcherId);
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
			scopedCells: scopedCellCount,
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
		Object.values(row.cells).some((cell) => cell?.badges.some((b) => b.fw === fw))
	);
	const active = new Set(matrix.launchersWithFw[fw] ?? []);
	const dimmedLauncherIds = matrix.columns.map((c) => c.id).filter((id) => !active.has(id));
	return { rows, dimmedLauncherIds };
}
