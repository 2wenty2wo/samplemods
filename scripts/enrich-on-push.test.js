import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {
	collectEntryYamlChanges,
	extractRepoField,
	isEntryYamlPath,
	repoFieldChanged,
	shouldEnrichOnPush
} from './enrich-on-push.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const script = path.join(root, 'scripts', 'enrich-on-push.js');
const runCli = (cwd, ...args) =>
	spawnSync(process.execPath, [script, ...args], { encoding: 'utf8', cwd });

assert.equal(isEntryYamlPath('data/plugins/mpc-vst-plaits/plugin.yaml'), true);
assert.equal(isEntryYamlPath('data/apps/dfos/app.yaml'), true);
assert.equal(isEntryYamlPath('data/github.json'), false);
assert.equal(isEntryYamlPath('data/readme/foo.md'), false);
assert.equal(isEntryYamlPath('data/plugins/foo/screenshots/bar.png'), false);

assert.equal(extractRepoField('name: X\nrepo: owner/name\n'), 'owner/name');
assert.equal(extractRepoField("repo: 'owner/name'\n"), 'owner/name');
assert.equal(extractRepoField('description: repo: not this\n'), '');
assert.equal(repoFieldChanged('repo: a/b\n', 'repo: a/c\n'), true);
assert.equal(repoFieldChanged('repo: a/b\n', 'repo: a/b\n'), false);
assert.equal(repoFieldChanged('', 'repo: a/b\n'), true);
assert.equal(repoFieldChanged('repo: a/b\n', 'repo: a/b\nreadme_path: ports/x/README.md\n'), true, 'adding readme_path refreshes the README cache');
assert.equal(repoFieldChanged('repo: a/b\nreadme_path: a.md\n', 'repo: a/b\nreadme_path: b.md\n'), true);
assert.equal(repoFieldChanged('repo: a/b\nreadme_path: a.md\nname: X\n', 'repo: a/b\nreadme_path: a.md\nname: Y\n'), false);

assert.equal(
	shouldEnrichOnPush({
		changes: [{ path: 'data/plugins/new/plugin.yaml', status: 'A' }]
	}),
	true,
	'added entry yaml triggers'
);
assert.equal(
	shouldEnrichOnPush({
		changes: [{ path: 'data/plugins/x/plugin.yaml', status: 'M', repoChanged: true }]
	}),
	true,
	'repo: change triggers'
);
assert.equal(
	shouldEnrichOnPush({
		changes: [{ path: 'data/plugins/x/plugin.yaml', status: 'M', repoChanged: false }]
	}),
	true,
	'changed listing refreshes its own repository'
);
assert.equal(
	shouldEnrichOnPush({
		changes: [{ path: 'data/plugins/x/plugin.yaml', status: 'D' }]
	}),
	true,
	'deletion prunes stale caches without a full sweep'
);
assert.equal(
	shouldEnrichOnPush({
		changes: [
			{
				path: 'data/tools/y/tool.yaml',
				oldPath: 'data/tools/x/tool.yaml',
				status: 'R',
				repoChanged: false
			}
		]
	}),
	true,
	'renamed entry triggers'
);
assert.equal(
	shouldEnrichOnPush({
		changes: [{ path: 'data/plugins/new/plugin.yaml', status: 'A' }],
		actor: 'github-actions[bot]',
		commitMessage: 'chore: refresh GitHub metadata'
	}),
	false,
	'enrich bot commit never re-triggers'
);
assert.equal(
	shouldEnrichOnPush({
		changes: [{ path: 'data/plugins/new/plugin.yaml', status: 'A' }],
		actor: 'github-actions[bot]',
		commitMessage: 'feat: add plaits'
	}),
	true,
	'bot actor with unrelated message still triggers on add'
);

