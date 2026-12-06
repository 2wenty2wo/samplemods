import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { makerId, makerPath } from '../src/lib/makers.js';
import { isBootLauncher } from '../src/lib/boots-matrix.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const requireBuild = process.argv.includes('--require-build');

const { absoluteUrl, defaultShareImage, entryShareImage } = await import(
	pathToFileURL(path.join(root, 'src/lib/seo.js')).href
);
const { buildSitemapEntries, renderSitemapXml } = await import(
	pathToFileURL(path.join(root, 'src/lib/sitemap.js')).href
);
const { entryPath } = await import(pathToFileURL(path.join(root, 'src/lib/categories.js')).href);

assert.equal(absoluteUrl('/'), 'https://samplemods.com/');
assert.equal(absoluteUrl('/about/'), 'https://samplemods.com/about/');
assert.equal(absoluteUrl('/og-default.png'), 'https://samplemods.com/og-default.png');
assert.equal(absoluteUrl('https://cdn.example/x.png'), 'https://cdn.example/x.png');

const def = defaultShareImage('');
assert.equal(def.url, 'https://samplemods.com/og-default.png');
assert.equal(def.width, 1200);
assert.equal(def.height, 630);

const withShot = entryShareImage(
	{ name: 'Demo', screenshots: ['media/demo/screenshots/01.png'], logo: 'media/demo/logo.png' },
	''
);
assert.equal(withShot.url, 'https://samplemods.com/media/demo/screenshots/01.png');

const withLogo = entryShareImage({ name: 'Demo', screenshots: [], logo: 'media/demo/logo.png' }, '');
assert.equal(withLogo.url, 'https://samplemods.com/media/demo/logo.png');

const fallback = entryShareImage({ name: 'Demo', screenshots: [] }, '');
assert.equal(fallback.url, 'https://samplemods.com/og-default.png');

// The catalog file is generated; build it if this is a fresh checkout (CI, refresh job).
const dataFile = path.join(root, 'src/lib/data.json');
if (!fs.existsSync(dataFile)) {
	const { execFileSync } = await import('node:child_process');
	execFileSync(process.execPath, [path.join(root, 'scripts/build-data.js')], { stdio: 'ignore' });
}
const mods = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
assert.ok(mods.length > 0);
const pages = buildSitemapEntries(mods, '');
assert.equal(pages.length, mods.length + 6 + new Set(mods.map((m) => m.author)).size, 'homepage + releases + about + submit + makers + boots + each entry and maker');
assert.equal(pages[0].loc, 'https://samplemods.com/');
assert.ok(pages.every((p) => p.loc.startsWith('https://samplemods.com/')));

const locs = new Set(pages.map((p) => p.loc));
assert.ok(locs.has('https://samplemods.com/releases/'));
assert.ok(locs.has('https://samplemods.com/makers/'));
assert.ok(locs.has('https://samplemods.com/boots/'));
for (const author of new Set(mods.map((entry) => entry.author))) {
	assert.ok(locs.has(`https://samplemods.com${makerPath(author)}`), author);
}
for (const entry of mods) {
	assert.ok(locs.has(`https://samplemods.com${entryPath(entry)}`), entry.id);
	if (entry.section !== 'mods') {
		assert.ok(!locs.has(`https://samplemods.com/mod/${entry.id}/`), entry.id);
	}
	assert.equal(
		(entry.thumbs ?? []).length,
		(entry.screenshots ?? []).length,
		`${entry.id}: every screenshot must produce a thumbnail`
	);
	for (const thumb of entry.thumbs ?? []) {
		assert.ok(fs.existsSync(path.join(root, 'static', thumb)), `${entry.id}: missing generated thumbnail ${thumb}`);
	}
}

const xml = renderSitemapXml(pages);
assert.match(xml, /<urlset /);
assert.equal((xml.match(/<url>/g) ?? []).length, mods.length + 6 + new Set(mods.map((m) => m.author)).size);

const og = path.join(root, 'static', 'og-default.png');
assert.ok(fs.existsSync(og), 'static/og-default.png must exist');
assert.ok(fs.statSync(og).size < 200 * 1024, 'og-default.png must stay under 200 KB');
assert.ok(fs.existsSync(path.join(root, 'static', 'robots.txt')));
assert.match(
	fs.readFileSync(path.join(root, 'static', 'robots.txt'), 'utf8'),
	/Sitemap:\s*https:\/\/samplemods\.com\/sitemap\.xml/
);

