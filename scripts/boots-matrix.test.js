import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
	bootFirmwareState,
	buildBootsMatrix,
	filterBootsMatrix,
	isBootLauncher
} from '../src/lib/boots-matrix.js';

assert.equal(isBootLauncher({ section: 'tools', tags: ['boot-menu'] }), true);
assert.equal(isBootLauncher({ section: 'tools', tags: ['companion'] }), false);
assert.equal(isBootLauncher({ section: 'apps', tags: ['boot-menu'] }), false);

const dual = {
	id: 'dual-boot',
	name: 'Dual',
	section: 'tools',
	tags: ['boot-menu'],
	firmware_lines: ['1.3', '1.4'],
	compatible: ['target'],
	compatible_firmware: { target: ['1.3'] },
	no_boot: { target: ['1.4'] },
	compatible_versions: { target: '9.9' }
};
const only14 = {
	id: 'only14-boot',
	name: 'Only14',
	section: 'tools',
	tags: ['boot-menu'],
	firmware_lines: ['1.4'],
	compatible: ['target']
};

// bootFirmwareState: all four outcomes + fail precedence + only-1.4 import + no compatible_versions inference.
assert.equal(bootFirmwareState(dual, 'missing', '1.3'), 'none');
assert.equal(bootFirmwareState(dual, 'target', '1.4'), 'fail', 'no_boot wins over everything else');
assert.equal(
	bootFirmwareState(
		{ ...dual, no_boot: { target: ['1.4'] }, compatible_firmware: { target: ['1.3', '1.4'] } },
		'target',
		'1.4',
		{ versions: '1.0', versions_1_4: '2.0' }
	),
	'fail',
	'no_boot wins over imported versions and compatible_firmware'
);
assert.equal(bootFirmwareState(dual, 'target', '1.3'), 'ok', 'compatible_firmware positive');
assert.equal(
	bootFirmwareState(
		{ ...dual, compatible_firmware: undefined, no_boot: undefined },
		'target',
		'1.3',
		{ versions: '1.0' }
	),
	'ok',
	'imported versions map to 1.3 on a dual launcher'
);
assert.equal(
	bootFirmwareState(
		{ ...dual, compatible_firmware: undefined, no_boot: undefined },
		'target',
		'1.4',
		{ versions: '1.0', versions_1_4: '2.0' }
	),
	'ok',
	'imported versions_1_4 maps to 1.4'
);
assert.equal(
	bootFirmwareState(only14, 'target', '1.4', { versions: '2.0' }),
	'ok',
	'imported versions map to 1.4 on an only-1.4 launcher'
);
assert.equal(
	bootFirmwareState(only14, 'target', '1.3', { versions: '2.0' }),
	'none',
	'1.3 is outside an only-1.4 launcher'
);
assert.equal(
	bootFirmwareState(
		{ ...dual, compatible_firmware: undefined, no_boot: undefined },
		'target',
		'1.3',
		null
	),
	'unknown',
	'compatible membership alone is unknown'
);
assert.equal(
	bootFirmwareState(
		{ ...dual, compatible_firmware: undefined, no_boot: undefined },
		'target',
		'1.3',
		{ versions: '' }
	),
	'unknown',
	'empty imported versions do not count as ok'
);
assert.equal(
	bootFirmwareState(dual, 'target', '1.3', null),
	'ok',
	'compatible_firmware still applies when no imported row'
);
assert.notEqual(
	bootFirmwareState(
		{ ...dual, compatible_firmware: undefined, no_boot: undefined },
		'target',
		'1.3',
		null
	),
	'ok'
);
assert.equal(
	bootFirmwareState(
		{
			...dual,
			compatible_firmware: undefined,
			no_boot: undefined,
			compatible_versions: { target: '9.9' }
		},
		'target',
		'1.3',
		null
	),
	'unknown',
	'compatible_versions alone never becomes ok'
);

const bareDual = { ...dual, compatible_firmware: undefined, no_boot: undefined };
assert.equal(
	bootFirmwareState(bareDual, 'target', '1.4', null, ['1.3']),
	'none',
	'excluded target firmware line returns none'
);
assert.equal(
	bootFirmwareState(bareDual, 'target', '1.3', null, ['1.3']),
	'unknown',
	'matching target firmware line stays unknown'
);
assert.equal(
	bootFirmwareState(bareDual, 'target', '1.3', null, []),
	'unknown',
	'empty target firmware_lines keeps unknown'
);
assert.equal(
	bootFirmwareState(dual, 'target', '1.3', null, ['1.4']),
	'ok',
	'recorded positive overrides target firmware exclusion'
);
assert.equal(
	bootFirmwareState(dual, 'target', '1.4', null, ['1.3']),
	'fail',
	'recorded failure overrides target firmware exclusion'
);

