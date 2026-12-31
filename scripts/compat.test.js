import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { readCompat, updateCompat } from './compat.js';
import { buildBootsMatrix } from '../src/lib/boots-matrix.js';

const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'samplemods-compat-'));
const readmeDir = path.join(fixture, 'readme');
const samplebootReadme = path.join(readmeDir, 'sampleboot.md');
const mpselectorReadme = path.join(readmeDir, 'mpselector.md');
const output = path.join(fixture, 'compat.json');
const entries = [
	{ id: 'engine-ports', record: { name: 'Engine Ports', website: 'https://jazzyrhythmer.github.io/mpc-sample/' } },
	{ id: 'rhythmer-os', record: { name: 'RHYTHMER OS', website: 'http://jazzyrhythmer.github.io/mpc-sample' } },
	{ id: 'mpc-600-s', record: { repo: 'LA-2500/MPC-600-S' } },
	{ id: 'dfos', record: { name: 'DFOS', website: 'https://getdfos.com/' } },
	{ id: 'melodee-sample', record: { name: 'Melodee', repo: 'keremimo/melodee-sample' } },
	{ id: 'mpc-simple', record: { name: 'MPC Simple', website: 'https://mpcsimple.com/' } }
];
const header = '| System | Versions | Status | Checked by | Notes | From |\n|---|---|---|---|---|---|';
const samplebootTable = [
	'# SampleBoot',
	'## Works with',
	'Current compatibility:',
	'',
	header,
	'| MPC 600 S | v1.7b | Works | Tested | Needs `sampleboot.inplace`; see [setup](https://example.com/setup). | [GitHub](https://github.com/la-2500/mpc-600-s) |',
	'| Stock firmware | 1.3.0 | Works | Tested | | Akai Professional |',
	'| Rhythmer OS | 0.2.0 | Works | User report | Keep **both** folders at the root. | [Site](https://jazzyrhythmer.github.io/mpc-sample/) |',
	'| ODDFORM | 1.2.0 beta | Works | User report | | – |',
	'',
	'## Other systems',
	header,
	'| MPC 600 S | older | Works | Tested | | [GitHub](https://github.com/la-2500/mpc-600-s) |'
].join('\n');

const matrixHeader = '| System | Firmware 1.3.0.12 | Firmware 1.4.0.8 | Checked by | Notes | From |\n|---|---|---|---|---|---|';
const samplebootMatrix = [
	'## Works with',
	'',
	matrixHeader,
	'| Stock firmware | ✓ | ✓ | Tested | On 1.4, checked in the emulator | Akai Professional |',
	'| Melodee | 0.1.0 – 0.10.3 | – | Tested | Replace its folder | [GitHub](https://github.com/keremimo/melodee-sample) |',
	'| DFOS | V.0.1.105 | – | Tested | | – |',
	'| MPC 600 S | v1.7b – v2.0K | Not yet | Tested | | [GitHub](https://github.com/la-2500/mpc-600-s) |',
	'| Rhythmer OS | Not yet | 0.3.0 | User report | | [Site](https://jazzyrhythmer.github.io/mpc-sample/) |',
	'| MPC Simple | – | ✓ | Tested | | [Site](https://mpcsimple.com/) |'
].join('\n');

function mpselectorTable(akaiVersion) {
	return [
		'# MP Selector',
		`### Opened on Akai ${akaiVersion}`,
		'',
		'| Firmware | Version |',
		'| --- | --- |',
		'| [Melodee](https://github.com/keremimo/melodee-sample/releases) | 0.8.3 |',
		'| [MPC Simple](https://mpcsimple.com) | 1.0 Beta 11 |',
		'| [Rhythmer OS](https://jazzyrhythmer.github.io/mpc-sample) | 0.3.0 |',
		'| [Missing Mod](https://github.com/nobody/missing-mod) | 9.9.9 |',
		'',
		'### Not on Akai yet',
		'',
		'- ignored'
	].join('\n');
}