const homeHtml = path.join(root, 'build', 'index.html');
const hasFreshBuild =
	fs.existsSync(homeHtml) &&
	fs.readFileSync(homeHtml, 'utf8').includes('property="og:site_name"');

if (requireBuild || hasFreshBuild) {
	assert.ok(fs.existsSync(homeHtml), 'build/index.html missing — run npm run build first');
	const home = fs.readFileSync(homeHtml, 'utf8');
	assert.ok(fs.existsSync(path.join(root, 'build', 'makers', 'index.html')));
	for (const author of new Set(mods.map((entry) => entry.author))) {
		assert.ok(fs.existsSync(path.join(root, 'build', 'maker', makerId(author), 'index.html')), author);
	}
	assert.match(home, /property="og:image"\s+content="https:\/\/samplemods\.com\/og-default\.png"/);
	const detail = fs.readFileSync(path.join(root, 'build', 'mod', 'sampqol-os', 'index.html'), 'utf8');
	assert.match(detail, /property="og:image"\s+content="https:\/\/samplemods\.com\/[^"]+"/);
	assert.match(detail, /property="og:title"\s+content="SampQOL OS · Sample Mods"/);
	for (const id of ['sampqol-os', 'gridzilla']) {
		const html = fs.readFileSync(path.join(root, 'build', 'mod', id, 'index.html'), 'utf8');
		const actions = html.match(/<div\b[^>]*class="[^"]*\bhero-actions\b[^"]*"[^>]*>([\s\S]*?)<\/div>/);
		assert.ok(actions, `${id}: hero-actions container exists`);
		assert.match(actions[1], /GitHub[\s\S]*Website[\s\S]*Download/, `${id}: hero buttons order GitHub → Website → Download`);
	}
	for (const [entryId, shouldShow] of [['sampqol-os', true], ['gridzilla', true], ['sampleboot', false], ['mpselector', false], ['hs-boot', false]]) {
		const entry = mods.find((mod) => mod.id === entryId);
		const html = fs.readFileSync(path.join(root, 'build', entryPath(entry), 'index.html'), 'utf8');
		assert.equal(html.includes('Did it boot? Tell us'), shouldShow, `${entryId}: boot report link visibility`);
		if (shouldShow) {
			const launcherBox = html.match(/<section\b[^>]*data-group="boots"[^>]*>([\s\S]*?)<\/section>/);
			assert.ok(launcherBox, `${entryId}: launcher box exists even before any launcher is recorded`);
			assert.match(launcherBox[1], /See the full launcher matrix[\s\S]*Did it boot\? Tell us/, `${entryId}: report link follows the matrix link inside the launcher box`);
			if (entryId === 'gridzilla') {
				assert.ok(launcherBox[1].includes('No launcher recorded yet.'), 'gridzilla: shows empty-state launcher message');
			}
			if (entryId === 'sampqol-os') {
				assert.match(launcherBox[1], /<details\b[^>]*>[\s\S]*?<summary\b[^>]*>[\s\S]*?Details[\s\S]*?<\/summary>/, 'sampqol-os: renders native <details> toggle for launcher version/notes');
			}
		}
	}
	const calcHtml = fs.readFileSync(path.join(root, 'build', 'app', 'mpc-calculator', 'index.html'), 'utf8');
	const calcBox = calcHtml.match(/<section\b[^>]*data-group="boots"[^>]*>([\s\S]*?)<\/section>/);
	assert.ok(calcBox && !calcBox[1].includes('<details'), 'mpc-calculator: omits <details> toggle when no version/notes exist');
	for (const entry of mods.filter((mod) => mod.install !== 'sd-card' || isBootLauncher(mod) || ['guides', 'dev'].includes(mod.section))) {
		const html = fs.readFileSync(path.join(root, 'build', entryPath(entry), 'index.html'), 'utf8');
		assert.ok(!html.includes('Did it boot? Tell us'), `${entry.id}: no boot report for non-SD-card, launcher, guide or developer entries`);
	}
	const sitemap = fs.readFileSync(path.join(root, 'build', 'sitemap.xml'), 'utf8');
	assert.equal((sitemap.match(/<url>/g) ?? []).length, mods.length + 6 + new Set(mods.map((m) => m.author)).size);
	console.log('SEO checks passed (including build/ HTML assertions).');
} else {
	console.log('SEO checks passed (build/ stale or absent — HTML assertions deferred to postbuild).');
}
