import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
	effectiveFirmwareLines,
	firmwareMetaFromLines,
	formatBootDetailsLines,
	formatFirmwareLines,
	formatQuickFactsFirmware,
	launcherCompatMeta,
	launcherFirmwareByEntry
} from '../src/lib/firmware.js';
import { matchesFirmwareFilter } from '../src/lib/categories.js';

// Inline fixtures: exact logic without coupling to live catalog entries.
assert.deepEqual(effectiveFirmwareLines(['1.4'], ['1.3']), ['1.3', '1.4']);
assert.deepEqual(effectiveFirmwareLines(['1.3'], ['1.4']), ['1.3', '1.4']);
assert.deepEqual(effectiveFirmwareLines([], ['1.4']), ['1.4']);
assert.deepEqual(effectiveFirmwareLines(null, undefined), []);

assert.equal(formatFirmwareLines(['1.4', '1.3']), '1.3 · 1.4');
assert.equal(formatFirmwareLines(['1.3']), '1.3');
assert.equal(formatFirmwareLines(['1.4']), '1.4');
assert.equal(formatFirmwareLines([]), '');

// Quick Facts firmware avoids repeating "1.4" above generic "1.4.0+" / "1.4+" / "1.4.x" shorthands,
// while keeping exact 4-part builds and multi-line effective readouts.
assert.deepEqual(formatQuickFactsFirmware(['1.4'], '1.4.0+'), { primary: '1.4.0+', detail: '' });
assert.deepEqual(formatQuickFactsFirmware(['1.4'], '1.4+'), { primary: '1.4+', detail: '' });
assert.deepEqual(formatQuickFactsFirmware(['1.4'], '1.4.x'), { primary: '1.4.x', detail: '' });
assert.deepEqual(formatQuickFactsFirmware(['1.4'], '1.4'), { primary: '1.4', detail: '' });
assert.deepEqual(formatQuickFactsFirmware(['1.3'], '1.3.0'), { primary: '1.3.0', detail: '' });
assert.deepEqual(formatQuickFactsFirmware(['1.4'], '1.4.0.8'), { primary: '1.4', detail: '1.4.0.8' });
assert.deepEqual(formatQuickFactsFirmware(['1.3'], '1.3.0.12'), { primary: '1.3', detail: '1.3.0.12' });
assert.deepEqual(formatQuickFactsFirmware(['1.3', '1.4'], '1.3.0.12'), { primary: '1.3 · 1.4', detail: '1.3.0.12' });
assert.deepEqual(formatQuickFactsFirmware(['1.3', '1.4'], '1.4.0+'), { primary: '1.3 · 1.4', detail: '1.4.0+' });
assert.deepEqual(formatQuickFactsFirmware(['1.4'], ''), { primary: '1.4', detail: '' });
assert.deepEqual(formatQuickFactsFirmware([], '1.2'), { primary: '1.2', detail: '' });
assert.deepEqual(formatQuickFactsFirmware([], ''), { primary: '', detail: '' });

assert.deepEqual(firmwareMetaFromLines(['1.3', '1.4']), {
	firmware_lines: ['1.3', '1.4'],
	firmware_status: '1.4',
	firmware_label: 'FW 1.3 · 1.4'
});
assert.deepEqual(firmwareMetaFromLines(['1.3']), {
	firmware_lines: ['1.3'],
	firmware_status: '1.3',
	firmware_label: 'FW 1.3'
});
assert.deepEqual(firmwareMetaFromLines([]), {
	firmware_lines: [],
	firmware_status: null,
	firmware_label: null
});

const fxMods = [
	{
		id: 'launcher-14',
		name: 'Launcher 14',
		section: 'tools',
		tags: ['boot-menu'],
		firmware_lines: ['1.4'],
		compatible: ['game-13', 'game-unstated']
	},
	{
		id: 'launcher-dual',
		name: 'Launcher Dual',
		section: 'tools',
		tags: ['boot-menu'],
		firmware_lines: ['1.3', '1.4'],
		compatible: ['app-dual']
	},
	{ id: 'game-13', name: 'Game 13', section: 'games', firmware_lines: ['1.3'] },
	{ id: 'game-unstated', name: 'Game Unstated', section: 'games', firmware_lines: [] },
	{ id: 'app-dual', name: 'App Dual', section: 'apps', firmware_lines: ['1.3'] }
];

const fxCompat = {
	'launcher-14': {
		source: 'https://example.com/launcher#opened-on-akai-1408',
		entries: {
			'game-13': { versions: '1.0.4', status: 'Works', checked_by: '', notes: '' },
			'game-unstated': { versions: '1.0.0', status: 'Works', checked_by: '', notes: '' }
		}
	},
	'launcher-dual': {
		source: 'https://example.com/dual#works-with',
		entries: {
			'app-dual': { versions: '0.1 – 0.5', versions_1_4: '0.5', status: 'Works', checked_by: '', notes: '' }
		}
	}
};

const byEntry = launcherFirmwareByEntry(fxMods, fxCompat);
assert.deepEqual(byEntry.get('game-13'), ['1.4']);
assert.deepEqual(byEntry.get('game-unstated'), ['1.4']);
assert.deepEqual(byEntry.get('app-dual'), ['1.3', '1.4']);

