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