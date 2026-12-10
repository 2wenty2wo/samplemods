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

// Shared state rules: only explicit evidence confirms a firmware line; failure wins.
const dual = { firmware_lines: ['1.3', '1.4'], compatible: ['target'], compatible_versions: { target: '9.9' } };
const only14 = { ...dual, firmware_lines: ['1.4'] };
const positive = { ...dual, compatible_firmware: { target: ['1.3', '1.4'] } };
const failed = { ...positive, no_boot: { target: ['1.4'] } };
assert.equal(bootFirmwareState(dual, 'missing', '1.3'), 'none');
assert.equal(bootFirmwareState(dual, 'target', '1.3'), 'unknown');
assert.equal(bootFirmwareState(dual, 'target', '1.4', null, ['1.3']), 'none');
assert.equal(bootFirmwareState(dual, 'target', '1.3', null, []), 'unknown');
assert.equal(bootFirmwareState(positive, 'target', '1.3'), 'ok');
assert.equal(bootFirmwareState(dual, 'target', '1.3', { versions: '1.0' }), 'ok');
assert.equal(bootFirmwareState(dual, 'target', '1.4', { versions_1_4: '2.0' }), 'ok');
assert.equal(bootFirmwareState(failed, 'target', '1.4', { versions_1_4: '2.0' }), 'fail');
assert.equal(bootFirmwareState(failed, 'target', '1.4', null, ['1.3']), 'fail');
assert.equal(bootFirmwareState(positive, 'target', '1.3', null, ['1.4']), 'ok');
assert.equal(bootFirmwareState(only14, 'target', '1.4', { versions: '2.0' }), 'ok');
assert.equal(bootFirmwareState(only14, 'target', '1.3', { versions: '2.0' }), 'none');
for (const versions of ['', '–', '—', 'Not yet']) {
	assert.equal(bootFirmwareState(dual, 'target', '1.3', { versions }), 'unknown');
}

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
		compatible: ['app-exp']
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
		compatible_versions: { 'app-plain-ver': '0.2+' }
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
assert.equal(fx.stats.launchers, 3);
assert.equal(fx.stats.fw13, 4);
assert.equal(fx.stats.fw14, 4);

const fxRow = (id) => fx.rows.find((r) => r.id === id);
assert.deepEqual(fxRow('app-both')?.cells.sampleboot?.firmware, ['1.3', '1.4']);
assert.deepEqual(fxRow('app-both')?.cells.mpselector?.firmware, ['1.4']);
assert.equal(fxRow('app-both')?.cells.mpselector?.titles['1.4'], 'Boots on 1.4 (2.0)');
assert.equal(fxRow('app-both')?.cells['hs-boot'], null);

assert.deepEqual(fxRow('app-13')?.cells.sampleboot?.firmware, ['1.3']);
assert.deepEqual(fxRow('app-plain-ver')?.cells.sampleboot?.firmware, []);
assert.deepEqual(fxRow('app-exp')?.cells['hs-boot']?.firmware, []);
assert.equal(fxRow('app-exp')?.status, 'experimental');

assert.equal(filterBootsMatrix(fx, '').rows.length, 4);
assert.equal(filterBootsMatrix(fx, '').columns.length, 3);

const fx13 = filterBootsMatrix(fx, '1.3');
assert.deepEqual(fx13.rows.map((r) => r.id), ['app-both', 'app-exp', 'app-13', 'app-plain-ver']);
assert.deepEqual(fx13.columns.map((c) => c.id), ['sampleboot', 'hs-boot']);
assert.ok(fx13.columns.every((c) => c.firmware_lines.join() === '1.3'));

const fx14 = filterBootsMatrix(fx, '1.4');
assert.deepEqual(fx14.rows.map((r) => r.id), ['app-both', 'app-exp', 'app-13', 'app-plain-ver']);
assert.deepEqual(fx14.columns.map((c) => c.id), ['sampleboot', 'mpselector', 'hs-boot']);
assert.ok(fx14.columns.every((c) => c.firmware_lines.join() === '1.4'));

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
			assert.ok(col.firmware_lines.every((fw) => cell.titles[fw]), `cell (${row.id}, ${col.id}) has firmware tooltips`);
		}
	}
}

const all = filterBootsMatrix(matrix, '');
assert.equal(all.rows.length, matrix.stats.entries);
assert.equal(all.columns.length, matrix.stats.launchers);

const allRowIds = new Set(matrix.rows.map((r) => r.id));
for (const fw of ['1.3', '1.4']) {
	const filtered = filterBootsMatrix(matrix, fw);
	const expectedStat = fw === '1.3' ? matrix.stats.fw13 : matrix.stats.fw14;
	assert.equal(filtered.rows.length, expectedStat);
	const filteredIds = new Set(filtered.rows.map((r) => r.id));
	for (const id of filteredIds) assert.ok(allRowIds.has(id));
	for (const row of matrix.rows) {
		const hasFw = filtered.columns.some((col) => (row.cells[col.id]?.states[fw] ?? 'none') !== 'none');
		assert.equal(filteredIds.has(row.id), hasFw);
	}
	assert.ok(filtered.columns.every((col) => col.firmware_lines.join() === fw));
}

console.log('boots-matrix tests passed');
