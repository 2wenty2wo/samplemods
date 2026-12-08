/**
 * Shared effective-firmware derivation and display formatters.
 * Effective firmware lines = maker-stated ∪ launcher-reported, used consistently across
 * home filter, card badges, quick facts, /boots/ headers, and entry Details.
 */

import { buildBootsMatrix } from './boots-matrix.js';

/**
 * Union maker-stated and launcher-reported firmware lines in canonical order.
 * @param {string[] | null | undefined} makerLines
 * @param {string[] | null | undefined} [launcherLines]
 * @returns {Array<'1.3' | '1.4'>}
 */
export function effectiveFirmwareLines(makerLines, launcherLines = []) {
	const set = new Set([...(makerLines ?? []), ...(launcherLines ?? [])]);
	/** @type {Array<'1.3' | '1.4'>} */
	const out = [];
	if (set.has('1.3')) out.push('1.3');
	if (set.has('1.4')) out.push('1.4');
	return out;
}

/**
 * Format firmware lines in canonical "/boots/" style: "1.3", "1.4", or "1.3 · 1.4".
 * @param {string[] | null | undefined} lines
 * @returns {string}
 */
export function formatFirmwareLines(lines) {
	return effectiveFirmwareLines(lines).join(' · ');
}

/**
 * Format Quick Facts FIRMWARE primary + optional secondary build readout.
 * When there is one effective line and `firmware` is just that line's generic
 * shorthand (e.g. "1.4", "1.4+", "1.4.0", "1.4.0+", "1.4.x"), show it once as
 * the primary readout instead of repeating "1.4" above "1.4.0+".
 * @param {string[] | null | undefined} lines
 * @param {string | null | undefined} firmware
 * @returns {{ primary: string, detail: string }}
 */
export function formatQuickFactsFirmware(lines, firmware) {
	const effective = effectiveFirmwareLines(lines);
	const raw = (firmware ?? '').trim();
	const summary = effective.join(' · ');
	if (!summary) return { primary: raw, detail: '' };
	if (effective.length === 1 && raw) {
		const escaped = effective[0].replace('.', '\\.');
		if (new RegExp(`^${escaped}(?:\\.0|\\.[xX])?\\+?$`).test(raw)) {
			return { primary: raw, detail: '' };
		}
	}
	return { primary: summary, detail: raw && raw !== summary ? raw : '' };
}

/**
 * Derive unified firmware metadata from effective lines.
 * @param {string[] | null | undefined} lines
 * @returns {{
 *   firmware_lines: Array<'1.3' | '1.4'>,
 *   firmware_status: '1.4' | '1.3' | null,
 *   firmware_label: string | null
 * }}
 */
export function firmwareMetaFromLines(lines) {
	const firmware_lines = effectiveFirmwareLines(lines);
	const text = firmware_lines.join(' · ');
	if (!text) {
		return { firmware_lines: [], firmware_status: null, firmware_label: null };
	}
	return {
		firmware_lines,
		firmware_status: firmware_lines.includes('1.4') ? '1.4' : '1.3',
		firmware_label: `FW ${text}`
	};
}

/**
 * Collect launcher-reported firmware lines per catalog entry from boots-matrix + compat.json.
 * @param {Array<Record<string, any>>} mods
 * @param {Record<string, { entries?: Record<string, any> }> | null | undefined} compatFile
 * @returns {Map<string, Array<'1.3' | '1.4'>>}
 */
export function launcherFirmwareByEntry(mods, compatFile = {}) {
	const matrix = buildBootsMatrix(mods, compatFile);
	/** @type {Map<string, Array<'1.3' | '1.4'>>} */
	const byEntry = new Map();
	for (const row of matrix.rows) {
		/** @type {Set<string>} */
		const set = new Set();
		for (const cell of Object.values(row.cells)) {
			if (!cell) continue;
			for (const fw of cell.firmware) set.add(fw);
		}
		if (set.size) byEntry.set(row.id, effectiveFirmwareLines([...set]));
	}
	return byEntry;
}

/**
 * Derive per-launcher compatibility source URL and explicit 1.4 build (only when given by data).
 * @param {Record<string, { source?: string }> | null | undefined} compatFile
 * @returns {Record<string, { source: string, fw14Build: string | null, only14: boolean }>}
 */
export function launcherCompatMeta(compatFile = {}) {
	return Object.fromEntries(
		Object.entries(compatFile ?? {}).map(([id, entry]) => {
			const source = entry?.source ?? '';
			const anchorMatch = source.match(/#opened-on-akai-(\d)(\d)(\d)(\d)$/i);
			const fw14Build = anchorMatch
				? `${anchorMatch[1]}.${anchorMatch[2]}.${anchorMatch[3]}.${anchorMatch[4]}`
				: null;
			return [id, { source, fw14Build, only14: Boolean(fw14Build) }];
		})
	);
}

/**
 * Format plain, honest summary lines for an entry page's launcher Details disclosure.
 * States project name + version first; includes a firmware build only when data gives it.
 * Imported dual-launcher rows explicitly scope `row.versions` to 1.3; manual
 * `compatible_versions` rows (`imported: false`) only cite confirmed `okLines` and never
 * assert success for unknown firmware. Failed firmware lines (`noBootLines`) override
 * conflicting positive lines and append plain "Didn't boot on <fw>" without issue numbers.
 * @param {string} projectName
 * @param {string} launcherName
 * @param {{ versions?: string, versions_1_4?: string } | null | undefined} row
 * @param {{ source?: string, fw14Build?: string | null, only14?: boolean } | null | undefined} meta
 * @param {string[] | { noBootLines?: string[] | null, imported?: boolean, okLines?: string[] | null } | null | undefined} [extra]
 * @returns {string[]}
 */
export function formatBootDetailsLines(projectName, launcherName, row, meta, extra = []) {
	const opts = Array.isArray(extra) ? { noBootLines: extra } : (extra ?? {});
	const failed = effectiveFirmwareLines(opts.noBootLines);
	const failedSet = new Set(failed);
	const isImported = opts.imported !== undefined ? Boolean(opts.imported) : Boolean(meta?.source);
	const confirmedOk = effectiveFirmwareLines(opts.okLines).filter((fw) => !failedSet.has(fw));
	/** @type {string[]} */
	const lines = [];
	if (row) {
		if (meta?.only14 && row.versions && isImported) {
			if (!failedSet.has('1.4')) {
				const onFw = meta.fw14Build ? ` on ${meta.fw14Build}` : ' on 1.4';
				lines.push(`${projectName} ${row.versions} booted${onFw} with ${launcherName}`);
			}
		} else if (isImported) {
			if (row.versions && !failedSet.has('1.3')) {
				lines.push(`${projectName} ${row.versions} booted on 1.3 with ${launcherName}`);
			}
			if (row.versions_1_4 && !failedSet.has('1.4')) {
				lines.push(`${projectName} ${row.versions_1_4} booted on 1.4 with ${launcherName}`);
			}
		} else if (row.versions) {
			if (confirmedOk.length) {
				lines.push(
					`${projectName} ${row.versions} boots on ${confirmedOk.join(' · ')} with ${launcherName}`
				);
			} else {
				lines.push(`Version noted: ${projectName} ${row.versions} (firmware not confirmed)`);
			}
		}
	}
	for (const fw of failed) {
		lines.push(`Didn't boot on ${fw}`);
	}
	return lines;
}