// Inline fixture: exact logic checks independent of catalog data edits.
const fixtureMods = [
	{ id: 'zulu-boot', name: 'Zulu', section: 'tools', tags: ['boot-menu'], compatible: [] },
	{ id: 'old-boot', name: 'Old', section: 'tools', tags: ['boot-menu'], archived: true, compatible: [] },
	{
		id: 'hs-boot',
		name: 'HS Boot',
		section: 'tools',
		tags: ['boot-menu'],
		firmware_lines: ['1.3', '1.4'],
		compatible: ['app-exp'],
		compatible_firmware: { 'app-exp': ['1.3'] },
		no_boot: { 'app-exp': ['1.4'] }
	},
	{
		id: 'mpselector',
		name: 'MP Selector',
		section: 'tools',
		tags: ['boot-menu'],
		firmware_lines: ['1.4'],
		compatible: ['app-both']
	},
	{
		id: 'sampleboot',
		name: 'SampleBoot',
		section: 'tools',
		tags: ['boot-menu'],
		firmware_lines: ['1.3', '1.4'],
		compatible: ['app-both', 'app-13', 'app-plain-ver', 'app-exp'],
		compatible_versions: { 'app-plain-ver': '0.2+' },
		compatible_firmware: { 'app-13': ['1.3'] }
	},
	{ id: 'alpha-boot', name: 'Alpha', section: 'tools', tags: ['boot-menu'], compatible: [] },
	{ id: 'app-both', name: 'Both', section: 'apps' },
	{ id: 'app-13', name: 'Only 1.3', section: 'mods' },
	{ id: 'app-plain-ver', name: 'Plain Ver', section: 'apps' },
	{ id: 'app-exp', name: 'Experimental', section: 'apps', status: 'experimental' }
];

const fixtureCompat = {
	sampleboot: {
		entries: {
			'app-both': { versions: '1.0', versions_1_4: '1.4' },
			'app-13': { versions: '0.9' }
		}
	},
	mpselector: {
		entries: {
			'app-both': { versions: '2.0' }
		}
	}
};

const fx = buildBootsMatrix(fixtureMods, fixtureCompat);
assert.deepEqual(
	fx.columns.map((c) => c.id),
	['sampleboot', 'mpselector', 'hs-boot', 'alpha-boot', 'zulu-boot', 'old-boot'],
	'preferred launchers first, then unlisted by name, archived last'
);
assert.equal(fx.stats.entries, 4);
assert.equal(fx.stats.launchers, 3, 'stats.launchers counts columns that have firmware lines');

const fxRow = (id) => fx.rows.find((r) => r.id === id);
assert.deepEqual(fxRow('app-both')?.cells.sampleboot?.firmware, ['1.3', '1.4']);
assert.deepEqual(fxRow('app-both')?.cells.sampleboot?.states, { '1.3': 'ok', '1.4': 'ok' });
assert.equal(fxRow('app-both')?.cells.sampleboot?.titles[''], '1.3: 1.0 · 1.4: 1.4');
assert.deepEqual(fxRow('app-both')?.cells.mpselector?.firmware, ['1.4']);
assert.equal(fxRow('app-both')?.cells.mpselector?.states['1.4'], 'ok');
assert.equal(fxRow('app-both')?.cells.mpselector?.titles['1.4'], '1.4: 2.0');
assert.equal(fxRow('app-both')?.cells['hs-boot'], null);

assert.deepEqual(fxRow('app-13')?.cells.sampleboot?.firmware, ['1.3']);
assert.equal(fxRow('app-13')?.cells.sampleboot?.states['1.3'], 'ok');
assert.equal(fxRow('app-13')?.cells.sampleboot?.states['1.4'], 'unknown');
assert.deepEqual(fxRow('app-plain-ver')?.cells.sampleboot?.firmware, []);
assert.deepEqual(fxRow('app-plain-ver')?.cells.sampleboot?.states, {
	'1.3': 'unknown',
	'1.4': 'unknown'
});
assert.match(
	fxRow('app-plain-ver')?.cells.sampleboot?.titles[''] ?? '',
	/Not confirmed on/,
	'compatible_versions do not become a positive firmware claim'
);

assert.deepEqual(fxRow('app-exp')?.cells['hs-boot']?.states, { '1.3': 'ok', '1.4': 'fail' });
assert.deepEqual(fxRow('app-exp')?.cells['hs-boot']?.firmware, ['1.3']);
assert.equal(fxRow('app-exp')?.cells['hs-boot']?.titles['1.4'], "Didn't boot on 1.4");
assert.equal(fxRow('app-exp')?.cells.sampleboot?.states['1.3'], 'unknown');
assert.equal(fxRow('app-exp')?.status, 'experimental');

