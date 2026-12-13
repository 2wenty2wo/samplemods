import assert from 'node:assert/strict';
import { prepareSubmission } from './submission.js';
import { formatPullRequestBody } from './check-star-list.js';

const meta = { full_name: 'maker/Echo', description: 'Stereo delay VST2 plugin for MPC standalone.', topics: ['vst', 'ai'] };
const entries = [{ id: 'melodee-sample', section: 'apps', record: { name: 'Melodee', tags: ['delay', 'echo'] } }];
const release = { tag_name: 'v1', draft: false, prerelease: false, body: '', assets: [
	{ name: 'Echo-mpc.zip', size: 1024, state: 'uploaded', browser_download_url: 'https://github.com/maker/Echo/releases/download/v1/Echo-mpc.zip' }
] };
const zip = async () => new Response(Uint8Array.of(80, 75, 3, 4));
const prepare = (text, rel = release, fetcher = zip, metadata = meta) => prepareSubmission(metadata, text, rel, new Set(), entries, fetcher);
const good = 'Echo runs on the MPC Sample as a Knob FX.';
for (const text of ['Standalone MPC only', 'Does not run on the MPC Sample.', '## Credits\nSupports MPC Sample.', '```\nSupports MPC Sample.\n```', 'Other runs on the MPC Sample as a Knob FX.']) {
	assert.match((await prepare(text)).hold, /support/i);
}
assert.match((await prepare(good, { ...release, body: 'Support for MPC Sample has been removed.' })).hold, /support/i);
assert.match((await prepare(good, null)).hold, /release/i);
assert.match((await prepare(good, { ...release, assets: [] })).hold, /ZIP/);
assert.match((await prepare(good, release, async () => new Response('html'))).hold, /ZIP/);

const fx = await prepare('# Echo\n' + good);
assert.equal(fx.section, 'knob-fx');
assert.equal(fx.path, 'data/knob-fx/echo/knob-fx.yaml');
assert.deepEqual(fx.record.tags, ['knob-fx', 'effect', 'delay']);
assert.equal(fx.record.firmware, '1.4.0+');
assert.equal(fx.record.status, 'experimental');
assert.match(fx.record.description, /Stereo delay.*Runs as a Knob FX on the MPC Sample\./);
assert.doesNotMatch(fx.yaml, /mpc\.zip|MPC standalone/);
const review = formatPullRequestBody(fx, 'https://example.org');
assert.match(review, /README.*Echo runs on the MPC Sample/);
assert.match(review, /Echo-mpc.zip/);
assert.match(review, /Shift/);
const fromRelease = await prepare('', { ...release, body: good });
assert.match(formatPullRequestBody(fromRelease, 'list'), /Release notes.*Echo runs/);
const hostMeta = { ...meta, full_name: 'maker/Verbal-Sample' };
const host = await prepare('# Verbal Sample 0.2.2\nVerbal for **MPC Sample / Melodee**, based on Verbal.\nCopy to the SD card.', null, zip, hostMeta);
assert.equal(host.section, 'plugins');
assert.deepEqual(host.record.hosts, ['melodee-sample']);
assert.equal(host.record.install, 'sd-card');
assert.equal(host.record.firmware, undefined);
assert.match(host.yaml, /melodee-sample/);
assert.match((await prepare('Sample for MPC Sample / Melodee.', null, zip, hostMeta)).hold, /support/i);
const multi = { ...meta, full_name: 'maker/Verbal-Pro-Sample' };
assert.match((await prepare('Verbal for MPC Sample / Melodee.', null, zip, multi)).hold, /support/i);
assert.equal((await prepare('Verbal Pro for MPC Sample / Melodee.', null, zip, multi)).section, 'plugins');
assert.match((await prepare('Supports MPC Sample.', null)).hold, /host/i);
assert.match((await prepareSubmission(meta, good, release, new Set(['echo']), entries)).hold, /ID/);

