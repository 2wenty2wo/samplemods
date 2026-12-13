import assert from 'node:assert/strict';
import test from 'node:test';
import { checkDownloads, downloadUrls } from './health-downloads.js';

const repo = 'maker/app';
const releases = `https://github.com/${repo}/releases`;
const asset = `${releases}/download/v1/app.zip`;
const raw = `https://raw.githubusercontent.com/${repo}/main/downloads/app.zip`;
const path = 'downloads/app-*-mpc.zip';
const metadata = { packages: { [path]: { url: raw }, 'v:*-mpc.zip': { url: asset, held: true } } };
const entry = (...urls) => ({ record: { repo, downloads: urls.map(url => ({ url })) } });

test('a recovered release can clear a failure through one trusted redirect only', async () => {
	const latest = `${releases}/latest`;
	const cdn = 'https://release-assets.githubusercontent.com/package?signature=ephemeral';
	const tag = `${releases}/tag/v2`;
	const calls = [];
	const result = await checkDownloads([entry(asset, latest, raw)], {}, { [asset]: 2, [latest]: 1, [raw]: 1 }, async url => {
		calls.push(url);
		if (url === asset) return Response.redirect(cdn);
		if (url === latest) return Response.redirect(tag);
		if (url === tag) return Response.redirect(cdn);
		if (url === raw) return Response.redirect('https://release-assets.githubusercontent.com.invalid/foo');
		return new Response(null, { status: 206 });
	}, 0);
	assert.deepEqual(result, { [latest]: 1, [raw]: 1 });
	assert.deepEqual(calls, [asset, cdn, latest, tag, raw]);
});

test('only active buttons, including selected packages and explicit alternate release channels', () => {
	const fixed = [releases, `${releases}/tag/card-latest`, 'https://github.com/maker/legacy/releases/latest'];
	const { record } = entry(...fixed);
	record.downloads.push({ path }, { release_prefix: 'v', asset_pattern: '*-mpc.zip' });
	assert.deepEqual(downloadUrls(record, metadata), [...fixed, raw, asset]);
	assert.deepEqual(downloadUrls(record), fixed);
	assert.deepEqual(downloadUrls({ repo }, metadata), []);
	for (const status of ['removed', 'archived']) assert.deepEqual(downloadUrls({ ...record, status }, metadata), []);
});

test('rejects unrelated paths, credentials, external hosts and untrusted raw files', () => {
	const { record } = entry('not a URL', 'https://github.com/bad_name/app/releases', releases.replace('https:', 'http:'), releases.replace('github.com', 'github.com.evil'),
		releases.replace('github.com', 'user:pass@github.com'), releases.replace('github.com', 'github.com:8443'),
		`${asset}?token=secret`, `${releases}/edit/tag`, `${releases}/download/v1`, releases.replace('releases', 'issues'),
		raw.replace(repo, 'other/app'), raw.replace('/downloads/app.zip', ''), raw.replace('main', '%2e%2e'));
	assert.deepEqual(downloadUrls(record), []);
	assert.deepEqual(downloadUrls({ repo, downloads: [{ path }] }, { packages: { [path]: { url: 'https://evil.example' } } }), []);
});

test('counts one miss per URL, caps at two, clears healthy and obsolete URLs', async () => {
	const entries = [entry(asset, asset, releases), { record: { repo, downloads: [{ path }] } }];
	const calls = [];
	let cancelled = 0;
	const result = await checkDownloads(entries, { [repo]: metadata }, { [asset]: 1, [releases]: 2, obsolete: 2 },
		async (url, options) => {
			calls.push([url, options]);
			return { status: url === raw ? 410 : url === releases ? 200 : 404, body: { cancel() { cancelled++; } } };
		});
	assert.deepEqual(result, { [asset]: 2, [raw]: 1 });
	assert.equal(calls.length, 3);
	assert.equal(cancelled, 3);
	for (const [, options] of calls) {
		assert.equal(options.redirect, 'manual');
		assert.equal(options.credentials, 'omit');
		assert.ok(options.signal instanceof AbortSignal);
		assert.equal(new Headers(options.headers).has('authorization'), false);
	}
	assert.deepEqual(await checkDownloads([entry(asset)], {}, result, async () => ({ status: 410 })), { [asset]: 2 });
	assert.deepEqual(await checkDownloads([], {}), {});
});

test('unknown responses and transport failures preserve only existing evidence', async () => {
	const previous = { [raw]: 1, [asset]: 2 };
	for (const status of [302, 403, 429, 503, null]) {
		const result = await checkDownloads([entry(raw, asset, releases)], {}, previous, async () => {
			if (!status) throw new Error('timeout');
			return status === 302 ? Response.redirect('https://example.org') : { status };
		});
		assert.deepEqual(result, previous);
	}
});

test('rotates twelve unique URLs daily without losing unprobed misses', async () => {
	const urls = Array.from({ length: 25 }, (_, i) => `${releases}/tag/v${i}`);
	const seen = new Set();
	for (const day of [0, 1, 2]) {
		const calls = [];
		const previous = Object.fromEntries(urls.map(url => [url, 1]));
		const result = await checkDownloads([entry(...urls), entry(...urls)], {}, previous, async url => {
			calls.push(url);
			seen.add(url);
			return { status: 204 };
		}, day);
		assert.equal(calls.length, 12);
		assert.equal(new Set(calls).size, 12);
		for (const url of calls) delete previous[url];
		assert.deepEqual(result, previous);
	}
	assert.equal(seen.size, urls.length);
});