// Matrix stats count listed pairs (ok/fail/unknown), not positives only.
assert.equal(fx.stats.fw13, 4, 'every listed 1.3 pair counts, including unknown');
assert.equal(fx.stats.fw14, 4, 'ok + unknown + fail on 1.4 across rows');

const fxAll = filterBootsMatrix(fx, '');
assert.equal(fxAll.rows.length, 4);
assert.deepEqual(
	fxAll.columns.map((c) => c.id),
	['sampleboot', 'mpselector', 'hs-boot'],
	'All view omits launchers with empty firmware_lines'
);
assert.ok(
	fxAll.columns.every((col) => col.firmware_lines.length > 0),
	'filtered columns never take the colspan=0 path'
);
assert.equal(fx.stats.entries, fxAll.rows.length, 'All rocker count matches All filter rows');
assert.equal(fx.stats.launchers, fxAll.columns.length);

const fx13 = filterBootsMatrix(fx, '1.3');
assert.deepEqual(fx13.rows.map((r) => r.id).sort(), ['app-13', 'app-both', 'app-exp', 'app-plain-ver']);
assert.deepEqual(
	fx13.columns.map((c) => c.id),
	['sampleboot', 'hs-boot'],
	'columns lacking 1.3 are hidden'
);
assert.deepEqual(fx13.columns.map((c) => c.firmware_lines), [['1.3'], ['1.3']]);
assert.ok(fx13.columns.every((col) => col.firmware_lines.length > 0));
assert.equal(fx.stats.fw13, fx13.rows.length, 'matrix fw13 matches 1.3 filter row count');

const fx14 = filterBootsMatrix(fx, '1.4');
assert.deepEqual(fx14.rows.map((r) => r.id).sort(), ['app-13', 'app-both', 'app-exp', 'app-plain-ver']);
assert.ok(fx14.columns.some((c) => c.id === 'mpselector'));
assert.ok(fx14.columns.every((c) => c.firmware_lines.length > 0 && c.firmware_lines.includes('1.4')));
assert.equal(fx.stats.fw14, fx14.rows.length);

// Live catalog invariants: survive community compatibility additions and compat.json refreshes.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataFile = path.join(root, 'src/lib/data.json');
if (!fs.existsSync(dataFile)) {
	const { execFileSync } = await import('node:child_process');
	execFileSync(process.execPath, [path.join(root, 'scripts/build-data.js')], { stdio: 'ignore' });
}

const mods = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
const compat = JSON.parse(fs.readFileSync(path.join(root, 'data/compat.json'), 'utf8'));
const byId = Object.fromEntries(mods.map((m) => [m.id, m]));
const matrix = buildBootsMatrix(mods, compat);

assert.ok(matrix.columns.length > 0, 'at least one boot launcher exists');

for (const row of matrix.rows) {
	for (const col of matrix.columns) {
		const cell = row.cells[col.id];
		const listed = (byId[col.id].compatible ?? []).includes(row.id);
		assert.equal(Boolean(cell), listed, `cell (${row.id}, ${col.id}) must match launcher.compatible`);
		if (cell) {
			assert.ok(cell.titles[''], `non-null cell (${row.id}, ${col.id}) has default tooltip`);
			assert.ok(cell.states && typeof cell.states === 'object', `cell (${row.id}, ${col.id}) has states`);
			for (const fw of cell.firmware) {
				assert.equal(cell.states[fw], 'ok', `.firmware stays positive-only (${row.id}, ${col.id}, ${fw})`);
			}
		}
	}
}

const all = filterBootsMatrix(matrix, '');
assert.equal(all.rows.length, matrix.stats.entries);
assert.equal(all.columns.length, matrix.stats.launchers);
assert.ok(
	all.columns.every((col) => col.firmware_lines.length > 0),
	'live All filter never exposes colspan=0 columns'
);

const allRowIds = new Set(matrix.rows.map((r) => r.id));
for (const fw of ['1.3', '1.4']) {
	const filtered = filterBootsMatrix(matrix, fw);
	const expectedStat = fw === '1.3' ? matrix.stats.fw13 : matrix.stats.fw14;
	assert.equal(filtered.rows.length, expectedStat);
	assert.ok(filtered.columns.every((col) => col.firmware_lines.length > 0 && col.firmware_lines.includes(fw)));
	const filteredIds = new Set(filtered.rows.map((r) => r.id));
	for (const id of filteredIds) assert.ok(allRowIds.has(id));
	for (const row of matrix.rows) {
		const hasFw = filtered.columns.some((col) => {
			const state = row.cells[col.id]?.states?.[fw];
			return state === 'ok' || state === 'fail' || state === 'unknown';
		});
		assert.equal(filteredIds.has(row.id), hasFw);
	}
}

console.log('boots-matrix tests passed');