const appMeta = { full_name: 'maker/Tracker', description: 'Music tracker app' };
const app = await prepare('A MOD tracker for the Akai MPC Sample, run from an SD card\nRequires firmware 1.4.0+.', null, zip, appMeta);
assert.equal(app.section, 'apps');
assert.equal(app.record.install, 'sd-card');
assert.equal(app.record.firmware, '1.4.0+');
assert.match(app.review.join(' '), /download/i);
assert.match((await prepare('Other for MPC Sample / Melodee.', null)).hold, /support/);
for (const example of [`~~~text\n${good}\n~~~`, `    ${good}`, `- Example:\n\n      ${good}`]) {
	assert.match((await prepare(example)).hold, /support/i);
	assert.match((await prepare('', { ...release, body: example })).hold, /support/i);
}
assert.equal((await prepare(`~~~\nexample\n~~~\n${good}`)).section, 'knob-fx');
for (const submit of [text => prepare(text), body => prepare('', { ...release, body })]) {
	assert.match((await submit(`> Example:\n> ${good}`)).hold, /support/i);
	assert.match((await submit(`${good}\n> MPC Sample is unsupported.`)).hold, /support/i);
	assert.equal((await submit(`${good}\n> ~~~\n> MPC Sample is unsupported.\n> ~~~`)).section, 'knob-fx');
}
assert.match((await prepare('# Runs on MPC Sample as a Knob FX')).hold, /support/i);
assert.equal((await prepare('- Runs on MPC Sample as a Knob FX')).section, 'knob-fx');
assert.match((await prepare('## Credits\n- Runs on MPC Sample as a Knob FX')).hold, /support/i);
assert.match((await prepare(`${good}\n- MPC Sample support removed\n  ===`)).hold, /support/i);
for (const heading of ['Runs on MPC Sample as a Knob FX\n===', 'Runs on MPC Sample as a Knob FX\r\n---',
	'Runs on MPC Sample as a Knob FX\nComing soon\n===', '- Runs on MPC Sample as a Knob FX\n  ===']) {
	assert.match((await prepare(heading)).hold, /support/i);
	assert.match((await prepare('', { ...release, body: heading })).hold, /support/i);
}
assert.equal((await prepare('MPC Sample (Knob FX)\n---\n\nSupports MPC Sample.')).section, 'knob-fx');
assert.equal((await prepare('# Runs on MPC Sample as a Knob FX\nSupports MPC Sample.')).section, 'knob-fx');
assert.match((await prepare('# MPC Sample (Knob FX)\nComing soon.')).hold, /support/i);
assert.match((await prepare('Supports MPC Sample.\n# MPC Sample (Knob FX)')).section, /knob-fx/);

const micro = await prepare('Verbal for MPC Sample / Melodee.\nCopy the folders into `Melodee/Plugins/` on the microSD card.', null, zip, hostMeta);
assert.equal(micro.record.install, 'sd-card');
const hostedInstall = async instruction => (await prepare(`Verbal for MPC Sample / Melodee.\n${instruction}`, null, zip, hostMeta)).record.install;
assert.equal(await hostedInstall('Extract the package and copy the **Verbal Instrument** and/or **Verbal Sample** folders into `Melodee/Plugins/` on the microSD card.'), 'sd-card');
for (const instruction of [
	'Do not copy files to the SD card.',
	"Copy files locally and don't copy them to the SD card.",
	'Copy files locally and don’t copy them to the SD card.',
	'Copy files locally and skip copying them to the SD card.',
	'Copy files from the SD card to your computer.',
	'Copy files to your computer, not to the SD card.',
	'Copy files to your computer rather than onto the SD card.',
	'Copy files to a folder not on the SD card.',
	'Copy files to the SD card only if using a different device.'
]) assert.equal(await hostedInstall(instruction), undefined, instruction);
assert.equal(await hostedInstall('Copy files to the SD card to back them up.'), undefined);
assert.equal(await hostedInstall('1. Copy the plugin onto your SD card.'), 'sd-card');
assert.equal(await hostedInstall('Copy files to the Plugins folder on the SD card.'), 'sd-card');

