import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';
import * as yaml from 'js-yaml';
import { GITHUB_REPO_RE, readEntries } from './catalog.js';
import { ASSET_PATTERN, PACKAGE_PATH } from './downloads.js';
import { README_PATH_RE, cachedReadmePath, markReadme, readmeForEntry } from './readme-cache.js';
import { deriveVersionFromTitle } from './watch.js';
import { releaseDisplayLabel } from '../src/lib/release-label.js';
import {
	latestReleasesOnePerEntry,
	selectNewestCatalogEntries
} from '../src/lib/latest-releases-strip.js';
import { buildScreenshotThumbs, computeFirmwareStatus, parseEntryAddedDates } from './build-data.js';
import sharp from 'sharp';
import { matchesFirmwareFilter } from '../src/lib/categories.js';

assert.equal(deriveVersionFromTitle('/MPC-Simple-1.0-Beta-3.zip'), '1.0 Beta 3');
assert.equal(deriveVersionFromTitle('MPC-Simple-1.0-Beta-3.zip'), '1.0 Beta 3');
assert.equal(deriveVersionFromTitle('/releases/CustomBuild.zip'), 'CustomBuild');
assert.equal(releaseDisplayLabel('v1.2.9', 'GRIDZILLA 1.2.9'), 'v1.2.9');
assert.equal(releaseDisplayLabel('maiaos', 'MaiaOS - Beta V2'), 'MaiaOS - Beta V2');
assert.equal(releaseDisplayLabel('GRIDZILLA', null), 'GRIDZILLA');
assert.equal(releaseDisplayLabel('card-latest', 'Demo: SD card zip (built 2026-12-07 02:08 UTC)'), 'card-latest');
assert.equal(releaseDisplayLabel('nightly', 'Demo rolling build'), 'nightly');
assert.equal(releaseDisplayLabel('stable', 'Demo 1.2.3'), 'Demo 1.2.3');
assert.equal(releaseDisplayLabel(null, null), '');

// selectNewestCatalogEntries: newest-first order + limit + null added handling; may overlap Latest releases
{
	const sampleEntries = [
		{ id: 'in-strip', name: 'In Strip', added: '2026-11-20T22:00:00Z' },
		{ id: 'newest-a', name: 'Newest A', added: '2026-11-20T21:00:00Z' },
		{ id: 'newest-b', name: 'Newest B', added: '2026-11-20T19:00:00Z' },
		{ id: 'mid-c', name: 'Mid C', added: '2026-11-19T12:00:00Z' },
		{ id: 'no-date', name: 'No Date', added: null },
		{ id: 'older-d', name: 'Older D', added: '2026-11-18T10:00:00Z' }
	];
	const strip = latestReleasesOnePerEntry([
		{ entryId: 'in-strip', tag: 'v1.0' },
		{ entryId: 'in-strip', tag: 'v0.9' }
	], 5);
	assert.equal(strip[0].entryId, 'in-strip');
	const picked = selectNewestCatalogEntries(sampleEntries, 3);
	assert.deepEqual(
		picked.map((e) => e.id),
		['in-strip', 'newest-a', 'newest-b'],
		'must keep entries also in Latest releases strip when among newest, skip null added dates, sort newest first, and enforce limit'
	);
	assert.deepEqual(
		selectNewestCatalogEntries([{ id: 'x', added: null }], 5),
		[],
		'missing added dates return empty list so panel hides'
	);
}

// parseEntryAddedDates: tracks renames/section moves back to original add commit and returns empty on shallow 1-commit logs
{
	const mockEntries = [
		{ id: 'moved-mod', section: 'mods', file: '/repo/data/mods/moved-mod/mod.yaml' },
		{ id: 'fresh-tool', section: 'tools', file: '/repo/data/tools/fresh-tool/tool.yaml' }
	];
	const mockGitLog = [
		'COMMIT:2026-11-20T10:00:00Z',
		'A\tdata/tools/fresh-tool/tool.yaml',
		'COMMIT:2026-11-18T10:00:00Z',
		'R095\tdata/tools/moved-mod/tool.yaml\tdata/mods/moved-mod/mod.yaml',
		'COMMIT:2026-11-15T10:00:00Z',
		'R094\tdata/mods/moved-mod.yaml\tdata/tools/moved-mod/tool.yaml',
		'COMMIT:2026-11-14T10:00:00Z',
		'A\tdata/mods/moved-mod.yaml'
	].join('\n');
	const parsed = parseEntryAddedDates(mockGitLog, mockEntries);
	assert.equal(parsed.get('fresh-tool'), '2026-11-20T10:00:00Z');
	assert.equal(
		parsed.get('moved-mod'),
		'2026-11-14T10:00:00Z',
		'entry moved across sections must keep its original add date, not the move date'
	);
	const shallowLog = [
		'COMMIT:2026-11-20T10:00:00Z',
		'A\tdata/mods/moved-mod/mod.yaml',
		'A\tdata/tools/fresh-tool/tool.yaml'
	].join('\n');
	assert.equal(parseEntryAddedDates(shallowLog, mockEntries).size, 0, 'shallow 1-commit checkout leaves added null');
}

// computeFirmwareStatus: unified "FW 1.3 · 1.4" / "FW 1.4" / "FW 1.3" format; null when neither
{
	assert.deepEqual(
		computeFirmwareStatus('1.3.0.12, 1.4.0.7 (v0.7.0-tapeworkshop-community.196+)'),
		{ firmware_lines: ['1.3', '1.4'], firmware_status: '1.4', firmware_label: 'FW 1.3 · 1.4' }
	);
	assert.deepEqual(
		computeFirmwareStatus('1.3.0.12, 1.4.x (v1.1.4+)'),
		{ firmware_lines: ['1.3', '1.4'], firmware_status: '1.4', firmware_label: 'FW 1.3 · 1.4' }
	);
	for (const fw14 of ['1.4.0.7', '1.4.0.8', '1.4.0.7, 1.4.0.8', '1.4.0.7, 1.4.x', '1.4.0.7 (plugin build 1.4.0.8)', '1.4.0+', '1.4.x', '1.4+', '1.4.0', '1.4']) {
		assert.deepEqual(
			computeFirmwareStatus(fw14),
			{ firmware_lines: ['1.4'], firmware_status: '1.4', firmware_label: 'FW 1.4' }
		);
	}
	assert.deepEqual(
		computeFirmwareStatus('1.3.0.12'),
		{ firmware_lines: ['1.3'], firmware_status: '1.3', firmware_label: 'FW 1.3' }
	);
	assert.deepEqual(
		computeFirmwareStatus('1.2.0+'),
		{ firmware_lines: [], firmware_status: null, firmware_label: null }
	);
	assert.deepEqual(
		computeFirmwareStatus(null),
		{ firmware_lines: [], firmware_status: null, firmware_label: null }
	);
}

// Dual-firmware entries must match the 1.3 filter (membership), not only the primary status
{
	const dual = computeFirmwareStatus('1.3.0.12, 1.4.0.8');
	assert.equal(dual.firmware_status, '1.4', 'chip status stays 1.4 for dual entries');
	assert.ok(matchesFirmwareFilter(dual, '1.3'), '1.3 filter keeps dual-firmware entries');
	assert.ok(matchesFirmwareFilter(dual, '1.4'), '1.4 filter keeps dual-firmware entries');
	assert.equal(matchesFirmwareFilter(dual, 'none'), false);
	assert.ok(matchesFirmwareFilter(computeFirmwareStatus(null), 'none'));
}

