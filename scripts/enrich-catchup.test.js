import assert from 'node:assert/strict';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { shouldCatchUpEnrich } from './enrich-catchup.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const script = path.join(root, 'scripts', 'enrich-catchup.js');
const runCli = (...args) =>
	spawnSync(process.execPath, [script, ...args], { encoding: 'utf8', cwd: root });

const now = Date.parse('2026-11-18T12:00:00.000Z');

assert.equal(
	shouldCatchUpEnrich({ lastSuccessAt: null, now, hasActiveRun: false }),
	true,
	'no prior success should trigger'
);
assert.equal(
	shouldCatchUpEnrich({
		lastSuccessAt: '2026-11-18T04:59:00.000Z',
		now,
		hasActiveRun: false
	}),
	true,
	'older than 7h should trigger'
);
assert.equal(
	shouldCatchUpEnrich({
		lastSuccessAt: '2026-11-18T05:01:00.000Z',
		now,
		hasActiveRun: false
	}),
	false,
	'fresher than 7h should skip'
);
assert.equal(
	shouldCatchUpEnrich({
		lastSuccessAt: '2026-11-17T00:00:00.000Z',
		now,
		hasActiveRun: true
	}),
	false,
	'active enrich run must skip even when overdue'
);
assert.equal(
	shouldCatchUpEnrich({ lastSuccessAt: 'not-a-date', now, hasActiveRun: false }),
	true,
	'unparseable last success should trigger'
);
assert.equal(
	shouldCatchUpEnrich({
		lastSuccessAt: '2026-11-17T00:00:00.000Z',
		now: new Date('2026-11-18T12:00:00.000Z'),
		hasActiveRun: false
	}),
	true,
	'Date now argument is accepted'
);

const trigger = runCli('--last', '2020-01-01T00:00:00.000Z', '--active', '0');
assert.equal(trigger.status, 0);
assert.match(trigger.stdout, /^trigger$/m);

const skipActive = runCli('--last', '', '--active', '2');
assert.equal(skipActive.status, 1);
assert.match(skipActive.stdout, /^skip$/m);

const skipFresh = runCli('--last', new Date().toISOString());
assert.equal(skipFresh.status, 1);
assert.match(skipFresh.stdout, /^skip$/m);

console.log(
	'Enrich catch-up checks passed: overdue, fresh, active-run skip, missing/invalid last success, CLI.'
);