for (const description of ['Windows desktop plugin', 'Web installer', 'SD card required']) {
	const plugin = await prepare('Verbal for MPC Sample / Melodee.', null, zip, { ...hostMeta, description });
	assert.equal(plugin.record.install, undefined);
	assert.doesNotMatch(plugin.yaml, /^install:/m);
	assert.match(plugin.evidence.install, /unclear|omitted/i);
}
assert.match((await prepare('Verbal for MPC Sample / Melodee.\n# MPC Sample (Knob FX)', release, zip, hostMeta)).hold, /conflict/i);
const fixed = 'Fixed crashes on the MPC Sample.';
assert.equal((await prepare(`${good}\n${fixed}`)).section, 'knob-fx');
assert.match((await prepare(fixed)).hold, /support/);
for (const failure of ['Still crashes on the MPC Sample.', 'Fixed crashes on the MPC Sample, but it still fails to boot.']) {
	assert.match((await prepare(`${good}\n${failure}`)).hold, /support/, failure);
}
const warning = await prepare(good + '\nFirmware 1.4.0.8 crashes on launch.');
assert.match(warning.review.join(' '), /Possible incompatibility/);
const crowded = await prepare([good, ...[1, 2, 3, 4].map(n => `Tested on firmware 1.4.0.${n}.`),
	'Firmware 1.4.0.8 crashes on launch.'].join('\n'));
const checks = crowded.review.filter(line => line.startsWith('Check firmware'));
assert.equal(checks.length, 4);
assert.match(checks[0], /Possible incompatibility.*1\.4\.0\.8/);
const echo = await prepare(good, release, zip, { ...meta, description: 'An echo effect for the MPC Sample.', topics: ['vst'] });
assert.deepEqual(echo.record.tags, ['knob-fx', 'effect', 'delay']);

assert.match((await prepare('Verbal for MPC Sample / Melodee.\nVerbal-Sample runs on the MPC Sample as a Knob FX.', release, zip, hostMeta)).hold, /conflict/i);
assert.equal((await prepare('A synth for MPC Sample, run from an SD card.', null, zip, appMeta)).section, 'apps');

assert.match((await prepare('Supports MPC Sample.', null, zip, { full_name: 'maker/Unknown' })).hold, /section/i);
assert.equal((await prepare(good, release, zip, { ...meta, license: { spdx_id: 'MIT' } })).record.price, undefined);

// Only a positive device statement can qualify a draft, never an absence of tests.
const untested = 'Not tested on a 64-bit MPC or on the MPC Sample.';
for (const line of ['On the MPC Sample there is no screen.', 'The MPC Sample has no plugin screen.',
	'MPC Sample is a trademark. This project is not affiliated with Akai.', untested]) {
	assert.match((await prepare(line)).hold, /support/);
	assert.equal((await prepare(`${good}\n${line}`)).section, 'knob-fx', line);
}
const beta = await prepare(`${good}\n${untested}`);
assert.equal(beta.record.status, 'experimental');
assert.match(beta.review.join(' '), /not tested/i);
for (const body of ["It's not tested on the MPC Sample. We're looking for testers.", "Example: ‘The developers' build is not tested on the MPC Sample.’", "Example: 'Not tested on the MPC Sample.’", '“Not tested on the MPC Sample.”']) {
	const result = await prepare(good, { ...release, body });
	assert.ok(result.review.includes(`Possible untested hardware mention — verify (Release notes): ${body}`));
	assert.doesNotMatch(result.review.join(' '), /Maker reports/);
}
assert.ok(beta.review.includes(`Possible untested hardware mention — verify (README): ${untested}`));
for (const line of ['MPC Sample has no screen and is not supported.', 'MPC Sample support has been withdrawn.',
	'No MPC Sample support.', 'This does not run on the MPC Sample.', 'MPC Sample support planned.',
	'MPC Sample: not tested and incompatible.', 'MPC Sample is no longer supported.']) {
	assert.match((await prepare(good, { ...release, body: line })).hold, /support/i, line);
}
for (const line of ['On the MPC Sample it runs as Knob FX (see below).',
	'External Plugin Support). It also runs on the MPC Sample as a Knob FX.',
	'MPC Sample (Knob FX): firmware 1.4.0 or later, Custom Plug-In Support.',
	'Requires MPC Sample firmware 1.4.0 or later with Custom Plug-In Support enabled.']) {
	assert.equal((await prepare(line)).section, 'knob-fx', line);
}
assert.match((await prepare('Other runs on the MPC Sample as Knob FX.')).hold, /support/);