try {
	fs.mkdirSync(readmeDir);
	fs.writeFileSync(samplebootReadme, samplebootTable);
	updateCompat(fixture, entries, new Date('2026-11-23T23:59:59Z'));
	const original = fs.readFileSync(output, 'utf8');
	const expectedSampleboot = {
		source: 'https://github.com/pxcm/SampleBoot#works-with',
		updated: '2026-11-23',
		entries: {
			'mpc-600-s': { versions: 'v1.7b', status: 'Works', checked_by: 'Tested', notes: 'Needs sampleboot.inplace; see setup.' },
			'rhythmer-os': { versions: '0.2.0', status: 'Works', checked_by: 'User report', notes: 'Keep both folders at the root.' }
		}
	};
	const snapshot = JSON.parse(original).sampleboot;
	assert.deepEqual(snapshot, expectedSampleboot);
	assert.deepEqual(Object.keys(snapshot.entries), Object.keys(expectedSampleboot.entries));

	fs.utimesSync(output, 1000000, 1000000);
	updateCompat(fixture, entries, new Date('2026-11-24T00:00:00Z'));
	assert.equal(fs.readFileSync(output, 'utf8'), original);
	assert.equal(fs.statSync(output).mtimeMs, 1000000000, 'unchanged entries must not rewrite the file');

	const warnings = [];
	const warn = console.warn;
	console.warn = (message) => warnings.push(message);
	try {
		fs.writeFileSync(samplebootReadme, '# SampleBoot');
		updateCompat(fixture, entries);
		fs.writeFileSync(samplebootReadme, `## Works with\n\n${header}\n| ODDFORM | 1.2.0 beta | Works | User report | | – |`);
		updateCompat(fixture, entries);
	} finally {
		console.warn = warn;
	}
	assert.equal(warnings.length, 2);
	assert.equal(fs.readFileSync(output, 'utf8'), original, 'missing and unmatched tables preserve the snapshot');
	assert.equal(fs.statSync(output).mtimeMs, 1000000000);

	// Restore SampleBoot README, add MP Selector with /releases link + heading version change.
	fs.writeFileSync(samplebootReadme, samplebootTable);
	fs.writeFileSync(mpselectorReadme, mpselectorTable('1.4.0.8'));
	updateCompat(fixture, entries, new Date('2026-11-27T12:00:00Z'));
	let data = JSON.parse(fs.readFileSync(output, 'utf8'));
	assert.deepEqual(data.sampleboot, expectedSampleboot, 'SampleBoot block stays byte-identical when only mpselector is new');
	assert.equal(data.mpselector.source, 'https://github.com/fomoPhil/mpselector#opened-on-akai-1408');
	assert.equal(data.mpselector.updated, '2026-11-27');
	assert.deepEqual(data.mpselector.entries, {
		'melodee-sample': { versions: '0.8.3', status: 'Works', checked_by: '', notes: '' },
		'mpc-simple': { versions: '1.0 Beta 11', status: 'Works', checked_by: '', notes: '' },
		'rhythmer-os': { versions: '0.3.0', status: 'Works', checked_by: '', notes: '' }
	});

	fs.writeFileSync(mpselectorReadme, mpselectorTable('1.5.0.0'));
	updateCompat(fixture, entries, new Date('2026-11-28T12:00:00Z'));
	data = JSON.parse(fs.readFileSync(output, 'utf8'));
	assert.equal(data.mpselector.source, 'https://github.com/fomoPhil/mpselector#opened-on-akai-1500');
	assert.equal(data.mpselector.updated, '2026-11-28');
	assert.deepEqual(data.sampleboot, expectedSampleboot, 'heading-version change must not rewrite SampleBoot');
	assert.deepEqual(Object.keys(data.mpselector.entries), ['melodee-sample', 'mpc-simple', 'rhythmer-os']);

	fs.writeFileSync(samplebootReadme, samplebootMatrix);
	updateCompat(fixture, entries, new Date('2026-11-29T12:00:00Z'));
	const updated = readCompat(fixture).sampleboot;
	assert.equal(updated.updated, '2026-11-29');
	assert.deepEqual(updated.entries, {
		'melodee-sample': { versions: '0.1.0 – 0.10.3', status: 'Works', checked_by: 'Tested', notes: 'Replace its folder' },
		'dfos': { versions: 'V.0.1.105', status: 'Works', checked_by: 'Tested', notes: '' },
		'mpc-600-s': { versions: 'v1.7b – v2.0K', status: 'Works', checked_by: 'Tested', notes: '' },
		'rhythmer-os': { versions: 'Not yet', status: 'Not yet', checked_by: 'User report', notes: '', versions_1_4: '0.3.0' },
		'mpc-simple': { versions: '–', status: '–', checked_by: 'Tested', notes: '', versions_1_4: '✓' }
	});
	assert.deepEqual(updated.stock, { versions: '✓', status: 'Works', checked_by: 'Tested', notes: 'On 1.4, checked in the emulator', versions_1_4: '✓' });

	const matrixSnapshot = fs.readFileSync(output, 'utf8');
	fs.utimesSync(output, 1000000, 1000000);
	updateCompat(fixture, entries, new Date('2026-11-30T12:00:00Z'));
	assert.equal(fs.statSync(output).mtimeMs, 1000000000, 'unchanged matrix does not rewrite the file');
	warnings.length = 0;
	console.warn = (message) => warnings.push(message);
	try {
		fs.writeFileSync(samplebootReadme, samplebootMatrix.replace('Firmware 1.4.0.8', 'Other firmware'));
		fs.writeFileSync(mpselectorReadme, mpselectorTable('1.5.0.0').replace('| Firmware | Version |', '| System | Build |'));
		updateCompat(fixture, entries);
	} finally {
		console.warn = warn;
	}
	assert.deepEqual(warnings, [
		'::warning::compat sampleboot: table headers changed (System | Firmware 1.3.0.12 | Other firmware | Checked by | Notes | From)',
		'::warning::compat mpselector: table headers changed (System | Build)'
	]);
	assert.equal(fs.readFileSync(output, 'utf8'), matrixSnapshot);
	assert.equal(fs.statSync(output).mtimeMs, 1000000000, 'unknown headers do not rewrite the file');

	fs.writeFileSync(samplebootReadme, samplebootTable);
	fs.writeFileSync(mpselectorReadme, mpselectorTable('1.5.0.0'));
	updateCompat(fixture, entries, new Date('2026-12-01T12:00:00Z'));
	assert.deepEqual(readCompat(fixture).sampleboot, { ...expectedSampleboot, updated: '2026-12-01' });

	// A manual version label alone is not firmware evidence. Only show the imported build.
	const target = { id: 'demo', name: 'Demo', section: 'apps', firmware_lines: ['1.4'] };
	const launcher = {
		id: 'mpselector', name: 'Launcher', section: 'tools', tags: ['boot-menu'],
		firmware_lines: ['1.4'], compatible: ['demo'], compatible_versions: { demo: '1.0 (source build)' }
	};
	const confirmed = { ...launcher, compatible_firmware: { demo: ['1.4'] } };
	const cell = (tool, snapshot) => buildBootsMatrix([tool, target], snapshot).rows[0].cells.mpselector;
	assert.equal(cell(launcher).states['1.4'], 'unknown');
	assert.equal(cell(confirmed).states['1.4'], 'ok');
	assert.equal(cell(confirmed).titles['1.4'], 'Boots on 1.4');
	fs.writeFileSync(mpselectorReadme, [
		'### Tested firmware', '', '| Firmware | Version | What it is |', '| --- | --- | --- |',
		'| [Demo](https://example.org/demo) | 2.0 | Example |'
	].join('\n'));
	updateCompat(fixture, [...entries, { id: 'demo', record: { website: 'https://example.org/demo' } }]);
	const imported = readCompat(fixture);
	assert.equal(cell(launcher, imported).states['1.4'], 'ok');
	assert.equal(cell(confirmed, imported).titles['1.4'], 'Boots on 1.4 (2.0)');
	const blocked = cell({ ...confirmed, no_boot: { demo: ['1.4'] } }, imported);
	assert.equal(blocked.states['1.4'], 'fail');
	assert.equal(blocked.titles['1.4'], "Didn't boot on 1.4");
	assert.deepEqual(blocked.firmware, []);

	const tested = [
		'### Tested firmware',
		'',
		'| Firmware | Version | What it is |',
		'| --- | --- | --- |',
		'| [DFOS](https://getdfos.com/) | 9.8 Beta | A description, not a test note. |',
		'| [Melodee](https://github.com/keremimo/melodee-sample/releases) | 7.6 | Example |',
		'',
		'### Needs a card of its own',
		'| Firmware | Version | What it is |',
		'| --- | --- | --- |',
		'| [MPC Simple](https://mpcsimple.com/) | 8.7 | Excluded |'
	].join('\n');
	fs.writeFileSync(mpselectorReadme, tested);
	updateCompat(fixture, entries, new Date('2026-12-05T00:00:00Z'));
	assert.deepEqual(readCompat(fixture).mpselector, {
		source: 'https://github.com/fomoPhil/mpselector#tested-firmware',
		updated: '2026-12-05',
		entries: {
			dfos: { versions: '9.8 Beta', status: 'Works', checked_by: '', notes: '' },
			'melodee-sample': { versions: '7.6', status: 'Works', checked_by: '', notes: '' }
		}
	});

	// The expanded MP Selector table must replace the old snapshot in full.
	// Catalog records are fixed fixtures: this does not pin the live catalog's size.
	const openedProjects = [
		['mp-doom', { website: 'https://philwoolley.com/mpdoom/' }, '1.0.4'],
		['dfos', { website: 'https://getdfos.com/' }, '0.1.105 Beta'],
		['melodee-sample', { repo: 'keremimo/melodee-sample' }, '0.12.0'],
		['mpc-simple', { website: 'https://mpcsimple.com/' }, '1.0 Beta 15'],
		['sampqol-os', { repo: 'snarebes/SampQOL-OS' }, '0.5.1'],
		['arpeggigator', { repo: 'OSCILLUNE/ArpeggiGator' }, '0.1.2.1'],
		['minimod', { repo: 'ioma8/mpc-minimod' }, '0.12.0'],
		['mpc-calculator', { repo: '2wenty2wo/MPC-Calculator' }, '0.1.1-beta'],
		['rhythmer-os', { website: 'https://jazzyrhythmer.github.io/mpc-sample/' }, '0.3.0'],
		['hdslaveos', { repo: 'hdslave/hdslaveOS' }, '0.11.0-hdslave.1'],
		['epicycle', { repo: 'tubedigga/EPICYCLE' }, '0.3.16-pos-clean'],
		['mpc-600-s', { repo: 'LA-2500/MPC-600-S' }, '2.1'],
		['mpctracker', { repo: 'jeffwebb-to/mpc-sample-tracker' }, '0.1.1'],
		['mpc-furnace', { repo: 'garrettjwilke/mpc-furnace' }, '1.0.0'],
		['beat-train', { repo: 'drose030/beat-train-mpc-sample' }, '1.6'],
		['mpc-cavestory', { repo: 'garrettjwilke/mpc-cavestory' }, '1.0.0'],
		['mpc-tic80', { repo: 'garrettjwilke/mpc-tic80' }, '1.0.0'],
		['mpc-gen1recomp', { repo: 'garrettjwilke/mpc-gen1recomp' }, '1.0.1']
	];
	fs.copyFileSync(new URL('./fixtures/mpselector-table.md', import.meta.url), mpselectorReadme);
	updateCompat(fixture, openedProjects.map(([id, record]) => ({ id, record })), new Date('2026-12-06T00:00:00Z'));
	const expanded = readCompat(fixture).mpselector;
	assert.deepEqual(Object.fromEntries(Object.entries(expanded.entries).map(([id, row]) => [id, row.versions])),
		Object.fromEntries(openedProjects.map(([id, , version]) => [id, version])), 'every row and version in the expanded table is imported');
	for (const row of Object.values(expanded.entries)) {
		assert.equal(row.notes, '', 'do not guess per-row notes from shared introductory prose');
		assert.equal(row.checked_by, '', 'a table without a checker column must not invent one');
	}

	console.log('Compatibility checks passed: both SampleBoot layouts, MP Selector, no-op writes and snapshot preservation.');
} finally {
	fs.rmSync(fixture, { recursive: true, force: true });
}
