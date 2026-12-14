import assert from 'node:assert/strict';
import { resolvePackages } from './downloads.js';

const repo = 'owner/fx';
const base = `https://raw.githubusercontent.com/${repo}/`;
const sha = 'a'.repeat(40);
const path = 'downloads/delay-*-mpc.zip';
const rows = [{ label: 'Delay', path }];
const file = version => ({ sha: 'b'.repeat(40), type: 'file', size: 42, name: `delay-${version}-mpc.zip`,
	download_url: `${base}${sha}/downloads/delay-${version}-mpc.zip` });
const pick = (files, previous) => resolvePackages(repo, rows, previous, [], { 'downloads/': { files, sha } }, () => {});
const first = pick([file('1.9.0'), file('1.10.0'), file('2.0.0-beta'), file('1.0.0')]);
assert.equal(first[path].fingerprint, 'b'.repeat(40));
assert.equal(first[path].url, file('1.10.0').download_url);
for (const files of [[], [file('1.0.0')], [file('2.0.0'), file('2.0.0')],
	[{ ...file('2.0.0'), download_url: 'https://example.org/other' }], [{ ...file('2.0.0'), size: 0 }]]) {
	const held = pick(files, first)[path];
	assert.equal(held.url, first[path].url);
	assert.equal(held.held, true);
}
assert.deepEqual(pick([]), {});
assert.deepEqual(resolvePackages(repo, [{ path: '../bad-*-mpc.zip' }], {}, [], {}, () => {}), {});
const rootPath = 'echo-*-copy-paste.zip';
const rootFile = name => ({ ...file('1.0.0'), name, download_url: `${base}${sha}/${name}` });
const root = rootFile('echo-1.2.0-copy-paste.zip');
const sibling = rootFile('delay-8.0.0-mpc.zip');
const mixed = [...rows, { path: rootPath }, { path: 'delay-*-mpc.zip' }];
const fromBoth = (files, previous) => resolvePackages(repo, mixed, previous, [], {
	'downloads/': { files: [file('1.0.0')], sha }, '': { files, sha }
}, () => {});
const selected = fromBoth([root, sibling, rootFile('echo-9.0.0-mpc.zip'), rootFile('echo-2.0.0-rc-copy-paste.zip')]);
assert.equal(selected[rootPath]?.url, root.download_url);
assert.equal(selected[path].url, file('1.0.0').download_url);
assert.equal(selected['delay-*-mpc.zip'].url, sibling.download_url);
for (const files of [[sibling], [root, root], [{ ...root, download_url: file('1.2.0').download_url }], Array(1000).fill(root)]) {
	assert.equal(fromBoth(files)[rootPath], undefined);
	assert.deepEqual(fromBoth(files, selected)[rootPath], { ...selected[rootPath], held: true });
}
const zip = `https://github.com/${repo}/releases/download/Fx-v1.10.0/Fx-1.10.0-mpc.zip`;
const asset = { digest: 'sha256:test', state: 'uploaded', size: 50, name: 'Fx-1.10.0-mpc.zip', browser_download_url: zip };
const release = { tag_name: 'Fx-v1.10.0', assets: [asset] };
const resolve = (releases, asset_pattern = '*-mpc.zip') => resolvePackages(repo, [{ label: 'Fx', release_prefix: 'Fx-v', asset_pattern }], {}, releases, undefined, () => {})[`Fx-v:${asset_pattern}`];
assert.equal(resolve([release]).fingerprint, asset.digest);
const overlap = { ...asset, name: 'Fx-mpc.zip', browser_download_url: zip.replace(asset.name, 'Fx-mpc.zip') };
assert.equal(resolve([{ ...release, assets: [overlap] }], 'Fx-*-mpc.zip'), undefined);
assert.equal(resolve([{ ...release, assets: [overlap, asset] }], 'Fx-*-mpc.zip').url, zip);
assert.equal(resolve([release, { tag_name: 'Other-v9.0.0' }, { tag_name: 'Fx-v1.9.0', assets: [] },
	{ tag_name: 'Fx-v2.0.0', prerelease: true }, { tag_name: 'Fx-v3.0.0', draft: true }]).url, zip);
for (const assets of [[], [asset, asset], [{ ...asset, name: 'Fx-1.10.0-macos.zip' }], undefined]) {
	assert.equal(resolve([{ ...release, assets }]), undefined);
}
console.log('Download checks passed: numeric versions, exact assets, pinned files and retained URLs.');