const packages = (...names) => ({ ...release, assets: names.map(name => ({ ...release.assets[0], name,
	browser_download_url: `https://github.com/maker/Echo/releases/download/v1/${name}` })) });
const sdk = 'Echo-1.2-mpc-sdk.zip', arm = 'Echo-1.2-mpc-armv7.zip', arm64 = 'Echo-1.2-mpc-aarch64.zip';
const bundle = packages(arm, sdk, arm64);
const picked = [];
const sdkDraft = await prepare(good, bundle, async url => { picked.push(url); return zip(); });
assert.equal(sdkDraft.section, 'knob-fx');
assert.deepEqual(picked, [bundle.assets[1].browser_download_url]);
assert.match(sdkDraft.review.join(' '), /mpc-sdk.zip/);
assert.match((await prepare(good, packages(arm, arm64))).hold, /architecture/i);
assert.match((await prepare(good, packages(arm64))).hold, /architecture/i);
for (const assets of [[sdk, 'Other-mpc-sdk.zip'], [sdk, 'Echo-mpc.zip'], ['Echo-mpc-live-sdk.zip'],
	['Echo-rc1-mpc-sdk.zip'], ['Echo-desktop-mpc-sdk.zip'], ['Echo-mpc-sdk.zip.exe']]) {
	assert.match((await prepare(good, packages(...assets))).hold, /ZIP/);
}
assert.match((await prepare('Not made for MPC Sample.', bundle)).hold, /support/);
assert.match((await prepare(good, bundle, async () => new Response('html'))).hold, /ZIP/);

const splitName = { ...meta, full_name: 'maker/OldHabits' };
assert.equal((await prepare('Old Habits also runs on the MPC Sample as Knob FX.', null, zip, splitName)).hold, 'No stable release');
assert.match((await prepare('Other is a plugin. It runs on the MPC Sample as Knob FX.')).hold, /support/);
assert.match((await prepare('MPC Sample (Knob FX): firmware 1.4.0 or later, disable Custom Plug-In Support.')).hold, /support/);
assert.match((await prepare('Supports MPC Sample.', bundle, zip, { ...meta, description: 'Knob FX' })).hold, /ZIP/);
assert.match((await prepare(`${good}\n## MPC Sample (Knob FX)`)).review[0], /Echo runs/);
for (const note of ['TONE is not on a knob on the MPC Sample.', 'No change to the MPC Sample knobs.',
	'Not tested on a 64-bit MPC or an MPC Sample. CPU use was not measured.',
	'Playback was confirmed on a physical MPC Sample; detailed on-device recall and CPU usage have not been measured.']) {
	assert.equal((await prepare(`${good}\n${note}`)).section, 'knob-fx', note);
}
assert.match((await prepare('Supports MPC Sample.', packages('Echo-mpc-sdk.zip'))).hold, /host/);

