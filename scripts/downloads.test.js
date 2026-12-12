import assert from 'node:assert/strict';
import { packageRule, resolvePackages } from './downloads.js';

const repo = 'owner/fx';
const base = `https://raw.githubusercontent.com/${repo}/`;
const sha = 'a'.repeat(40);
const url = `${base}main/downloads/delay-1.0.0-mpc.zip`;
const rows = [{ label: 'Delay', url }];
const file = version => ({ type: 'file', size: 42, name: `delay-${version}-mpc.zip`,
	download_url: `${base}${sha}/downloads/delay-${version}-mpc.zip` });
const pick = (files, previous) => resolvePackages(repo, rows, previous, [], { files, sha }, () => {});
const first = pick([file('1.9.0'), file('1.10.0'), file('2.0.0-beta'), file('1.0.0')]);
assert.equal(first[url].url, file('1.10.0').download_url);
for (const files of [[], [file('1.0.0')], [file('2.0.0'), file('2.0.0')],
	[{ ...file('2.0.0'), download_url: 'https://example.org/other' }], [{ ...file('2.0.0'), size: 0 }]]) {
	const held = pick(files, first)[url];
	assert.equal(held.url, first[url].url);
	assert.equal(held.held, true);
}
assert.equal(packageRule('wrong/repo', url), null);
assert.equal(packageRule(repo, url.replace('downloads/', '../')), null);
assert.equal(packageRule(repo, url.replace('-mpc', '-macos')), null);
const seed = `https://github.com/${repo}/releases/download/Fx-v1.0.0/Fx-1.0.0-mpc.zip`;
const zip = seed.replaceAll('1.0.0', '1.10.0');
const asset = { state: 'uploaded', size: 50, name: 'Fx-1.10.0-mpc.zip', browser_download_url: zip };
const release = { tag_name: 'Fx-v1.10.0', assets: [asset] };
const resolve = releases => resolvePackages(repo, [{ label: 'Fx', url: seed }], {}, releases, undefined, () => {})[seed];
assert.equal(resolve([release, { tag_name: 'Other-v9.0.0' }, { tag_name: 'Fx-v1.9.0', assets: [] },
	{ tag_name: 'Fx-v2.0.0', prerelease: true }, { tag_name: 'Fx-v3.0.0', draft: true }]).url, zip);
for (const assets of [[], [asset, asset], [{ ...asset, name: 'Fx-1.10.0-macos.zip' }], undefined]) {
	assert.equal(resolve([{ ...release, assets }]).url, seed);
}
console.log('Download checks passed: numeric versions, exact assets, pinned files and retained URLs.');
