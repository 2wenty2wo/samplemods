import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { runInNewContext } from 'node:vm';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { makerId, makerPath } from '../src/lib/makers.js';
import { isBootLauncher } from '../src/lib/boots-matrix.js';
import { CONTACT_EMAIL, SITE_NAME } from '../src/lib/site.js';
import { CATALOG_GITHUB_REPO, SECTIONS, sectionSingular, bootReportEligible, hostnameOf, websiteDuplicatesGithubRepo, targetsGithubRepo } from '../src/lib/categories.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const requireBuild = process.argv.includes('--require-build');
const contactHref = `mailto:${CONTACT_EMAIL}`;
const conduct = fs.readFileSync(path.join(root, 'CODE_OF_CONDUCT.md'), 'utf8');
assert.ok(conduct.includes(`[${CONTACT_EMAIL}](${contactHref})`), 'Keep the private reporting address in sync');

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
assert.equal(pages.length, mods.length + 8 + new Set(mods.map((m) => m.author)).size);
assert.equal(pages[0].loc, 'https://samplemods.com/');
assert.ok(pages.every((p) => p.loc.startsWith('https://samplemods.com/')));

const locs = new Set(pages.map((p) => p.loc));
assert.ok(locs.has('https://samplemods.com/releases/'));
assert.ok(locs.has('https://samplemods.com/makers/'));
assert.ok(locs.has('https://samplemods.com/boots/'));
assert.ok(locs.has('https://samplemods.com/privacy/'));
assert.ok(locs.has('https://samplemods.com/licence/'));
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
assert.equal((xml.match(/<url>/g) ?? []).length, pages.length);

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
	const privacy = fs.readFileSync(path.join(root, 'build', 'privacy', 'index.html'), 'utf8');
	// Standalone browsing sections use the shared light; date groups do not.
	for (const author of new Set(mods.map(entry => entry.author))) {
		const html = fs.readFileSync(path.join(root, 'build', makerPath(author), 'index.html'), 'utf8');
		assert.match(html, /<h2 id="projects-heading"[^>]*\bhw-band-title\b/, author);
		if (html.includes('id="maker-releases"')) {
			assert.match(html, /<h2 id="activity-heading"[^>]*\bhw-band-title\b/, author);
		}
	}
	const releases = fs.readFileSync(path.join(root, 'build/releases/index.html'), 'utf8');
	assert.doesNotMatch(releases, /<h2(?=[^>]*\bday-heading\b)[^>]*\bhw-band-title\b/);
	const system = '(prefers-color-scheme: dark)';
	const template = fs.readFileSync(path.join(root, 'src', 'app.html'), 'utf8');
	const startup = template.match(/<link id="dark-theme"[^>]*>\s*<script>(.*?)<\/script>/s)[1];
	for (const [saved, expected] of [['dark', 'all'], ['light', 'not all'], [null, system], ['invalid', system], [undefined, system]]) {
		const sheet = { media: system };
		runInNewContext(startup, {
			document: { getElementById: id => id === 'dark-theme' ? sheet : null },
			get localStorage() {
				if (saved === undefined) throw new Error('storage blocked');
				return { getItem: key => key === 'samplemods-theme' ? saved : null };
			}
		});
		assert.equal(sheet.media, expected);
	}
	const licence = fs.readFileSync(path.join(root, 'build/licence/index.html'), 'utf8');
	for (const html of [home, privacy, licence]) {
		const header = html.match(/<header\b.*?<\/header>/s)[0];
		assert.match(header, /<button\b[^>]*class="nav-theme"[^>]*aria-label="Theme: Auto \(follows device\)\. Switch to Light".*?<\/button>\s*<a\b[^>]*class="nav-github"/s);
		assert.match(html, /<link id="dark-theme"[^>]*href="\/dark.css"[^>]*media="\(prefers-color-scheme: dark\)"/);
		assert.match(html, /<footer\b.*?href="\/privacy\/"[^>]*>Privacy<\/a>/s);
		const footer = html.match(/<footer\b.*?<\/footer>/s)[0];
		assert.ok(footer.includes('href="/licence/">Licence</a>'));
		assert.ok(footer.includes(`href="${contactHref}">Contact</a>`));
		const repo = `https://github.com/${CATALOG_GITHUB_REPO}`;
		assert.deepEqual([...footer.matchAll(/href="([^"]+)"/g)].map(([, href]) => href), [
			repo, `${repo}/blob/main/CONTRIBUTING.md`,
			'/', '/releases/', '/makers/', '/boots/', '/scene/', '/submit/',
			...SECTIONS.map(section => `/?section=${sectionSingular(section)}`),
			'/about/', '/privacy/', '/licence/', contactHref, '/releases.xml', '/catalog.json',
			'/about/' // disclaimer
		]);
	}
	assert.ok(licence.includes('rel="canonical" href="https://samplemods.com/licence/"'));
	assert.ok(licence.includes(`href="https://github.com/${CATALOG_GITHUB_REPO}/blob/main/LICENSE"`));
	const credit = licence.match(/<p id="credit"[^>]*>(.*?)<\/p>/s)?.[1];
	assert.ok(credit?.includes(SITE_NAME) && credit.includes(absoluteUrl('/')), 'Credit names and links the catalog');
	assert.ok(credit.includes('CC BY 4.0') && credit.includes('https://creativecommons.org/licenses/by/4.0/'));
	assert.match(licence, /release notes/i);
	assert.match(licence, /all rights reserved/i);
	assert.ok(privacy.includes('href="https://samplemods.com/privacy/"'));
	assert.match(privacy, /Last updated[^<]*<time datetime="\d{4}-\d{2}-\d{2}"/);
	assert.match(privacy, /href="\/makers\/"[^>]*>maker profiles/i);
	assert.match(privacy, /href="[^"]*issues\/new\?template=change-entry\.yml[^"]*"[^>]*>request a correction or removal/i);
	assert.match(privacy, /repository history/i);
	assert.match(privacy, /GitHub Pages.*?IP address/s);
	assert.match(privacy, /Giscus.*?automatically/s);
	assert.match(privacy, /YouTube.*?before.*?play/s);
	assert.ok(privacy.includes('/discussions/categories/general"'));
	assert.match(privacy, /issues and discussions are public.*?private information.*?request a correction or removal/s);
	const requests = privacy.match(/<article id="requests".*?<\/article>/s)[0];
	const email = requests.indexOf(`href="${contactHref}"`);
	assert.equal(requests.match(/<a\b[^>]*href="mailto:[^"]+"[^>]*>([^<]+)<\/a>/)?.[1], CONTACT_EMAIL);
	assert.ok(email >= 0 && email < requests.indexOf('issues and discussions are public'));
	assert.match(requests, /privacy complaint/i);
	assert.deepEqual([...new Set(privacy.match(/mailto:[^"\s]+/g))], [contactHref]);
	assert.doesNotMatch(privacy, /giscus-mount|<iframe/);
	for (const route of ['submit', 'about']) {
		const html = fs.readFileSync(path.join(root, 'build', route, 'index.html'), 'utf8');
		assert.ok(html.includes('Edit this page'), `${route}: use the project edit link label`);
		if (route === 'about') {
			const data = html.match(/<h2[^>]*>Public data<\/h2>(.*?)<\/article>/s)?.[1];
			assert.ok(data?.includes('href="/licence/"'), 'Link the licence alongside the catalog export');
		}
		if (route === 'submit') {
			const menu = html.match(/<select\b[^>]*id="entry-section-select"[^>]*>(.*?)<\/select>/s);
			assert.ok(menu, 'project section menu');
			assert.match(menu[1], /<option\b[^>]*value=""[^>]*\bselected\b/, 'no section chosen by default');
		}
	}
	assert.ok(fs.existsSync(path.join(root, 'build', 'makers', 'index.html')));
	for (const author of new Set(mods.map((entry) => entry.author))) {
		assert.ok(fs.existsSync(path.join(root, 'build', 'maker', makerId(author), 'index.html')), author);
	}
	assert.match(home, /property="og:image"\s+content="https:\/\/samplemods\.com\/og-default\.png"/);
	const details = JSON.parse(fs.readFileSync(path.join(root, 'src/lib/server/details.json'), 'utf8'));
	const byId = new Map(mods.map((entry) => [entry.id, entry]));
	for (const entry of mods) {
		const html = fs.readFileSync(path.join(root, 'build', entryPath(entry), 'index.html'), 'utf8');
		assert.ok(html.includes('Edit this page'), `${entry.id}: project edit link label`);
		assert.match(html, /property="og:image"\s+content="https:\/\/samplemods\.com\/[^"]+"/);
		const title = `${entry.name} · ${SITE_NAME}`.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
		assert.ok(html.includes(`property="og:title" content="${title}"`), `${entry.id}: title follows the current entry name`);
		const actions = html.match(/<div\b[^>]*class="[^"]*\bhero-actions\b[^"]*"[^>]*>([\s\S]*?)<\/div>/);
		assert.ok(actions, `${entry.id}: hero-actions container exists`);
		const notice = html.indexOf('class="security-notice');
		assert.equal(notice >= 0, Boolean(entry.security_notice), `${entry.id}: security notice matches export`);
		if (entry.security_notice) {
			assert.ok(notice < actions.index, `${entry.id}: warn before download actions`);
			assert.ok(html.slice(notice, actions.index).includes(entry.security_notice.replaceAll('&', '&amp;').replaceAll('<', '&lt;')));
		}
		if ((entry.repo_unavailable || entry.status === 'removed') && entry.repo) {
			assert.match(html, /This repository is unavailable\./, `${entry.id}: explain availability without guessing why`);
			for (const [, url] of html.matchAll(/<(?:a|img)\b[^>]*?\s(?:href|src)="([^"]+)"/g)) {
				assert.ok(!targetsGithubRepo(url, entry.repo), `${entry.id}: no links to its unavailable repository`);
			}
			if (entry.website) assert.match(actions[1], /<span>Website<\/span>/, `${entry.id}: keep the independent website`);
		}
		if (!entry.repo && hostnameOf(entry.website)) {
			assert.match(actions[1], /<a class="[^"]*\bsite-link\b[^"]*"[^>]*>[\s\S]*?<span>Website<\/span>/, `${entry.id}: short website label`);
			if (!entry.downloads?.length && actions[1].includes('hw-action-btn orange')) {
				assert.match(actions[1], /Website[\s\S]*<span>Download release<\/span>/, `${entry.id}: short release label`);
			}
		}
		if (entry.status !== 'removed' && entry.downloads?.length) {
			const labels = [...actions[1].matchAll(/<a class="hw-action-btn orange[^"]*"[^>]*>[\s\S]*?<span>([^<]*)<\/span>/g)];
			assert.deepEqual(labels.map(m => m[1]), entry.downloads.map(d => d.label.replaceAll('&', '&amp;').replaceAll('<', '&lt;')),
				`${entry.id}: preserve custom download labels and order`);
		}
		if (
			entry.repo &&
			entry.website &&
			!entry.repo_unavailable &&
			entry.status !== 'removed' &&
			!websiteDuplicatesGithubRepo(entry.website, entry.repo)
		) {
			assert.match(actions[1], /GitHub[\s\S]*Website/, `${entry.id}: GitHub precedes Website`);
			if (actions[1].includes('Download latest release')) {
				assert.match(actions[1], /Website[\s\S]*Download latest release/, `${entry.id}: Website precedes Download`);
			}
		} else if (entry.repo && websiteDuplicatesGithubRepo(entry.website, entry.repo)) {
			assert.equal(actions[1].includes('>Website<') || /<span>Website<\/span>/.test(actions[1]), false, `${entry.id}: hides Website when it duplicates the GitHub repo`);
		}
		const shouldShow = bootReportEligible(entry);
		assert.equal(html.includes('Did it boot? Tell us'), shouldShow, `${entry.id}: boot report link visibility`);
		if (shouldShow) {
			const launcherBox = html.match(/<section\b[^>]*data-group="boots"[^>]*>([\s\S]*?)<\/section>/);
			assert.ok(launcherBox, `${entry.id}: launcher box exists even before any launcher is recorded`);
			assert.match(launcherBox[1], /Compare launchers[\s\S]*Did it boot\? Tell us/, `${entry.id}: report link follows the matrix link inside the launcher box`);
			const launcherIds = (entry.launchers ?? []).filter((id) => isBootLauncher(byId.get(id))
				&& !(entry.requires ?? []).includes(id) && !(entry.based_on ?? []).includes(id));
			assert.equal(launcherBox[1].includes('No launcher recorded yet.'), launcherIds.length === 0, `${entry.id}: empty state follows current launchers`);
			const rowsWithDetails = launcherIds.filter((id) => {
				const row = details[entry.id].compat_rows?.[id];
				return row?.versions || row?.versions_1_4 || row?.notes || byId.get(id)?.no_boot?.[entry.id]?.length;
			});
			assert.equal((launcherBox[1].match(/<details\b/g) ?? []).length, rowsWithDetails.length, `${entry.id}: Details follows current compatibility versions/notes`);
			if (rowsWithDetails.length) {
				assert.match(launcherBox[1], /<details\b[^>]*>[\s\S]*?<summary\b[^>]*>[\s\S]*?Details[\s\S]*?<\/summary>/, `${entry.id}: renders native Details toggle`);
			}
		}
		const fwDd = html.match(/<dd\b[^>]*class="[^"]*\bspec-fw-dd\b[^"]*"[^>]*>([\s\S]*?)<\/dd>/);
		if (fwDd) {
			assert.ok(!fwDd[1].includes('fw-chip'), `${entry.id}: quick facts FIRMWARE omits duplicate fw-chip`);
		}
	}
	const sitemap = fs.readFileSync(path.join(root, 'build', 'sitemap.xml'), 'utf8');
	assert.ok(sitemap.includes('<loc>https://samplemods.com/privacy/</loc>'));
	assert.ok(sitemap.includes('<loc>https://samplemods.com/licence/</loc>'));
	assert.equal((sitemap.match(/<url>/g) ?? []).length, pages.length);
	console.log('SEO checks passed (including build/ HTML assertions).');
} else {
	console.log('SEO checks passed (build/ stale or absent — HTML assertions deferred to postbuild).');
}