const gitLog = [];
const fakeGit = (args) => {
	gitLog.push(args.join(' '));
	if (args[0] === 'diff') {
		return [
			'A\tdata/plugins/new/plugin.yaml',
			'M\tdata/apps/dfos/app.yaml',
			'M\tdata/github.json',
			'D\tdata/mods/gone/mod.yaml'
		].join('\n');
	}
	if (args[0] === 'show' && args[1].endsWith('data/apps/dfos/app.yaml')) {
		return args[1].startsWith('aaa:') ? 'repo: old/dfos\n' : 'repo: old/dfos\nname: DFOS\n';
	}
	if (args[0] === 'show' && args[1].includes('data/plugins/new/plugin.yaml')) {
		return 'repo: owner/new\n';
	}
	throw new Error(`unexpected git ${args.join(' ')}`);
};

const collected = collectEntryYamlChanges('aaa', 'bbb', { git: fakeGit });
assert.deepEqual(
	collected.map((c) => ({ path: c.path, status: c.status, repoChanged: Boolean(c.repoChanged) })),
	[
		{ path: 'data/plugins/new/plugin.yaml', status: 'A', repoChanged: false },
		{ path: 'data/apps/dfos/app.yaml', status: 'M', repoChanged: false },
		{ path: 'data/mods/gone/mod.yaml', status: 'D', repoChanged: false }
	]
);
assert.equal(shouldEnrichOnPush({ changes: collected }), true, 'collected add triggers');
assert.ok(gitLog[0].startsWith('diff --name-status'), 'uses name-status diff');

const repoOnlyGit = (args) => {
	if (args[0] === 'diff') return 'M\tdata/tools/x/tool.yaml\n';
	if (args[0] === 'show' && args[1].startsWith('aaa:')) return 'repo: a/old\n';
	if (args[0] === 'show' && args[1].startsWith('bbb:')) return 'repo: a/new\n';
	throw new Error(`unexpected git ${args.join(' ')}`);
};
assert.equal(
	shouldEnrichOnPush({ changes: collectEntryYamlChanges('aaa', 'bbb', { git: repoOnlyGit }) }),
	true,
	'collected repo change triggers'
);

const renameGit = (args) => {
	if (args[0] === 'diff') return 'R100\tdata/tools/old/tool.yaml\tdata/tools/new/tool.yaml\n';
	if (args[0] === 'show' && args[1].startsWith('aaa:')) return 'repo: a/old\n';
	if (args[0] === 'show' && args[1].startsWith('bbb:')) return 'repo: a/new\n';
	throw new Error(`unexpected git ${args.join(' ')}`);
};
const renamed = collectEntryYamlChanges('aaa', 'bbb', { git: renameGit });
assert.deepEqual(renamed, [
	{
		path: 'data/tools/new/tool.yaml',
		oldPath: 'data/tools/old/tool.yaml',
		status: 'R',
		repoChanged: true
	}
]);
assert.equal(shouldEnrichOnPush({ changes: renamed }), true, 'rename with repo change triggers');

const renameMissGit = (args) => {
	if (args[0] === 'diff') return 'R050\tdata/readme/a.md\tdata/readme/b.md\n';
	throw new Error(`unexpected git ${args.join(' ')}`);
};
assert.deepEqual(
	collectEntryYamlChanges('aaa', 'bbb', { git: renameMissGit }),
	[],
	'rename of non-entry paths is ignored'
);

const showFailGit = (args) => {
	if (args[0] === 'diff') return 'M\tdata/apps/dfos/app.yaml\n';
	throw new Error('show unavailable');
};
assert.deepEqual(
	collectEntryYamlChanges('aaa', 'bbb', { git: showFailGit }),
	[{ path: 'data/apps/dfos/app.yaml', status: 'M', repoChanged: false }],
	'missing git show treats repo as unchanged'
);

const renameShowFailGit = (args) => {
	if (args[0] === 'diff') return 'R100\tdata/tools/old/tool.yaml\tdata/tools/new/tool.yaml\n';
	throw new Error('show unavailable');
};
assert.deepEqual(
	collectEntryYamlChanges('aaa', 'bbb', { git: renameShowFailGit }),
	[
		{
			path: 'data/tools/new/tool.yaml',
			oldPath: 'data/tools/old/tool.yaml',
			status: 'R',
			repoChanged: false
		}
	],
	'rename with failed show still records the rename'
);