// buildScreenshotThumbs: 200px WebP thumbs, first-frame GIF, empty skip, warn-and-skip on corrupt input
{
	const thumbTmp = fs.mkdtempSync(path.join(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), '.thumb-test-'));
	try {
		const entryDir = path.join(thumbTmp, 'entry');
		const outMedia = path.join(thumbTmp, 'media');
		fs.mkdirSync(path.join(entryDir, 'screenshots'), { recursive: true });
		await sharp({ create: { width: 320, height: 240, channels: 3, background: { r: 40, g: 120, b: 200 } } })
			.png()
			.toFile(path.join(entryDir, 'screenshots/01-wide.png'));
		const realGif = path.join(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), 'data/games/beat-train/screenshots/01-gameplay.gif');
		fs.copyFileSync(realGif, path.join(entryDir, 'screenshots/02-anim.gif'));
		fs.writeFileSync(path.join(entryDir, 'screenshots/03-bad.png'), 'not-a-valid-image');

		const warnings = [];
		assert.deepEqual(await buildScreenshotThumbs(['logo.png'], entryDir, 'demo', outMedia, { warn: (m) => warnings.push(m) }), []);
		const thumbs = await buildScreenshotThumbs(
			['logo.png', 'screenshots/01-wide.png', 'screenshots/02-anim.gif', 'screenshots/03-bad.png'],
			entryDir,
			'demo',
			outMedia,
			{ warn: (m) => warnings.push(m) }
		);
		assert.deepEqual(thumbs, ['media/demo/thumbs/01-wide.webp', 'media/demo/thumbs/02-anim.webp']);
		assert.equal(warnings.length, 1);
		assert.match(warnings[0], /03-bad\.png/);

		const wideMeta = await sharp(fs.readFileSync(path.join(outMedia, 'demo/thumbs/01-wide.webp'))).metadata();
		assert.equal(wideMeta.format, 'webp');
		assert.equal(wideMeta.width, 200);

		const gifMeta = await sharp(fs.readFileSync(path.join(outMedia, 'demo/thumbs/02-anim.webp'))).metadata();
		assert.equal(gifMeta.format, 'webp');
		assert.equal(gifMeta.pages ?? 1, 1, 'GIF thumbnail must be first frame only');
		assert.ok(gifMeta.width <= 200);
	} finally {
		fs.rmSync(thumbTmp, { recursive: true, force: true, maxRetries: 3 });
	}
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const fixture = fs.mkdtempSync(path.join(root, '.catalog-test-'));
const dataDir = path.join(fixture, 'data');
function write(file, text) {
	fs.mkdirSync(path.dirname(path.join(dataDir, file)), { recursive: true });
	fs.writeFileSync(path.join(dataDir, file), text);
}
function bad(file, text, pattern) {
	write(file, text);
	assert.throws(() => readEntries(dataDir), pattern);
	fs.unlinkSync(path.join(dataDir, file));
}
try {
	write('mods/host/mod.yaml', 'name: Host\ndescription: Host mod\nrepo: owner/host\nauthor: owner\n');
	const playerRecord = 'name: Player\ndescription: Player app\nrepo: owner/player\nauthor: owner\nrequires: [host]\n';
	write('apps/player/app.yaml', playerRecord);
	write('apps/player/screenshots/02-screen.png', 'second image');
	write('apps/player/screenshots/01-screen.png', 'first image');
	const entries = readEntries(dataDir);
	assert.deepEqual(entries.map(({ id, section }) => ({ id, section })), [{ id: 'host', section: 'mods' }, { id: 'player', section: 'apps' }]);
	assert.deepEqual(entries[1].media, ['screenshots/01-screen.png', 'screenshots/02-screen.png']);
	bad('apps/player/wrong.yaml', 'name: Wrong', /unexpected filename/);
	bad('apps/player/loose.png', 'orphan', /orphan media/);
	write('tools/orphan/logo.png', 'orphan');
	assert.throws(() => readEntries(dataDir), /missing tool.yaml/);
	fs.rmSync(path.join(dataDir, 'tools'), { recursive: true });
	write('games/host/game.yaml', 'name: Duplicate');
	assert.throws(() => readEntries(dataDir), /Duplicate id/);
	fs.rmSync(path.join(dataDir, 'games'), { recursive: true });
	write('unknown/item/item.yaml', 'name: Unknown');
	assert.throws(() => readEntries(dataDir), /Unknown data section/);
	fs.rmSync(path.join(dataDir, 'unknown'), { recursive: true });
	fs.renameSync(path.join(dataDir, 'mods/host/mod.yaml'), path.join(dataDir, 'mods/host/app.yaml'));
	assert.throws(() => readEntries(dataDir), /missing mod.yaml/);
	fs.renameSync(path.join(dataDir, 'mods/host/app.yaml'), path.join(dataDir, 'mods/host/mod.yaml'));
	fs.mkdirSync(path.join(fixture, 'scripts'));
	for (const file of ['makers.js', 'release-history.js', 'scene-stats.js', 'catalog.js', 'downloads.js', 'build-data.js', 'render-markdown.js', 'watch.js', 'check-star-list.js', 'compat.js', 'firmware-watch.js', 'firmware-decisions.js', 'youtube.js', 'readme-cache.js', 'popular.js']) {
		fs.copyFileSync(path.join(root, 'scripts', file), path.join(fixture, 'scripts', file));
	}
	fs.mkdirSync(path.join(fixture, 'src', 'lib'), { recursive: true });
	fs.copyFileSync(path.join(root, 'src/lib/release-label.js'), path.join(fixture, 'src/lib/release-label.js'));
	for (const file of ['makers.js', 'categories.js', 'boots-matrix.js', 'firmware.js', 'hearts.js']) fs.copyFileSync(path.join(root, 'src/lib', file), path.join(fixture, 'src/lib', file));
	fs.copyFileSync(path.join(root, 'src/lib/latest-releases-strip.js'), path.join(fixture, 'src/lib/latest-releases-strip.js'));
	fs.mkdirSync(path.join(fixture, 'schema'));
	fs.copyFileSync(path.join(root, 'schema/mod.yaml'), path.join(fixture, 'schema/mod.yaml'));
	// Run the real scripts/validate.js against the fixture via VALIDATE_ROOT so
	// coverage is attributed to scripts/validate.js (not a temp copy).
	const validate = () =>
		spawnSync(process.execPath, [path.join(root, 'scripts/validate.js')], {
			encoding: 'utf8',
			env: { ...process.env, VALIDATE_ROOT: fixture }
		});
	assert.match(validate().stderr, /sampleboot/, 'validate requires the PRIMARY_LAUNCHER entry');
	write('tools/sampleboot/tool.yaml', 'name: SampleBoot\ndescription: Primary launcher\nauthor: pxcm\nwebsite: https://sampleboot.com/\ncompatible: [host]\n');
	write('tools/old-boot/tool.yaml', 'name: Old Boot\ndescription: Archived launcher\nauthor: other\nwebsite: https://example.com/old-boot\nstatus: archived\ncompatible: [host]\n');
	write('tools/other-boot/tool.yaml', 'name: Other Boot\ndescription: Active launcher\nauthor: other\nwebsite: https://example.com/other-boot\ncompatible: [host]\nredirect_from: [legacy-boot]\n');
	assert.equal(validate().status, 0, 'requires must resolve across sections');
	for (const selector of ['keys-*-portable.zip', 'kit-*.zip', 'downloads/field-*-mpc.zip']) {
		write('apps/player/app.yaml', playerRecord + `downloads:\n  - label: ZIP\n    path: ${selector}\n`);
		assert.equal(validate().status, 0, selector);
	}
	for (const pattern of ['Player-*-akai-vst2.zip', '*-akai-vst2.zip', 'Player-*-mpc-sdk.zip']) {
		write('apps/player/app.yaml', playerRecord + `downloads:\n  - label: ZIP\n    release_prefix: v\n    asset_pattern: "${pattern}"\n`);
		assert.equal(validate().status === 0, pattern === 'Player-*-akai-vst2.zip', pattern);
	}
	const download = (url, extra = '') => write('apps/player/app.yaml', playerRecord +
		`downloads:\n  - label: Player\n    url: ${url}\n${extra}`);
	const releases = 'https://github.com/owner/player/releases';
	for (const path of ['tag/v1.0.0', 'download/Player-v2.1/player.zip', 'tag/v3']) {
		download(`${releases}/${path}`);
		assert.match(validate().stderr, /pinned GitHub download/);
	}
	download('https://raw.githubusercontent.com/owner/player/main/downloads/player-1.0.0-mpc.zip');
	assert.match(validate().stderr, /pinned GitHub download/);
	download(`${releases}/tag/v1.0.0`, '    pin_reason: "   "\n');
	assert.equal(validate().status, 1, 'whitespace is not a pin reason');
	download('https://raw.githubusercontent.com/owner/player/v1.2.3/player.zip');
	assert.match(validate().stderr, /pinned GitHub download/);
	download('https://raw.githubusercontent.com/owner/player/refs/tags/v1.2.3/player.zip');
	assert.match(validate().stderr, /pinned GitHub download/);
	download(`${releases}/tag/v1.0.0`, '    pin_reason: Last build supporting firmware 1.3\n');
	assert.equal(validate().status, 0);
	for (const url of [
		releases, `${releases}/latest`, `${releases}/tag/card-latest`,
		`${releases}/tag/top-10-boards-latest`, 'https://example.org/releases/tag/v1'
	]) {
		download(url);
		assert.equal(validate().status, 0, url);
	}
	write('apps/player/app.yaml', playerRecord + 'security_notice: Update before opening older projects.\n');
	const editor = 'name: Editor\ndescription: Audio editor\nauthor: Maker\nwebsite: https://example.org/editor\n';
	write('tools/editor/tool.yaml', editor + 'security_notice: Install the latest fix.\n');
	assert.equal(validate().status, 0, 'apps and website-only tools support security notices');
	for (const bad of ['   ', 'x'.repeat(201)]) {
		write('tools/editor/tool.yaml', editor + `security_notice: "${bad}"\n`);
		assert.match(validate().stderr, /security_notice/);
	}
	fs.rmSync(path.join(dataDir, 'tools/editor'), { recursive: true });
	write('apps/player/app.yaml', playerRecord);
	write('makers/owner.yaml', 'links:\n  discord: not-a-url\n');
	const invalidMaker = validate();
	assert.equal(invalidMaker.status, 1, 'invalid maker profiles must fail catalog validation');
	assert.match(invalidMaker.stderr, /data\/makers\/owner\.yaml:.*"instancePath":"\/links\/discord"/);
	fs.unlinkSync(path.join(dataDir, 'makers/owner.yaml'));
	fs.rmdirSync(path.join(dataDir, 'makers'));
	write('tools/other-boot/tool.yaml', 'name: Other Boot\ndescription: Active launcher\nauthor: other\nwebsite: https://example.com/other-boot\ncompatible: [host]\nredirect_from: [host]\n');
	assert.match(validate().stderr, /redirect_from "host" collides with an existing entry id/);
	write('tools/other-boot/tool.yaml', 'name: Other Boot\ndescription: Active launcher\nauthor: other\nwebsite: https://example.com/other-boot\ncompatible: [host]\nredirect_from: [other-boot]\n');
	assert.match(validate().stderr, /redirect_from "other-boot" cannot be the entry id/);
	write('tools/old-boot/tool.yaml', 'name: Old Boot\ndescription: Archived launcher\nauthor: other\nwebsite: https://example.com/old-boot\nstatus: archived\ncompatible: [host]\nredirect_from: [legacy-boot]\n');
	write('tools/other-boot/tool.yaml', 'name: Other Boot\ndescription: Active launcher\nauthor: other\nwebsite: https://example.com/other-boot\ncompatible: [host]\nredirect_from: [legacy-boot]\n');
	assert.match(validate().stderr, /redirect_from "legacy-boot" already claimed/);
	write('tools/old-boot/tool.yaml', 'name: Old Boot\ndescription: Archived launcher\nauthor: other\nwebsite: https://example.com/old-boot\nstatus: archived\ncompatible: [host]\n');
	assert.equal(validate().status, 0, 'unique redirect_from aliases must validate');
	const externalRecord = 'name: External\ndescription: Independent project\nauthor: Maker\nwebsite: https://example.com/project\n';
	write('mods/external/mod.yaml', externalRecord.replace('website: https://example.com/project\n', ''));
	assert.match(validate().stderr, /website is required when repo is absent/);
	write('mods/external/mod.yaml', externalRecord + 'downloads:\n  - label: FX\n    path: downloads/fx-*-mpc.zip\n');
	const missingRepo = validate();
	assert.equal(missingRepo.status, 1, 'automatic downloads need a repository even with a website');
	assert.match(missingRepo.stderr, /automatic downloads require repo/);
	write('mods/external/mod.yaml', externalRecord + 'downloads:\n  - label: FX\n    url: https://example.com/fx.zip\n');
	assert.equal(validate().status, 0, 'fixed downloads do not require a repository');
	write('mods/external/mod.yaml', externalRecord);
	assert.equal(validate().status, 0, 'repo-less entry with a website must validate');
	for (const bad of ['1.4', '"1.4.0"', '"1.4.0.8+"', '"1.4++"', '"1.2"']) {
		write('mods/external/mod.yaml', externalRecord + `firmware_ignore: [${bad}]\n`);
		const invalid = validate();
		assert.notEqual(invalid.status, 0, bad);
		assert.match(invalid.stderr, /firmware_ignore/);
	}
	write('mods/external/mod.yaml', externalRecord + 'firmware_ignore: ["1.4.0.8", "1.4", "1.4+", "1.5.0+"]\n');
	assert.equal(validate().status, 0, 'ignore exact builds, lines and ranges without declaring support');
	write('readme/external.md', 'Works on 1.4.0.7\nWorks on 1.4.0.8\nFirmware 1.4 is unsupported\nNeeds firmware 1.4 or later\nRequires firmware 1.5.0+\n');
	const firmwareWatch = spawnSync(process.execPath, [path.join(fixture, 'scripts/firmware-watch.js'), '--dry-run'], { encoding: 'utf8' });
	assert.equal(firmwareWatch.status, 0, firmwareWatch.stderr);
	assert.match(firmwareWatch.stdout, /`external` \(mods\).*`1\.4\.0\.7`/);
	assert.doesNotMatch(firmwareWatch.stdout, /1\.4\.0\.8/);
	assert.doesNotMatch(firmwareWatch.stdout, /`1\.4\+?`|`1\.5\.0\+`/);
	const markedEntry = externalRecord + 'watch_release_after: Current build\nversion: "1.2.3 Beta"\n';
	write('mods/external/mod.yaml', markedEntry);
	assert.match(validate().stderr, /watch_release_after requires/);
	const releasePage = 'watch_pages: [https://example.com/page]\n';
	write('mods/external/mod.yaml', markedEntry + releasePage);
	assert.equal(validate().status, 0);
	write('mods/external/mod.yaml', markedEntry.replace('1.2.3 Beta', '1.2.3.04 Fix 6') + releasePage);
	assert.equal(validate().status, 0);
	for (const suffix of ['Fix 1.2', 'Fix 6 or 7', 'Fix 123456789', 'Beta 6']) {
		write('mods/external/mod.yaml', markedEntry.replace('Beta', suffix) + releasePage);
		assert.match(validate().stderr, /watch_release_after requires/);
	}
	write('mods/external/mod.yaml', markedEntry.replace('1.2.3 Beta','latest') + releasePage);
	assert.match(validate().stderr, /watch_release_after requires/);
	write('mods/external/mod.yaml', externalRecord + "watch_version: '(v.+)'\n");
	assert.match(validate().stderr, /watch_version requires watch/);
	const watchRecord = externalRecord + 'watch: https://example.com/project/feed\n';
	write('mods/external/mod.yaml', watchRecord + "watch_version: '(v)(.+)'\n");
	assert.match(validate().stderr, /exactly one capture group/);
	write('mods/external/mod.yaml', watchRecord + "watch_version: 'v(.+)'\n");
	assert.equal(validate().status, 0, 'a watched entry with one version capture group must validate');
	assert.ok(readEntries(dataDir).some((entry) => entry.id === 'external' && !entry.record.repo));
	write('mods/external/mod.yaml', externalRecord + 'price: subscription\n');
	assert.match(validate().stderr, /schema validation failed/);
	write('mods/external/mod.yaml', externalRecord + 'source: proprietary\n');
	assert.match(validate().stderr, /schema validation failed/);
	write('mods/external/mod.yaml', externalRecord + 'version: 1.2\n');
	assert.match(validate().stderr, /schema validation failed/);
	write('mods/external/mod.yaml', externalRecord + 'released: "2026-2-3"\n');
	assert.match(validate().stderr, /schema validation failed/);
	write('mods/external/mod.yaml', externalRecord + 'released: "2026-02-30"\n');
	assert.match(validate().stderr, /valid calendar date/);
	write('mods/external/mod.yaml', externalRecord + 'version: "0.15.2"\nreleased: "2026-11-07"\n');
	assert.equal(validate().status, 0, 'manual release metadata must validate');
	write('apps/player/app.yaml', playerRecord.replace('[host]', '[missing]'));
	assert.match(validate().stderr, /requires unknown entry/);
	write('apps/player/app.yaml', playerRecord.replace('[host]', '[player]'));
	assert.match(validate().stderr, /cannot require itself/);
	write('apps/player/app.yaml', playerRecord.replace('requires: [host]', 'based_on: [missing]'));
	assert.match(validate().stderr, /based_on unknown entry/);
	write('apps/player/app.yaml', playerRecord.replace('requires: [host]', 'based_on: [player]'));
	assert.match(validate().stderr, /cannot be based on itself/);
	write('apps/player/app.yaml', playerRecord + 'compatible: [missing-compat]\n');
	assert.match(validate().stderr, /compatible unknown entry/);
	write('apps/player/app.yaml', playerRecord);
	const pluginRecord = 'name: FX\ndescription: Hosted effect\nrepo: owner/fx\nauthor: owner\n';
	write('plugins/fx/plugin.yaml', pluginRecord);
	assert.match(validate().stderr, /plugins need hosts \(host app ids\)/);
	write('plugins/fx/plugin.yaml', pluginRecord + 'firmware: 1.4.0.8\n');
	assert.match(validate().stderr, /plugins need hosts \(host app ids\)/);
	const invalidPluginBuild = spawnSync(process.execPath, [path.join(fixture, 'scripts/build-data.js')], { encoding: 'utf8' });
	assert.notEqual(invalidPluginBuild.status, 0);
	assert.match(invalidPluginBuild.stderr, /plugins need hosts \(host app ids\)/);
	write('plugins/fx/plugin.yaml', 'name: FX\ndescription: Hosted effect\nrepo: owner/fx\nauthor: owner\nhosts: [missing-host]\n');
	assert.match(validate().stderr, /hosts unknown entry/);
	write('plugins/fx/plugin.yaml', 'name: FX\ndescription: Hosted effect\nrepo: owner/fx\nauthor: owner\nhosts: [host]\n');
	assert.equal(validate().status, 0, 'plugin with valid hosts must validate');
	const knobRecord = 'name: Tube\ndescription: Stock Knob FX\nrepo: owner/tube\nauthor: owner\n';
	write('knob-fx/tube/knob-fx.yaml', knobRecord);
	assert.match(validate().stderr, /knob-fx entries need MPC Sample 1\.4 firmware/);
	write('knob-fx/tube/knob-fx.yaml', knobRecord + 'firmware: 1.3.0.12\n');
	assert.match(validate().stderr, /knob-fx entries need MPC Sample 1\.4 firmware/);
	write('knob-fx/tube/knob-fx.yaml', knobRecord + 'firmware: 1.4.0.8\nhosts: [host]\n');
	assert.match(validate().stderr, /knob-fx entries must not list hosts/);
	write('knob-fx/tube/knob-fx.yaml', knobRecord + 'firmware: 1.4.0.8\n');
	assert.equal(validate().status, 0, 'knob-fx with 1.4 firmware and no hosts must validate');
	const panel = pluginRecord + 'hosts: [host]\ncompatible_fx: [tube]\n';
	write('plugins/fx/plugin.yaml', panel);
	assert.equal(validate().status, 0, 'a panel can support an FX without requiring it');
	for (const invalid of ['[missing]', '[host]', '[fx]', '[tube, tube]', '[]', 'tube']) {
		write('plugins/fx/plugin.yaml', panel.replace('[tube]', invalid));
		assert.match(validate().stderr, /compatible_fx/, invalid);
	}
	write('plugins/fx/plugin.yaml', panel + 'requires: [tube]\n');
	assert.match(validate().stderr, /compatible_fx/);
	write('plugins/fx/plugin.yaml', panel);
	write('plugins/second/plugin.yaml', panel.replace('owner/fx', 'owner/second').replace('[host]', '[player]'));
	write('apps/player/app.yaml', playerRecord + 'compatible_fx: [tube]\n');
	assert.match(validate().stderr, /compatible_fx/);
	write('apps/player/app.yaml', playerRecord + 'category: app\n');
	assert.match(validate().stderr, /schema validation failed/);
	write('apps/player/app.yaml', playerRecord);
	write('apps/player/app.yaml', playerRecord + 'runs_on: [device]\naudience: [musician]\ninstall: boot-thingy\n');
	assert.equal(validate().status, 0, 'curated quick facts must validate');
	write('apps/player/app.yaml', playerRecord + 'runs_on: [phone]\n');
	assert.match(validate().stderr, /schema validation failed/);
	write('apps/player/app.yaml', playerRecord + 'audience: [musician, musician]\n');
	assert.match(validate().stderr, /schema validation failed/);
	write('apps/player/app.yaml', playerRecord);
	write('media-sources.json', JSON.stringify({ player: [{ file: 'screenshots/missing.png' }] }));
	assert.match(validate().stderr, /orphan media/);
	fs.unlinkSync(path.join(dataDir, 'media-sources.json'));
	write('readme/player.md', '# Player\n\n[Guide](guide.md)\n\n<script>unsafe()</script>');
	write('readme/external.md', '# Stale GitHub README must not appear');
	write('mods/external/about.md', '## Local About\n[Maker guide](guide.pdf)\n<script>unsafe()</script><iframe>unsafe</iframe>');
	write('mods/external/screenshots/01-screen.png', 'external image');
	write('mods/host/about.md', '# Local host about');
	write('media-sources.json', JSON.stringify({ external: [{ file: 'screenshots/01-screen.png', source: 'https://maker.example/screen.png' }] }));
	assert.equal(validate().status, 0, 'local about files and repo-less media sources must validate');
	write('apps/player/app.yaml', playerRecord + 'videos:\n  - title: Off site\n    url: https://vimeo.com/123\n');
	assert.match(validate().stderr, /videos\[0\] url must be a YouTube/, 'videos must link to YouTube only');
	write('apps/player/app.yaml', playerRecord + 'videos:\n  - title: One\n    url: https://youtu.be/dQw4w9WgXcQ\n  - title: Same again\n    url: https://www.youtube.com/watch?v=dQw4w9WgXcQ\n');
	assert.match(validate().stderr, /videos\[1\] lists the same video as videos\[0\]/, 'duplicate videos must fail validation');
	const ytChannel = 'UC3r0pH_hFFBhU8iv73BTQaA';
	const playerBase = playerRecord + 'price: paid\nsource: closed\nauthor_url: https://example.com/author\nversion: "99.0"\nreleased: "2026-02-02"\nvideos:\n  - title: Walkthrough\n    url: https://youtu.be/dQw4w9WgXcQ\n  - title: Live set\n    url: https://www.youtube.com/watch?v=abcdefghijk\n  - title: Undated first\n    url: https://youtu.be/zzzzzzzzzz9\n  - title: Undated second\n    url: https://youtu.be/iiiiiiiiii1\n';
	const playerYoutubeRule = `youtube_watch:\n  channel: ${ytChannel}\n  keywords: ["Live set", "autoplay"]\n`;
	write('apps/player/app.yaml', playerBase + 'youtube_watch:\n  channel: "@handle"\n  keywords: ["Live set"]\n');
	assert.match(validate().stderr, /youtube_watch/, 'a channel handle is not a channel ID');
	write('apps/player/app.yaml', playerBase + `youtube_watch:\n  channel: ${ytChannel}\n  keywords: ["!!!"]\n`);
	assert.match(validate().stderr, /youtube_watch\.keywords\[0\] must contain a letter or number/, 'keywords need real words');
	write('apps/player/app.yaml', playerBase + `youtube_watch:\n  channel: ${ytChannel}\n`);
	assert.match(validate().stderr, /youtube_watch/, 'keywords are required');
	write('apps/player/app.yaml', playerBase + playerYoutubeRule + '  match: some\n');
	assert.match(validate().stderr, /youtube_watch\/match must be equal to one of the allowed values/, 'invalid match values fail catalog validation');
	write('apps/player/app.yaml', playerBase + playerYoutubeRule + '  match: all\n');
	assert.equal(validate().status, 0, 'all-match rules pass schema and helper validation');
	write('apps/player/app.yaml', playerBase + playerYoutubeRule);
	// Cache as written by scripts/watch.js: build reads it, never the network.
	write('watch.json', JSON.stringify({
		'youtube-video:dQw4w9WgXcQ': { published_at: '2026-12-02T00:00:00.000Z' },
		'youtube-video:zzzzzzzzzz9': { published_at: 'invalid date' },
		[`youtube:${ytChannel}`]: {
			url: `https://www.youtube.com/feeds/videos.xml?channel_id=${ytChannel}`,
			checked_at: '2026-12-06T00:00:00.000Z',
			videos: [
				{ id: 'eeeeeeeeee5', title: 'The live set returns', published_at: '2026-12-05T00:00:00.000Z' },
				{ id: 'abcdefghijk', title: 'Live set (cached title)', published_at: '2026-12-04T00:00:00.000Z' },
				{ id: 'ffffffffff6', title: 'Alive settings tour', published_at: '2026-12-03T00:00:00.000Z' },
				{ id: 'gggggggggg7', title: 'Autoplay: LIVE-SET remix', published_at: '2026-11-01T00:00:00.000Z' },
				{ id: 'hhhhhhhhhh8', title: 'Unrelated', published_at: '2026-12-06T00:00:00.000Z' }
			]
		}
	}));
	const forkRecord = 'name: Fork\ndescription: Forked from host\nrepo: owner/fork\nauthor: owner\nbased_on: [host]\n';
	write('apps/fork/app.yaml', forkRecord);
	const currentZip = 'https://github.com/owner/player/releases/download/FX-v1.1.0/FX-1.1.0-mpc.zip';
	const releaseUrl = 'https://github.com/owner/player/releases/tag/v1';
	write('apps/player/app.yaml', playerBase + playerYoutubeRule + `downloads:
  - label: FX
    release_prefix: FX-v
    asset_pattern: "*-mpc.zip"
  - label: Not synced
    path: downloads/pending-*-mpc.zip
  - label: Delay
    url: ${currentZip}
    pin_reason: Last compatible build for Delay
  - label: Reverb
    url: ${currentZip}
    pin_reason: Last compatible build for Reverb
  - label: Manual
    url: https://example.org/manual
`);
	write('github.json', JSON.stringify({ undefined: { stars: 999, contributors: 999, releases: [{ body: 'Stale release' }] }, 'owner/tube': { inspections: { tube: { latest: { controls: { name: 'Tube', knobs: ['Mix'] } }, pack: { controls: [{ name: 'Echo' }, { name: 'Drive' }] }, pending: { attempts: 1 } } } }, 'owner/player': { packages: { 'FX-v:*-mpc.zip': { url: currentZip } }, default_branch: 'develop', readme_path: 'docs/README.md',
		contributors: 4, open_issues: 2, last_commit_at: '2026-01-01', latest_release: { tag: 'v1', published_at: '2026-01-01', html_url: releaseUrl }, releases: [{ tag: 'v1', body: '**New** [Notes](notes.md)<iframe>unsafe</iframe>', html_url: releaseUrl }] } }));
	let result = spawnSync(process.execPath, [path.join(fixture, 'scripts/build-data.js')], { encoding: 'utf8' });
	assert.equal(result.status, 0, result.stderr);
	let output = JSON.parse(fs.readFileSync(path.join(fixture, 'src/lib/data.json')));
	assert.deepEqual(output.find((entry) => entry.id === 'host').required_by, ['player']);
	assert.deepEqual(output.find((entry) => entry.id === 'host').derived, ['fork']);
	assert.deepEqual(output.find((entry) => entry.id === 'host').plugins, ['fx']);
	for (const rows of [output, JSON.parse(fs.readFileSync(path.join(fixture, 'static/catalog.json')))]) {
		assert.ok(rows.every(row => Number.isFinite(row.popular) && row.popular >= 0 && row.popular <= 1 / 11));
		const byId = Object.fromEntries(rows.map(row => [row.id, row]));
		assert.deepEqual(byId.fx.compatible_fx, ['tube']);
		assert.deepEqual(byId.tube.fx_panels, ['fx', 'second']);
		assert.deepEqual(byId.tube.required_by, []);
		assert.ok(!byId.host.fx_panels?.length);
	}
	assert.deepEqual(output.find((entry) => entry.id === 'fx').hosts, ['host']);
	assert.deepEqual(output.find((entry) => entry.id === 'fx').host_names, ['Host']);
	assert.equal(output.find((entry) => entry.id === 'player').screenshots[0], 'media/player/screenshots/01-screen.png');
	assert.equal(fs.readFileSync(path.join(fixture, 'static/media/player/screenshots/01-screen.png'), 'utf8'), 'first image');
	const player = output.find((entry) => entry.id === 'player');
	assert.deepEqual(player.downloads, [
		{ label: 'FX', url: currentZip },
		{ label: 'Delay', url: currentZip },
		{ label: 'Reverb', url: currentZip },
		{ label: 'Manual', url: 'https://example.org/manual' }
	]);
	assert.equal(player.contributors, 4);
	assert.equal(player.open_issues, 2);
	assert.equal(player.last_commit_at, '2026-01-01');
	assert.equal(player.price, 'paid');
	assert.equal(player.source, 'closed', 'explicit source overrides the repository default');
	assert.deepEqual(player.latest_release, { tag: 'v1', published_at: '2026-01-01', label: 'v1', html_url: releaseUrl }, 'GitHub data overrides manual version/date fields');
	assert.equal(output.find((entry) => entry.id === 'host').source, 'open');
	const external = output.find((entry) => entry.id === 'external');
	assert.equal(external.price, 'free');
	assert.equal(external.source, 'closed');
	assert.equal(external.stars, null);
	assert.equal(external.contributors, null);
	assert.deepEqual(external.latest_release, { tag: '0.15.2', published_at: '2026-11-07', html_url: 'https://example.com/project', label: '0.15.2' });
	const details = JSON.parse(fs.readFileSync(path.join(fixture, 'src/lib/server/details.json')));
	assert.deepEqual(details.tube.plugin_controls, [{ name: 'Tube', knobs: ['Mix'] }, { name: 'Echo' }, { name: 'Drive' }]);
	assert.equal(details.external.release_history.length, 1, 'non-GitHub entries expose cached release history');
	assert.equal(details.player.release_history[0].tag, 'v1', 'current releases remain available without git history');
	const playerVideos = [
		{ id: 'eeeeeeeeee5', title: 'The live set returns' },
		{ id: 'abcdefghijk', title: 'Live set' },
		{ id: 'dQw4w9WgXcQ', title: 'Walkthrough' },
		{ id: 'gggggggggg7', title: 'Autoplay: LIVE-SET remix' },
		{ id: 'zzzzzzzzzz9', title: 'Undated first' },
		{ id: 'iiiiiiiiii1', title: 'Undated second' }
	];
	assert.deepEqual(
		details.player.videos,
		playerVideos,
		'manual and matched videos share newest-first order; manual titles win and undated videos retain YAML order'
	);
	assert.equal('videos' in details.external, false, 'entries without videos carry no video data');
	// The build only reads data/watch.json: it must work with the network unavailable.
	const offlineBuild = spawnSync(process.execPath, [
		'--import', `data:text/javascript,${encodeURIComponent("globalThis.fetch = () => { throw new Error('network is off'); };")}`,
		path.join(fixture, 'scripts/build-data.js')
	], { encoding: 'utf8' });
	assert.equal(offlineBuild.status, 0, offlineBuild.stderr);
	assert.deepEqual(JSON.parse(fs.readFileSync(path.join(fixture, 'src/lib/server/details.json'))).player.videos, playerVideos, 'offline build gives the same videos');
	const activePlayer = fs.readFileSync(path.join(dataDir, 'apps/player/app.yaml'), 'utf8');
	// Repeated repository 404s disable its links, not the listing or independent mirrors.
	const playerWebsite = 'https://github.com/owner/player#docs';
	write('apps/player/app.yaml', activePlayer + `website: ${playerWebsite}\n`);
	write('apps/fork/app.yaml', forkRecord + `status: experimental
website: https://maker.example/fork
readme_path: docs/README.md
downloads:
  - label: Pinned
    url: https://raw.githubusercontent.com/owner/fork/abc/dist/fork.zip
`);
	for (const seen of [1, 2, undefined]) {
		write('health.json', JSON.stringify({ repos: { 'owner/fork': seen, 'owner/player': seen } }));
		const build = spawnSync(process.execPath, [path.join(fixture, 'scripts/build-data.js')], { encoding: 'utf8' });
		assert.equal(build.status, 0, build.stderr);
		for (const file of ['src/lib/data.json', 'static/catalog.json']) {
			const rows = JSON.parse(fs.readFileSync(path.join(fixture, file)));
			const fork = rows.find(row => row.id === 'fork');
			assert.equal(fork.downloads.length, seen === 2 ? 0 : 1);
			assert.equal(fork.status, 'experimental');
			assert.equal(fork.repo, 'owner/fork');
			assert.equal(fork.website, 'https://maker.example/fork');
			assert.equal(Boolean(fork.repo_unavailable), seen === 2);
			const player = rows.find(row => row.id === 'player');
			assert.equal(player.website, seen === 2 ? undefined : playerWebsite);
			assert.equal(player.latest_release.html_url, seen === 2 ? null : releaseUrl);
			assert.deepEqual(player.downloads, seen === 2 ? [{ label: 'Manual', url: 'https://example.org/manual' }] : output.find(row => row.id === 'player').downloads);
		}
		const detail = JSON.parse(fs.readFileSync(path.join(fixture, 'src/lib/server/details.json')));
		assert.equal(Boolean(detail.fork.readme_url), seen !== 2);
		assert.equal(detail.player.releases[0].html_url, seen === 2 ? null : releaseUrl);
		assert.equal(detail.player.release_history[0].html_url, seen === 2 ? null : releaseUrl);
		assert.equal(detail.player.releases[0].body_html.includes('notes.md'), seen !== 2);
	}
	// A returned repository still needs editorial review before restoring a removed project's links.
	write('health.json', JSON.stringify({ repos: { 'owner/player': 'returned' } }));
	write('apps/player/app.yaml', activePlayer + `status: removed\nwebsite: ${playerWebsite}\n`);
	write('apps/fork/app.yaml', forkRecord + 'status: removed\nwebsite: https://maker.example/fork\nreadme_path: docs/README.md\n');
	const unavailableBuild = spawnSync(process.execPath, [path.join(fixture, 'scripts/build-data.js')], { encoding: 'utf8' });
	assert.equal(unavailableBuild.status, 0, unavailableBuild.stderr);
	for (const file of ['src/lib/data.json', 'static/catalog.json']) {
		const published = JSON.parse(fs.readFileSync(path.join(fixture, file)));
		const gone = published.find(entry => entry.id === 'player');
		assert.equal(gone.repo, 'owner/player');
		assert.equal(gone.website, undefined);
		assert.deepEqual(gone.downloads, [{ label: 'Manual', url: 'https://example.org/manual' }]);
		assert.equal(published.find(entry => entry.id === 'fork').website, 'https://maker.example/fork');
	}
	const unavailable = JSON.parse(fs.readFileSync(path.join(fixture, 'src/lib/server/details.json')));
	assert.equal(unavailable.fork.readme_url, null);
	assert.match(unavailable.player.readme_html, /<p>Guide<\/p>/);
	assert.equal(unavailable.player.releases[0].html_url, null);
	assert.equal(unavailable.player.release_history[0].tag, 'v1');
	assert.match(details.player.releases[0].body_html, /href="[^"]+notes.md"/);
	assert.match(unavailable.player.releases[0].body_html, /<strong>New<\/strong> Notes/);
	write('health.json', '{}');
	write('apps/fork/app.yaml', forkRecord);
	// Changing or removing the rule takes effect on the next build, without touching the cache.
	const cacheBefore = fs.readFileSync(path.join(dataDir, 'watch.json'), 'utf8');
	write('apps/player/app.yaml', playerBase + playerYoutubeRule + '  match: all\n');
	assert.equal(spawnSync(process.execPath, [path.join(fixture, 'scripts/build-data.js')], { encoding: 'utf8' }).status, 0);
	assert.deepEqual(
		JSON.parse(fs.readFileSync(path.join(fixture, 'src/lib/server/details.json'))).player.videos.map((v) => v.id),
		['abcdefghijk', 'dQw4w9WgXcQ', 'gggggggggg7', 'zzzzzzzzzz9', 'iiiiiiiiii1'],
		'all-match keeps the title with both phrases, excludes the one missing a phrase, and preserves manual selections'
	);
	write('apps/player/app.yaml', playerBase + `youtube_watch:\n  channel: ${ytChannel}\n  keywords: ["Alive settings"]\n`);
	assert.equal(spawnSync(process.execPath, [path.join(fixture, 'scripts/build-data.js')], { encoding: 'utf8' }).status, 0);
	assert.deepEqual(
		JSON.parse(fs.readFileSync(path.join(fixture, 'src/lib/server/details.json'))).player.videos.map((v) => v.id),
		['abcdefghijk', 'ffffffffff6', 'dQw4w9WgXcQ', 'zzzzzzzzzz9', 'iiiiiiiiii1'],
		'a changed keyword list re-filters the cache'
	);
	write('apps/player/app.yaml', playerBase);
	assert.equal(spawnSync(process.execPath, [path.join(fixture, 'scripts/build-data.js')], { encoding: 'utf8' }).status, 0);
	assert.deepEqual(
		JSON.parse(fs.readFileSync(path.join(fixture, 'src/lib/server/details.json'))).player.videos,
		[
			{ id: 'abcdefghijk', title: 'Live set' }, { id: 'dQw4w9WgXcQ', title: 'Walkthrough' },
			{ id: 'zzzzzzzzzz9', title: 'Undated first' }, { id: 'iiiiiiiiii1', title: 'Undated second' }
		],
		'removing the rule leaves manual videos sorted by their cached dates'
	);
	assert.equal(fs.readFileSync(path.join(dataDir, 'watch.json'), 'utf8'), cacheBefore, 'builds never write the watch cache');
	write('apps/player/app.yaml', playerBase + playerYoutubeRule);
	assert.equal(spawnSync(process.execPath, [path.join(fixture, 'scripts/build-data.js')], { encoding: 'utf8' }).status, 0);
	assert.match(details.external.readme_html, /<h2>Local About<\/h2>/);
	assert.match(details.external.readme_html, /https:\/\/example.com\/guide.pdf/);
	assert.doesNotMatch(details.external.readme_html, /script|iframe|unsafe|Stale GitHub/);
	assert.deepEqual(details.external.releases.map(({ tag, published_at, prerelease }) => ({ tag, published_at, prerelease })), [{ tag: '0.15.2', published_at: '2026-11-07', prerelease: false }], 'a hand-kept version becomes one release row');
	assert.match(details.host.readme_html, /Local host about/, 'about.md is preferred over a mirrored README');
	assert.equal(details.host.readme_from_repo, false);
	assert.equal(details.external.readme_from_repo, false);
	assert.equal(details.player.readme_from_repo, true);
	assert.equal(details.player.readme_url, null, 'entries without readme_path keep the #readme footer link');
	assert.match(details.player.readme_html, /blob\/develop\/docs\/guide.md/);
	assert.doesNotMatch(details.player.readme_html, /<script|<h1/);
	assert.match(details.player.releases[0].body_html, /<strong>New<\/strong>/);
	assert.doesNotMatch(details.player.releases[0].body_html, /iframe|unsafe/);

	// readme_path: About comes from the chosen file, links and images resolve from its folder,
	// and a cached copy of any other file (the root README) is never shown.
	write('apps/fork/app.yaml', forkRecord + 'readme_path: ports/mpc-sample/README.md\n');
	write('readme/fork.md', '<!-- samplemods:readme_path=ports/mpc-sample/README.md -->\n# Fork on the MPC Sample\n\n[core](../core) [tool](src/main.cpp) [root](/LICENSE)\n\n![controls](../../docs/controls.svg)\n');
	assert.equal(validate().status, 0, 'readme_path must validate');
	assert.equal(spawnSync(process.execPath, [path.join(fixture, 'scripts/build-data.js')], { encoding: 'utf8' }).status, 0);
	let forkHtml = JSON.parse(fs.readFileSync(path.join(fixture, 'src/lib/server/details.json'))).fork.readme_html;
	assert.match(forkHtml, /Fork on the MPC Sample/);
	assert.doesNotMatch(forkHtml, /samplemods:readme_path/, 'the cache marker never reaches the page');
	assert.equal(JSON.parse(fs.readFileSync(path.join(fixture, 'src/lib/server/details.json'))).fork.readme_url, 'https://github.com/owner/fork/blob/main/ports/mpc-sample/README.md', 'the About footer links to the readme_path file');
	assert.match(forkHtml, /href="https:\/\/github.com\/owner\/fork\/blob\/main\/ports\/core"/);
	assert.match(forkHtml, /href="https:\/\/github.com\/owner\/fork\/blob\/main\/ports\/mpc-sample\/src\/main.cpp"/);
	assert.match(forkHtml, /href="https:\/\/github.com\/owner\/fork\/blob\/main\/LICENSE"/);
	assert.match(forkHtml, /src="https:\/\/raw.githubusercontent.com\/owner\/fork\/main\/docs\/controls.svg"/);
	write('apps/fork/app.yaml', forkRecord + 'readme_link_only: true\nreadme_path: ports/mpc-sample/README.md\n');
	assert.equal(spawnSync(process.execPath, [path.join(fixture, 'scripts/build-data.js')]).status, 0);
	const linkedFork = JSON.parse(fs.readFileSync(path.join(fixture, 'src/lib/server/details.json'))).fork;
	assert.equal(linkedFork.readme_html, '', 'do not publish a stale copy for link-only documentation');
	assert.equal(linkedFork.readme_link_only, true);
	assert.equal(linkedFork.readme_url, 'https://github.com/owner/fork/blob/main/ports/mpc-sample/README.md');
	assert.equal(validate().status, 0);
	write('apps/fork/app.yaml', forkRecord + 'readme_path: ports/mpc-sample/README.md\n');
	write('readme/fork.md', '# Root README for another device\n');
	assert.equal(spawnSync(process.execPath, [path.join(fixture, 'scripts/build-data.js')], { encoding: 'utf8' }).status, 0);
	forkHtml = JSON.parse(fs.readFileSync(path.join(fixture, 'src/lib/server/details.json'))).fork.readme_html;
	assert.equal(forkHtml, '', 'a root README cached for a readme_path entry leaves About empty');
	for (const bad of ['https://evil.test/a.md', '/abs.md', '../a.md', 'docs/../a.md', 'a//b.md', 'notes.txt']) {
		write('apps/fork/app.yaml', forkRecord + `readme_path: "${bad}"\n`);
		assert.match(validate().stderr, /schema validation failed/, `readme_path ${bad} must fail validation`);
	}
	write('mods/nopath/mod.yaml', 'name: No repo\ndescription: x\nauthor: owner\nwebsite: https://example.com\nreadme_path: README.md\n');
	assert.match(validate().stderr, /schema validation failed/, 'readme_path needs repo');
	fs.rmSync(path.join(dataDir, 'mods/nopath'), { recursive: true });
	write('apps/fork/app.yaml', forkRecord);
	fs.unlinkSync(path.join(dataDir, 'readme/fork.md'));
	assert.equal(spawnSync(process.execPath, [path.join(fixture, 'scripts/build-data.js')], { encoding: 'utf8' }).status, 0);
	for (const catalogPath of ['src/lib/data.json', 'static/catalog.json']) {
		const text = fs.readFileSync(path.join(fixture, catalogPath), 'utf8');
		assert.doesNotMatch(text, /readme_html|body_html|"releases"|release_history|readme_from_repo/, 'detail content must stay out of the public catalog and homepage import');
	}
	fs.copyFileSync(path.join(root, 'src/lib/categories.js'), path.join(fixture, 'src/lib/categories.js'));
	if (!fs.existsSync(path.join(dataDir, 'compat.json'))) write('compat.json', '{}');
	const route = fs.readFileSync(path.join(root, 'src/routes/[section]/[id]/+page.server.js'), 'utf8')
		.replace("'#lib/data.json'", "'../src/lib/data.json' with { type: 'json' }")
		.replace("'../../../../data/compat.json'", "'../data/compat.json' with { type: 'json' }")
		.replace("'#lib/server/details.json'", "'../src/lib/server/details.json' with { type: 'json' }")
		.replace("'#lib/categories.js'", "'../src/lib/categories.js'")
		.replace("'#lib/server/project-suggestions.js'", `'${pathToFileURL(path.join(root, 'src/lib/server/project-suggestions.js')).href}'`)
		.replace("'#lib/firmware.js'", "'../src/lib/firmware.js'");
	fs.writeFileSync(path.join(fixture, 'scripts/detail-route.js'), route);
	const { load, entries: detailEntries } = await import(pathToFileURL(path.join(fixture, 'scripts/detail-route.js')).href);
	assert.ok(
		detailEntries().some((entry) => entry.section === 'tool' && entry.id === 'legacy-boot'),
		'entries() must prerender redirect_from aliases under the canonical section'
	);
	assert.ok(
		detailEntries().some((entry) => entry.section === 'mod' && entry.id === 'legacy-boot'),
		'entries() must prerender redirect_from aliases under the legacy /mod/ path'
	);
	assert.deepEqual(load({ params: { section: 'tool', id: 'legacy-boot' } }), {
		id: 'legacy-boot',
		redirectTo: '/tool/other-boot/'
	});
	assert.deepEqual(load({ params: { section: 'mod', id: 'legacy-boot' } }), {
		id: 'legacy-boot',
		redirectTo: '/tool/other-boot/'
	});
	assert.throws(
		() => load({ params: { section: 'game', id: 'legacy-boot' } }),
		(error) => error.status === 404,
		'redirect_from aliases must not resolve under unrelated sections'
	);
	const externalPage = load({ params: { section: 'mod', id: 'external' } });
	assert.equal(externalPage.mod.source, 'closed');
	assert.equal(externalPage.mod.stars, null);
	assert.equal(externalPage.mod.contributors, null);
	assert.equal(details.external.readme_html, externalPage.mod.readme_html);
	const playerPage = load({ params: { section: 'app', id: 'player' } });
	assert.ok(playerPage.suggestions?.maker.some(card => card.id === 'fork'), 'the detail page includes other projects by this maker');
	assert.ok(!playerPage.suggestions.maker.some(card => card.id === 'host'), 'a dependency is not repeated in discovery');
	assert.ok(playerPage.mods.every(entry => entry.id !== 'fork'), 'suggestions are not dependencies');
	assert.deepEqual(playerPage.mod.videos, details.player.videos, 'detail page receives the normalised videos');
	assert.deepEqual(externalPage.mod.releases, details.external.releases);
	write('watch.json', JSON.stringify({
		external: {
			url: 'https://sourceforge.net/projects/mpcsimple/rss?path=/',
			fingerprint: '/MPC-Simple-1.0-Beta-3.zip | Tue, 17 Nov 2026 02:52:46 UT',
			checked_at: '2026-11-17T03:00:00Z',
			items: [
				{
					title: '/MPC-Simple-1.0-Beta-3.zip',
					published_at: '2026-11-17T02:52:46.000Z',
					html_url: 'https://sourceforge.net/projects/mpcsimple/files/MPC-Simple-1.0-Beta-3.zip/download'
				},
				{
					title: '/MPC-Simple-1.0-Beta-2.zip',
					published_at: '2026-11-16T03:53:42.000Z',
					html_url: 'https://sourceforge.net/projects/mpcsimple/files/MPC-Simple-1.0-Beta-2.zip/download'
				}
			]
		}
	}));
	result = spawnSync(process.execPath, [path.join(fixture, 'scripts/build-data.js')], { encoding: 'utf8' });
	assert.equal(result.status, 0, result.stderr);
	output = JSON.parse(fs.readFileSync(path.join(fixture, 'src/lib/data.json'), 'utf8'));
	assert.deepEqual(
		output.find((entry) => entry.id === 'external').latest_release,
		{
			tag: '1.0 Beta 3',
			published_at: '2026-11-17T02:52:46.000Z',
			html_url: 'https://sourceforge.net/projects/mpcsimple/files/MPC-Simple-1.0-Beta-3.zip/download',
			name: 'MPC-Simple-1.0-Beta-3.zip',
			label: '1.0 Beta 3'
		},
		'watch items must auto-derive latest_release and override fallback YAML version/released'
	);
	const watchedDetails = JSON.parse(fs.readFileSync(path.join(fixture, 'src/lib/server/details.json'), 'utf8'));
	assert.equal(watchedDetails.external.releases.length, 2);
	assert.equal(watchedDetails.external.releases[0].tag, '1.0 Beta 3');
	assert.equal(watchedDetails.external.releases[0].name, 'MPC-Simple-1.0-Beta-3.zip');
	const page = load({ params: { section: 'app', id: 'player' } });
	assert.ok(load({ params: { section: 'plugin', id: 'fx' } }).mods.some(row => row.id === 'tube'));
	assert.ok(load({ params: { section: 'knob-fx', id: 'tube' } }).mods.some(row => row.id === 'fx'));
	assert.equal(page.mod.readme_html, details.player.readme_html);
	assert.deepEqual(page.mods.map((entry) => entry.id).sort(), ['host', 'second']);
	assert.deepEqual(
		Object.keys(page.mods[0]).sort(),
		['id', 'logo', 'name', 'screenshots', 'section', 'status', 'tags']
	);
	assert.deepEqual(load({ params: { section: 'mod', id: 'player' } }), { id: 'player', redirectTo: '/app/player/' });
	assert.throws(() => load({ params: { section: 'game', id: 'player' } }), (error) => error.status === 404);
	assert.deepEqual(load({ params: { section: 'plugin', id: 'tube' } }), {
		id: 'tube',
		redirectTo: '/knob-fx/tube/'
	});
	fs.rmSync(path.join(dataDir, 'knob-fx'), { recursive: true, force: true });
	const staleFx = spawnSync(process.execPath, [path.join(fixture, 'scripts/build-data.js')], { encoding: 'utf8' });
	assert.notEqual(staleFx.status, 0);
	assert.match(staleFx.stderr, /compatible_fx.*tube/);
	write('plugins/fx/plugin.yaml', pluginRecord + 'hosts: [host]\n');
	fs.rmSync(path.join(dataDir, 'plugins/second'), { recursive: true });
	fs.unlinkSync(path.join(dataDir, 'apps/player/screenshots/02-screen.png'));
	result = spawnSync(process.execPath, [path.join(fixture, 'scripts/build-data.js')], { encoding: 'utf8' });
	assert.equal(result.status, 0, result.stderr);
	assert.ok(!fs.existsSync(path.join(fixture, 'static/media/player/screenshots/02-screen.png')), 'stale generated media must disappear');

	write('tools/kit/tool.yaml', 'name: Kit\ndescription: Full kit\nrepo: owner/kit\nauthor: owner\nsource: mixed\nrelease_prefix: v\n');
	write('tools/boot/tool.yaml', 'name: Boot\ndescription: Boot menu\nrepo: owner/kit\nauthor: owner\nrelease_prefix: boot-\n');
	write('tools/boot/about.md', '# Boot about');
	write('guides/manual/guide.yaml', 'name: Manual\ndescription: Kit guide\nrepo: owner/kit\nauthor: owner\n');
	write('github.json', JSON.stringify({
		'owner/player': {
			default_branch: 'develop', readme_path: 'docs/README.md', contributors: 4, open_issues: 2,
			last_commit_at: '2026-01-01', latest_release: { tag: 'v1', published_at: '2026-01-01' },
			releases: [{ tag: 'v1', body: '**New**', html_url: 'https://github.com/owner/player/releases/tag/v1' }]
		},
		'owner/kit': {
			license: 'MIT',
			latest_release: { tag: 'v2.0.0', published_at: '2026-02-01' },
			releases: [
				{ tag: 'v0.8.0', published_at: '2025-11-01', html_url: 'https://example/v0.8', body: 'kit oldest' },
				{ tag: 'boot-1.0', published_at: '2026-01-15', html_url: 'https://example/boot-1.0', body: 'boot old' },
				{ tag: 'v1.0.0', published_at: '2026-01-01', html_url: 'https://example/v1', body: 'kit old' },
				{ tag: 'v0.9.0', published_at: '2025-12-01', html_url: 'https://example/v0.9', body: 'kit older' },
				{ tag: 'boot-1.1', published_at: '2026-03-01', html_url: 'https://example/boot-1.1', body: 'boot new' },
				{ tag: 'v2.0.0', published_at: '2026-02-01', html_url: 'https://example/v2', body: 'kit new' }
			]
		}
	}));
	assert.equal(validate().status, 0, 'shared-repo release_prefix entries must validate');
	result = spawnSync(process.execPath, [path.join(fixture, 'scripts/build-data.js')], { encoding: 'utf8' });
	assert.equal(result.status, 0, result.stderr);
	output = JSON.parse(fs.readFileSync(path.join(fixture, 'src/lib/data.json'), 'utf8'));
	assert.equal(output.find((entry) => entry.id === 'manual').latest_release, null, 'a sibling owns the latest tag');
	const kit = output.find((entry) => entry.id === 'kit');
	const boot = output.find((entry) => entry.id === 'boot');
	assert.equal(kit.source, 'mixed');
	assert.equal(kit.license, null, 'the repository licence does not cover an entire mixed pack');
	assert.equal(boot.license, 'MIT', 'other entries in the same repository keep their licence');
	assert.deepEqual(kit.latest_release, { tag: 'v2.0.0', published_at: '2026-02-01', label: 'v2.0.0' });
	assert.deepEqual(boot.latest_release, { tag: 'boot-1.1', published_at: '2026-03-01', label: 'boot-1.1' });
	assert.deepEqual(output.find((entry) => entry.id === 'player').latest_release, { tag: 'v1', published_at: '2026-01-01', label: 'v1' }, 'entries without release_prefix stay on gh.latest_release');

	write('tools/archive/tool.yaml', 'name: Archive\ndescription: Older pack\nrepo: owner/archive\nauthor: owner\nrelease_prefix: pack-\n');
	write('tools/other/tool.yaml', 'name: Other\ndescription: Other pack\nrepo: owner/archive\nauthor: owner\nrelease_prefix: other-\n');
	write('apps/prerelease-only/app.yaml', 'name: Pre Only\ndescription: Prerelease only\nrepo: owner/pre-only\nauthor: owner\nfirmware: 1.3.0.12, 1.4.0.8\nrelease_firmware:\n  v0.1.0-alpha.2: 1.3.0.12\n');
	write('apps/stable-wins/app.yaml', 'name: Stable Wins\ndescription: Stable beats newer pre\nrepo: owner/stable-wins\nauthor: owner\nfirmware: 1.3.0.12, 1.4.0.8\nrelease_firmware:\n  v1.1.0-beta.1: 1.4.0.8\n');
	write('github.json', JSON.stringify({
		'owner/player': {
			default_branch: 'develop', readme_path: 'docs/README.md', contributors: 4, open_issues: 2,
			last_commit_at: '2026-01-01', latest_release: { tag: 'v1', published_at: '2026-01-01' },
			releases: [{ tag: 'v1', body: '**New**', html_url: 'https://github.com/owner/player/releases/tag/v1' }]
		},
		'owner/kit': {
			latest_release: { tag: 'v2.0.0', published_at: '2026-02-01' },
			releases: [
				{ tag: 'v0.8.0', published_at: '2025-11-01', html_url: 'https://example/v0.8', body: 'kit oldest' },
				{ tag: 'boot-1.0', published_at: '2026-01-15', html_url: 'https://example/boot-1.0', body: 'boot old' },
				{ tag: 'v1.0.0', published_at: '2026-01-01', html_url: 'https://example/v1', body: 'kit old' },
				{ tag: 'v0.9.0', published_at: '2025-12-01', html_url: 'https://example/v0.9', body: 'kit older' },
				{ tag: 'boot-1.1', published_at: '2026-03-01', html_url: 'https://example/boot-1.1', body: 'boot new' },
				{ tag: 'v2.0.0', published_at: '2026-02-01', html_url: 'https://example/v2', body: 'kit new' },
				{ tag: 'docs-1', published_at: '2025-10-01', body: 'guide' }
			]
		},
		'owner/archive': {
			latest_release: { tag: 'pack-v1', published_at: '2026-01-01' },
			releases: [{ tag: 'unrelated', published_at: '2026-02-01' }]
		},
		'owner/pre-only': {
			latest_release: null,
			releases: [
				{ tag: 'v0.1.0-alpha.2', published_at: '2026-04-02', html_url: 'https://example/pre2', body: 'newer pre', prerelease: true },
				{ tag: 'v0.1.0-alpha.1', published_at: '2026-04-01', html_url: 'https://example/pre1', body: 'older pre', prerelease: true }
			]
		},
		'owner/stable-wins': {
			latest_release: { tag: 'v1.0.0', published_at: '2026-03-01' },
			releases: [
				{ tag: 'v1.1.0-beta.1', published_at: '2026-04-01', html_url: 'https://example/beta', body: 'newer pre', prerelease: true },
				{ tag: 'v1.0.0', published_at: '2026-03-01', html_url: 'https://example/stable', body: 'stable' }
			]
		}
	}));
	result = spawnSync(process.execPath, [path.join(fixture, 'scripts/build-data.js')], { encoding: 'utf8' });
	assert.equal(result.status, 0, result.stderr);
	output = JSON.parse(fs.readFileSync(path.join(fixture, 'src/lib/data.json'), 'utf8'));
	assert.deepEqual(
		output.find((entry) => entry.id === 'prerelease-only').latest_release,
		{ tag: 'v0.1.0-alpha.2', published_at: '2026-04-02', label: 'v0.1.0-alpha.2 · FW 1.3 only' },
		'prerelease-only repos fall back to newest listed release'
	);
	assert.deepEqual(
		output.find((entry) => entry.id === 'stable-wins').latest_release,
		{ tag: 'v1.0.0', published_at: '2026-03-01', label: 'v1.0.0' },
		'stable latest_release wins over a newer prerelease in the list'
	);

	assert.equal(output.find(entry => entry.id === 'archive').latest_release?.tag, 'pack-v1', 'use a matching latest tag outside the short release cache');
	assert.equal(output.find(entry => entry.id === 'other').latest_release, null, 'never fall back to an unrelated tag');
	const splitDetails = JSON.parse(fs.readFileSync(path.join(fixture, 'src/lib/server/details.json'), 'utf8'));
	const exported = JSON.parse(fs.readFileSync(path.join(fixture, 'static/catalog.json')));
	const dual = exported.find(entry => entry.id === 'stable-wins');
	assert.deepEqual(dual.firmware_lines, ['1.3', '1.4']);
	assert.deepEqual(dual.release_firmware, { 'v1.1.0-beta.1': '1.4.0.8' });
	const makers = JSON.parse(fs.readFileSync(path.join(fixture, 'src/lib/server/makers.json'))).makers;
	const activity = makers.flatMap(m => m.releases).filter(row => row.entryId === dual.id);
	for (const rows of [splitDetails[dual.id].releases, splitDetails[dual.id].release_history, activity]) {
		assert.deepEqual(rows.map(row => [row.tag, row.label]), [
			['v1.1.0-beta.1', 'v1.1.0-beta.1 · FW 1.4 only'], ['v1.0.0', 'v1.0.0']
		]);
	}
	assert.equal(splitDetails['prerelease-only'].releases[1].label, 'v0.1.0-alpha.1', 'no inference from another alpha');
	assert.equal(output.find((entry) => entry.id === 'manual').latest_release.tag, 'docs-1');
	assert.deepEqual(splitDetails.manual.releases.map(r => r.tag), ['docs-1']);
	assert.deepEqual(splitDetails.manual.release_history.map(r => r.tag), ['docs-1']);
	assert.deepEqual(splitDetails.kit.releases.map((release) => release.tag), ['v2.0.0', 'v1.0.0', 'v0.9.0']);
	assert.deepEqual(splitDetails.boot.releases.map((release) => release.tag), ['boot-1.1', 'boot-1.0']);
	assert.match(splitDetails.boot.readme_html, /Boot about/);
	assert.equal(splitDetails.boot.readme_from_repo, false, 'about.md is not the mirrored GitHub README');
	assert.equal(splitDetails.kit.readme_from_repo, true, 'repo entry without about.md uses data/readme path');
	assert.equal(splitDetails.player.readme_from_repo, true);
	assert.equal(splitDetails.player.releases.length, 1);
	assert.equal(splitDetails.player.releases[0].tag, 'v1');
	assert.deepEqual(
		output.find((entry) => entry.id === 'host').launchers,
		['sampleboot', 'other-boot', 'old-boot'],
		'SampleBoot stays first in Works with, then other active launchers, then archived'
	);
	assert.deepEqual(
		output.find((entry) => entry.id === 'sampleboot').compatible,
		['host'],
		'Compatible with on a launcher page keeps YAML order and is not rewritten by launcher sort'
	);
	write('contributors.json', JSON.stringify({ stars: 12, contributors: [] }));
	const manualLauncher = [
		'name: SampleBoot', 'description: Primary launcher', 'author: pxcm',
		'website: https://sampleboot.com/', 'compatible: [host, player]',
		'compatible_versions: { host: 0.0.27 or later, player: 2.0 or later }', ''
	].join('\n');
	for (const field of ['compatible_firmware', 'no_boot']) {
		for (const [compatible, target, lines, message] of [
			['host, missing', 'missing', '[1.3]', /unknown entry id "missing"/],
			['host', 'player', '[1.4]', /must be listed in compatible/],
			['host', 'host', '[1.5]', /1\.3.*1\.4/]
		]) {
			write('tools/other-boot/tool.yaml', `name: Other Boot\ndescription: Launcher\nauthor: tester\nwebsite: https://example.com/\ncompatible: [${compatible}]\n${field}:\n  ${target}: ${lines}\n`);
			assert.notEqual(validate().status, 0, `${field}: invalid firmware reports fail validation`);
			const invalidBuild = spawnSync(process.execPath, [path.join(fixture, 'scripts/build-data.js')], { encoding: 'utf8' });
			assert.notEqual(invalidBuild.status, 0, `${field}: direct builds reject invalid firmware reports`);
			assert.match(invalidBuild.stderr, message);
		}
	}
	write('tools/other-boot/tool.yaml', 'name: Other Boot\ndescription: Launcher\nauthor: tester\nwebsite: https://example.com/\ncompatible: [host, player]\ncompatible_firmware: { host: [1.3, "1.4"] }\nno_boot: { player: [1.4] }\n');
	write('tools/sampleboot/tool.yaml', manualLauncher.replace('[host, player]', '[host]'));
	assert.match(validate().stderr, /compatible_versions.*player.*compatible/);
	write('tools/sampleboot/tool.yaml', manualLauncher);
	const readmeRow = { versions: '2.1', checked_by: 'Tested', status: 'Works', notes: 'From README' };
	write('compat.json', JSON.stringify({
		sampleboot: {
			source: 'https://github.com/pxcm/SampleBoot#works-with',
			updated: '2026-11-23',
			entries: { player: readmeRow }
		}
	}));
	const manualValidation = validate();
	assert.equal(manualValidation.status, 0, manualValidation.stderr);
	result = spawnSync(process.execPath, [path.join(fixture, 'scripts/build-data.js')], { encoding: 'utf8' });
	assert.equal(result.status, 0, result.stderr);
	const firmwareLauncher = JSON.parse(fs.readFileSync(path.join(fixture, 'src/lib/data.json'), 'utf8')).find((entry) => entry.id === 'other-boot');
	assert.deepEqual(firmwareLauncher.compatible_firmware, { host: ['1.3', '1.4'] }, 'numeric and quoted firmware lines normalize to strings');
	assert.deepEqual(firmwareLauncher.no_boot, { player: ['1.4'] }, 'failed boot reports reach the public catalog');
	assert.deepEqual(JSON.parse(fs.readFileSync(path.join(fixture, 'src/lib/catalog-meta.json'), 'utf8')), { stars: 12 });
	const manualDetails = JSON.parse(fs.readFileSync(path.join(fixture, 'src/lib/server/details.json'), 'utf8'));
	const manualRow = { versions: '0.0.27 or later', checked_by: '', notes: '' };
	assert.deepEqual(manualDetails.sampleboot.compat_rows, { host: manualRow, player: readmeRow });
	assert.deepEqual(manualDetails.host.compat_rows, { sampleboot: manualRow });
	assert.deepEqual(manualDetails.player.compat_rows, { sampleboot: readmeRow });
	console.log('Catalog checks passed: section discovery, invalid layouts, cross-section references, media copying, stale cleanup, release_prefix filtering and SampleBoot-first launchers.');
} finally {
	fs.rmSync(fixture, { recursive: true, force: true });
}

