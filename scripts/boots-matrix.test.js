import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
	buildBootsMatrix,
	filterBootsMatrix,
	isBootLauncher
} from '../src/lib/boots-matrix.js';

assert.equal(isBootLauncher({ section: 'tools', tags: ['boot-menu'] }), true);
assert.equal(isBootLauncher({ section: 'tools', tags: ['companion'] }), false);
assert.equal(isBootLauncher({ section: 'apps', tags: ['boot-menu'] }), false);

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
assert.equal(fx.stats.links, 6);
assert.equal(fx.stats.fw13, 2);
assert.equal(fx.stats.fw14, 1);

const fxRow = (id) => fx.rows.find((r) => r.id === id);
assert.deepEqual(fxRow('app-both')?.cells.sampleboot?.firmware, ['1.3', '1.4']);
assert.equal(fxRow('app-both')?.cells.sampleboot?.titles[''], '1.3: 1.0 · 1.4: 1.4');
assert.deepEqual(fxRow('app-both')?.cells.mpselector?.firmware, ['1.4']);
assert.equal(fxRow('app-both')?.cells.mpselector?.titles['1.4'], '1.4: 2.0');
assert.equal(fxRow('app-both')?.cells['hs-boot'], null);

assert.deepEqual(fxRow('app-13')?.cells.sampleboot?.firmware, ['1.3']);
assert.deepEqual(fxRow('app-plain-ver')?.cells.sampleboot?.firmware, []);
assert.equal(fxRow('app-plain-ver')?.cells.sampleboot?.titles[''], '0.2+');
assert.deepEqual(fxRow('app-exp')?.cells['hs-boot']?.firmware, []);
assert.equal(fxRow('app-exp')?.cells['hs-boot']?.titles[''], 'Boots');
assert.equal(fxRow('app-exp')?.status, 'experimental');

assert.equal(filterBootsMatrix(fx, '').rows.length, 4);
assert.deepEqual(filterBootsMatrix(fx, '').dimmedLauncherIds, []);

const fx13 = filterBootsMatrix(fx, '1.3');
assert.deepEqual(fx13.rows.map((r) => r.id), ['app-both', 'app-13']);
assert.ok(!fx13.dimmedLauncherIds.includes('sampleboot'));
assert.ok(fx13.dimmedLauncherIds.includes('mpselector'));
assert.ok(fx13.dimmedLauncherIds.includes('hs-boot'));

const fx14 = filterBootsMatrix(fx, '1.4');
assert.deepEqual(fx14.rows.map((r) => r.id), ['app-both']);
assert.ok(!fx14.dimmedLauncherIds.includes('sampleboot'));
assert.ok(!fx14.dimmedLauncherIds.includes('mpselector'));
assert.ok(fx14.dimmedLauncherIds.includes('hs-boot'));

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
assert.equal(matrix.stats.launchers, matrix.columns.length);
assert.equal(matrix.stats.entries, matrix.rows.length);

let nonNullCells = 0;
for (const row of matrix.rows) {
	for (const col of matrix.columns) {
		const cell = row.cells[col.id];
		const listed = (byId[col.id].compatible ?? []).includes(row.id);
		assert.equal(Boolean(cell), listed, `cell (${row.id}, ${col.id}) must match launcher.compatible`);
		if (cell) {
			nonNullCells += 1;
			assert.ok(cell.titles[''], `non-null cell (${row.id}, ${col.id}) has default tooltip`);
		}
	}
}
assert.equal(matrix.stats.links, nonNullCells);

const all = filterBootsMatrix(matrix, '');
assert.equal(all.rows.length, matrix.rows.length);
assert.deepEqual(all.dimmedLauncherIds, []);

const allRowIds = new Set(matrix.rows.map((r) => r.id));
for (const fw of ['1.3', '1.4']) {
	const filtered = filterBootsMatrix(matrix, fw);
	const expectedStat = fw === '1.3' ? matrix.stats.fw13 : matrix.stats.fw14;
	assert.equal(filtered.rows.length, expectedStat);
	const filteredIds = new Set(filtered.rows.map((r) => r.id));
	for (const id of filteredIds) assert.ok(allRowIds.has(id));
	for (const row of matrix.rows) {
		const hasFw = Object.values(row.cells).some((cell) => cell?.firmware.includes(fw));
		assert.equal(filteredIds.has(row.id), hasFw);
	}
	const expectedDimmed = matrix.columns
		.filter((col) => !matrix.rows.some((row) => row.cells[col.id]?.firmware.includes(fw)))
		.map((col) => col.id);
	assert.deepEqual(filtered.dimmedLauncherIds, expectedDimmed);
}

console.log('boots-matrix tests passed');