const wrapped = 'Needs MPC OS 3.10.1 or later. On the MPC Sample it\n  runs as Knob FX (see below). Effects only: there is no MIDI in or out.';
for (const requirement of ['3.10.1', '3.10.1 or later with External Plugin Support on',
	'3.10.1 or later with External Plugin Support on (Preferences > Enhancements (Beta))',
	'3.10.1 or later, with Preferences > Enhancements (Beta) > External Plugin Support on']) {
	assert.equal((await prepare(`- Needs MPC OS ${requirement}. On the MPC Sample it\n  runs as Knob FX (see below).`, bundle)).section, 'knob-fx', requirement);
}
for (const requirement of ['3.10.1. Other is a plugin', 'latest', '3.10.1 for Other']) {
	assert.match((await prepare(`Needs MPC OS ${requirement}. It runs on the MPC Sample as Knob FX.`)).hold, /support/, requirement);
}
assert.equal((await prepare(wrapped, bundle)).section, 'knob-fx');
assert.match((await prepare(wrapped + '\nMPC Sample support discontinued.', bundle)).hold, /support/);
assert.equal((await prepare(`${good}\nNot tested on a 64-bit MPC or an MPC Sample. CPU use on the MPC was not measured.`, bundle)).section, 'knob-fx');
assert.match((await prepare(`${good}\nMPC Sample doesn’t work.`)).hold, /support/);
assert.match((await prepare('It runs on the MPC Sample as Knob FX only in a future release.')).hold, /support/);
const direct = `${good}\nMPC Sample: use the -mpc-aarch64.zip build.`;
assert.equal((await prepare(direct, packages(arm64, arm))).section, 'knob-fx');
assert.match((await prepare(direct, bundle)).review.join(' '), /Echo-1.2-mpc-aarch64.zip/);
assert.match((await prepare(direct, packages(arm, sdk))).hold, /ZIP/);
assert.match((await prepare(good+'\nMPC Sample: use the -mpc-armv7.zip build.', bundle)).hold, /architecture/);
assert.match((await prepare(good+'\n```\nMPC Sample: use the -mpc-aarch64.zip build.\n```', packages(arm64))).hold, /architecture/);

for (const bad of ['Other-1.0-mpc-sdk.zip', 'Echo-Live-mpc-sdk.zip', 'Echo-mpc-One-mpc-sdk.zip']) {
	assert.match((await prepare(good, packages(bad))).hold, /ZIP/);
}
assert.match((await prepare('Supports MPC Sample.\n# MPC Sample (Knob FX)', bundle)).hold, /ZIP/);
assert.match((await prepare(`${good}\n# MPC Sample: use the -mpc-aarch64.zip build.`, packages(arm64))).hold, /architecture/);
assert.match((await prepare(`${good}\nMPC Sample support cancelled.`)).hold, /support/i);
assert.match((await prepare(`${good}\nMPC Sample support isn't available.`)).hold, /support/i);

for (const ignored of [`~~~\n${untested}\n~~~`, `<!-- ${untested} -->`, `## Credits\n${untested}`, `> ${untested}`]) {
	assert.doesNotMatch((await prepare(`${good}\n${ignored}`)).review.join(' '), /Possible untested hardware mention/, ignored);
	assert.doesNotMatch((await prepare(good, { ...release, body: ignored })).review.join(' '), /Possible untested hardware mention/, ignored);
}
assert.match((await prepare(good, { ...release, body: `- **${untested}**` })).review.join(' '), /Possible untested hardware mention/);
assert.match((await prepare(`${good}\nNot tested on the MPC Sample because it fails to load.`)).hold, /support/);
assert.match((await prepare(`${good}\nMPC Sample support is broken.`)).hold, /support/);
assert.match((await prepare(`${good}\nMPC Sample is not supported by this plugin.`)).hold, /support/);
assert.match((await prepare(`${good}\nMPC Sample is not supported by Akai.`)).hold, /support/);

assert.equal((await prepare('A MOD tracker for the Akai MPC Sample, run from an SD card\nHow to recover an MPC Sample that fails to boot.', null, zip, appMeta)).section, 'apps');
assert.match((await prepare(`${good}\nThis build fails to boot on the MPC Sample.`)).hold, /support/);
assert.match((await prepare(`${good}\nMPC Sample support has been disabled.`)).hold, /support/);