// The repo pattern keeps catalog values to GitHub owner/name, so enrich's API URLs and bot links stay on that repo.
const repoPattern = yaml.load(fs.readFileSync(new URL('../schema/mod.yaml', import.meta.url), 'utf8')).properties.repo.pattern;
assert.equal(repoPattern, GITHUB_REPO_RE.source, 'schema and enrich use the same repo pattern');
for (const ok of ['2wenty2wo/samplemods', 'a-b/c.d_e-f', 'owner/.github', 'owner/a..b']) assert.ok(GITHUB_REPO_RE.test(ok), ok);
for (const bad of ['../orgs', 'owner/..', 'owner/.', 'a/b?x=1', 'a/b#x', 'a/b%2e', 'a/b)', 'a_b/c', 'a/b/c', ' a/b']) assert.ok(!GITHUB_REPO_RE.test(bad), bad);

// Keep the schema and runtime path rules in sync.
const schemaProps = yaml.load(fs.readFileSync(new URL('../schema/mod.yaml', import.meta.url), 'utf8')).properties;
assert.equal(schemaProps.downloads.items.properties.asset_pattern.pattern, ASSET_PATTERN.source);
assert.equal(schemaProps.downloads.items.properties.path.pattern, PACKAGE_PATH.source);
for (const bad of ['../echo-*.zip', 'dir/echo-*.zip', 'downloads//echo-*.zip', 'echo-*-*.zip', 'echo-*.zip?x', '*-mpc.zip']) {
	assert.ok(!PACKAGE_PATH.test(bad), bad);
}
assert.equal(schemaProps.readme_path.pattern, README_PATH_RE.source, 'schema and readme-cache use the same readme_path pattern');
for (const ok of ['README.md', 'ports/mpc-sample/README.md', 'docs/Boot Guide.md', 'GUIDE.MD', 'a/..md']) assert.ok(README_PATH_RE.test(ok), ok);
for (const bad of ['https://x.test/a.md', 'file:a.md', '/a.md', '../a.md', 'a/../b.md', './a.md', 'a/./b.md', 'a//b.md', 'a\\b.md', '%2e%2e/a.md', 'a.md?x', 'a.txt', 'docs/']) assert.ok(!README_PATH_RE.test(bad), bad);
const portCopy = markReadme('ports/x/README.md', '# Port\n');
assert.equal(cachedReadmePath(portCopy), 'ports/x/README.md');
assert.equal(readmeForEntry(portCopy, 'ports/x/README.md'), '# Port\n');
assert.equal(readmeForEntry(portCopy, 'other/README.md'), '', 'a copy of another file is never served');
assert.equal(readmeForEntry(portCopy, undefined), '', 'a leftover override copy is not served once readme_path is removed');
assert.equal(readmeForEntry('# Root\n', 'ports/x/README.md'), '', 'the root README is never served for a readme_path entry');
assert.equal(readmeForEntry('# Root\n', undefined), '# Root\n', 'entries without readme_path read the cache unchanged');
assert.equal(readmeForEntry(null, undefined), '');
assert.equal(readmeForEntry('<!-- samplemods:readme_path=a.md -->\r\n# Port\r\n', 'a.md'), '# Port\r\n', 'a CRLF checkout of the cache still matches its marker');