const mergedGame13 = firmwareMetaFromLines(effectiveFirmwareLines(['1.3'], byEntry.get('game-13')));
assert.equal(mergedGame13.firmware_label, 'FW 1.3 · 1.4');
assert.equal(matchesFirmwareFilter(mergedGame13, '1.4'), true);
assert.equal(matchesFirmwareFilter(mergedGame13, '1.3'), true);
assert.equal(matchesFirmwareFilter(mergedGame13, 'none'), false);

const meta = launcherCompatMeta(fxCompat);
assert.deepEqual(meta['launcher-14'], {
	source: 'https://example.com/launcher#opened-on-akai-1408',
	fw14Build: '1.4.0.8',
	only14: true
});
assert.deepEqual(meta['launcher-dual'], {
	source: 'https://example.com/dual#works-with',
	fw14Build: null,
	only14: false
});

assert.deepEqual(
	formatBootDetailsLines('Game 13', 'Launcher 14', fxCompat['launcher-14'].entries['game-13'], meta['launcher-14']),
	['Game 13 1.0.4 booted on 1.4.0.8 with Launcher 14']
);
assert.deepEqual(
	formatBootDetailsLines('App Only', 'Launcher Dual', { versions: '0.1 – 0.5' }, meta['launcher-dual']),
	['App Only 0.1 – 0.5 booted on 1.3 with Launcher Dual'],
	'explicitly scopes imported dual-launcher versions to 1.3'
);
assert.deepEqual(
	formatBootDetailsLines('App Dual', 'Launcher Dual', fxCompat['launcher-dual'].entries['app-dual'], meta['launcher-dual']),
	['App Dual 0.1 – 0.5 booted on 1.3 with Launcher Dual', 'App Dual 0.5 booted on 1.4 with Launcher Dual']
);
assert.deepEqual(
	formatBootDetailsLines('App Failed 1.4', 'Launcher Dual', { versions: '0.1 – 0.5' }, meta['launcher-dual'], ['1.4']),
	['App Failed 1.4 0.1 – 0.5 booted on 1.3 with Launcher Dual', "Didn't boot on 1.4"],
	'appends plain failed-firmware line without inventing issue numbers'
);
assert.deepEqual(
	formatBootDetailsLines('App Conflict', 'Launcher Dual', fxCompat['launcher-dual'].entries['app-dual'], meta['launcher-dual'], ['1.4']),
	['App Conflict 0.1 – 0.5 booted on 1.3 with Launcher Dual', "Didn't boot on 1.4"],
	'no_boot overrides conflicting positive 1.4 line'
);
assert.deepEqual(
	formatBootDetailsLines('Game 13', 'Launcher 14', fxCompat['launcher-14'].entries['game-13'], meta['launcher-14'], ['1.4']),
	["Didn't boot on 1.4"],
	'no_boot overrides only-1.4 positive line'
);
assert.deepEqual(
	formatBootDetailsLines('App No Row', 'Launcher Dual', null, meta['launcher-dual'], ['1.4', '1.3']),
	["Didn't boot on 1.3", "Didn't boot on 1.4"],
	'renders failed-firmware lines in canonical order even without a compat row'
);
assert.deepEqual(
	formatBootDetailsLines('App Manual 1.3', 'Launcher Dual', { versions: 'v211' }, meta['launcher-dual'], {
		imported: false,
		okLines: ['1.3']
	}),
	['App Manual 1.3 v211 boots on 1.3 with Launcher Dual'],
	'manual compatible_versions row cites only confirmed firmware lines'
);
assert.deepEqual(
	formatBootDetailsLines('App Manual Unknown', 'Launcher Dual', { versions: 'v1.0' }, meta['launcher-dual'], {
		imported: false,
		okLines: []
	}),
	['Version noted: App Manual Unknown v1.0 (firmware not confirmed)'],
	'manual compatible_versions row never asserts positive boot when firmware is unknown'
);

// Live catalog invariants (no named entries, no hardcoded counts or version strings).
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataFile = path.join(root, 'src/lib/data.json');
if (!fs.existsSync(dataFile)) {
	const { execFileSync } = await import('node:child_process');
	execFileSync(process.execPath, [path.join(root, 'scripts/build-data.js')], { stdio: 'ignore' });
}
const mods = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
const compat = JSON.parse(fs.readFileSync(path.join(root, 'data/compat.json'), 'utf8'));
const liveReported = launcherFirmwareByEntry(mods, compat);

for (const mod of mods) {
	const reported = liveReported.get(mod.id) ?? [];
	for (const fw of reported) {
		assert.ok(mod.firmware_lines.includes(fw), `${mod.id}: effective firmware_lines includes launcher-reported ${fw}`);
	}
	const expected = firmwareMetaFromLines(mod.firmware_lines);
	assert.deepEqual(
		{ firmware_lines: mod.firmware_lines, firmware_status: mod.firmware_status, firmware_label: mod.firmware_label },
		expected,
		`${mod.id}: firmware metadata matches unified format`
	);
}

console.log('firmware tests passed');