const skipNull = runCli(root, '--before', '0000000', '--after', 'abc123');
assert.equal(skipNull.status, 1);
assert.match(skipNull.stdout, /skip: missing or null before SHA/);

const skipMissing = runCli(root, '--after', 'abc123');
assert.equal(skipMissing.status, 1);
assert.match(skipMissing.stdout, /skip: missing or null before SHA/);

const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'enrich-on-push-'));
try {
	const git = (...args) => execFileSync('git', args, { cwd: fixture, encoding: 'utf8' }).trim();
	git('init', '--quiet');
	git('config', 'user.name', 'github-actions[bot]');
	git('config', 'user.email', 'github-actions[bot]@users.noreply.github.com');
	git('config', 'commit.gpgsign', 'false');

	const metadata = path.join(fixture, 'data/github.json');
	const entry = path.join(fixture, 'data/apps/demo/app.yaml');
	fs.mkdirSync(path.dirname(entry), { recursive: true });
	fs.writeFileSync(metadata, '{}\n');
	fs.writeFileSync(entry, 'name: Demo\nrepo: fixture/original\n');
	git('add', 'data');
	git('commit', '--quiet', '-m', 'Seed catalog fixture');
	const parent = git('rev-parse', 'HEAD');

	fs.writeFileSync(metadata, '{"fixture/updated":{"stars":1}}\n');
	// A repo change would trigger enrichment without the bot metadata guard.
	fs.writeFileSync(entry, 'name: Demo\nrepo: fixture/updated\n');
	git('add', 'data');
	const message = 'chore: refresh GitHub metadata';
	git('commit', '--quiet', '-m', message);
	const head = git('rev-parse', 'HEAD');

	const cliRun = runCli(fixture, '--before', parent, '--after', head, '--actor', 'github-actions[bot]', '--message', message);
	assert.equal(cliRun.status, 1, 'bot metadata refresh must skip');
	assert.equal(cliRun.stdout.trim(), 'skip', cliRun.stderr);
	// The worker checks out current main. A second queued push must not lose
	// a first push that was coalesced, or one that arrived during a refresh.
	const scope = path.join(fixture, 'scope');
	const writeScope = before => {
		const result = runCli(fixture, '--before', before, '--scope', scope);
		assert.equal(result.status, 0, result.stderr);
		return fs.readFileSync(scope, 'utf8').split('\0').filter(Boolean);
	};
	const addEntry = (id) => {
		const file = `data/mods/${id}/mod.yaml`;
		fs.mkdirSync(path.join(fixture, path.dirname(file)), { recursive: true });
		fs.writeFileSync(path.join(fixture, file), `name: ${id}\n`);
		git('add', file);
		git('commit', '--quiet', '-m', 'New listing');
		return file;
	};
	const a = addEntry('one');
	const pending = git('rev-parse', 'HEAD');
	const b = addEntry('two');
	assert.deepEqual(writeScope(pending), [a, b]);
	fs.writeFileSync(metadata, '{}\n');
	git('add', 'data');
	git('commit', '--quiet', '-m', message, '-m', `Enriched-through: ${pending}`);
	assert.deepEqual(writeScope(head), [b]);
	const through = git('rev-parse', 'HEAD');
	git('commit', '--quiet', '--allow-empty', '-m', message, '-m', `Enriched-through: ${through}`);
	assert.deepEqual(writeScope(head), [], 'unchanged refresh advances the checkpoint');
	assert.notEqual(runCli(fixture, '--scope', scope, '--before', '--help').status, 0);
} finally {
	fs.rmSync(fixture, { recursive: true, force: true });
}

console.log(
	'Enrich-on-push checks passed: path filter, add/repo/rename triggers, changed entries, bot metadata guard, CLI.'
);