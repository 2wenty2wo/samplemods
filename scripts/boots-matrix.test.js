import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
	buildBootsMatrix,
	filterBootsMatrix,
	isBootLauncher
} from '../src/lib/boots-matrix.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataFile = path.join(root, 'src/lib/data.json');
if (!fs.existsSync(dataFile)) {
	const { execFileSync } = await import('node:child_process');
	execFileSync(process.execPath, [path.join(root, 'scripts/build-data.js')], { stdio: 'ignore' });
}

const mods = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
const compat = JSON.parse(fs.readFileSync(path.join(root, 'data/compat.json'), 'utf8'));

assert.equal(isBootLauncher({ section: 'tools', tags: ['boot-menu'] }), true);
assert.equal(isBootLauncher({ section: 'tools', tags: ['companion'] }), false);
assert.equal(isBootLauncher({ section: 'apps', tags: ['boot-menu'] }), false);

const launcher = mods.find((entry) => entry.id === 'sampleboot');
assert.deepEqual(buildBootsMatrix([
	{ ...launcher, id: 'first-custom', name: 'Zulu' },
	{ ...launcher, id: 'second-custom', name: 'Alpha' }
]).columns.map((column) => column.id), ['second-custom', 'first-custom'], 'unlisted launchers sort by name, not input order or id');

const matrix = buildBootsMatrix(mods, compat);

assert.equal(matrix.columns.length, 3);
assert.deepEqual(
	matrix.columns.map((c) => c.id),
	['sampleboot', 'mpselector', 'hs-boot']
);
assert.ok(!mods.some((entry) => ['mpc-boot-thingy', 'mpc-mix'].includes(entry.id)));
assert.equal(matrix.stats.entries, 20);
assert.equal(matrix.stats.links, 33);
assert.equal(matrix.stats.scopedCells, 24);
assert.equal(matrix.stats.fw13, 8);
assert.equal(matrix.stats.fw14, 14);

const am = matrix.rows.find((r) => r.id === 'am-mod');
assert.ok(am);
assert.ok(am.cells.sampleboot?.badges.some((b) => b.fw === '1.3'));
assert.equal(am.cells.mpselector, null);
assert.equal(am.cells['hs-boot']?.plainCheck, true);

for (const [id, launcherId] of [['epicycle', 'sampleboot'], ['hdslaveos', 'sampleboot'], ['fm-step', 'hs-boot']]) {
	const row = matrix.rows.find((r) => r.id === id);
	assert.equal(row?.cells[launcherId]?.plainCheck, true, `${id} has its maker-documented launcher link`);
	assert.equal(row?.status, 'experimental');
}

const consoleRow = matrix.rows.find((r) => r.id === 'console-mpc');
assert.ok(consoleRow);
assert.equal(consoleRow.cells.sampleboot?.plainVersion, '0.0.27 or later');
assert.equal(consoleRow.cells.sampleboot?.badges.length, 0);

const melodee = matrix.rows.find((r) => r.id === 'melodee-sample');
assert.ok(melodee);
assert.deepEqual(
	melodee.cells.sampleboot?.badges.map((b) => b.fw),
	['1.3', '1.4']
);
assert.ok(melodee.cells.mpselector?.badges.some((b) => b.fw === '1.4' && b.version === '0.8.3'));

const filtered14 = filterBootsMatrix(matrix, '1.4');
assert.equal(filtered14.rows.length, 14);
assert.ok(filtered14.dimmedLauncherIds.includes('hs-boot'));
assert.ok(!filtered14.dimmedLauncherIds.includes('sampleboot'));
assert.ok(!filtered14.dimmedLauncherIds.includes('mpselector'));

const filtered13 = filterBootsMatrix(matrix, '1.3');
assert.equal(filtered13.rows.length, 8);
assert.ok(filtered13.dimmedLauncherIds.includes('mpselector'));

const all = filterBootsMatrix(matrix, '');
assert.equal(all.rows.length, 20);
assert.deepEqual(all.dimmedLauncherIds, []);

console.log('boots-matrix tests passed');
