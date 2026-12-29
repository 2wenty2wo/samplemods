// Run after npm run build and npx playwright install chromium. No preview server needed.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { resolve, sep } from 'node:path';
import axe from 'axe-core';
import { chromium } from 'playwright';
import { CATALOG_PAGE_SIZE, RELEASE_PAGE_SIZE, sectionLabel, sectionSingular } from '#lib/categories.js';

const build = resolve('build');
const origin = 'http://localhost';
assert(existsSync('build/index.html'), 'Run npm run build first');

const catalog = JSON.parse(readFileSync('build/catalog.json', 'utf8'));
// Raw bytes across all emitted routes, independent of caching and network speed.
const assets = readdirSync('build/_app', { recursive: true });
function budget(label, bytes, limit) {
  console.log(`${label}: ${bytes} / ${limit} bytes`);
  assert(bytes > 0 && bytes <= limit, `${label} missing or over budget`);
}
budget('Catalog HTML', statSync('build/index.html').size, 8_000 * catalog.length);
for (const [ext, limit] of [['.js', 700_000 + 2_000 * catalog.length], ['.css', 175_000]]) {
  const files = assets.filter(file => file.endsWith(ext));
  budget(ext, files.reduce((n, file) => n + statSync(`build/_app/${file}`).size, 0), limit);
}

const pathFor = item => `/${sectionSingular(item.section)}/${item.id}/`;
const project = catalog.find(item => {
  if (!item.screenshots?.length) return false;
  const html = readFileSync(`${build}${pathFor(item)}index.html`, 'utf8');
  return html.includes('shot-thumb-btn mosaic-btn') && html.includes('data-suggestion=');
});
assert(project, 'Need a project with expandable screenshots and related projects');
const path = pathFor(project);
const section = sectionSingular(project.section);
const label = section === 'dev' ? 'Dev' : sectionLabel(project.section);

async function audit(page) {
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `Overflow: ${page.url()}`);
  await page.addScriptTag({ content: axe.source });
  const findings = await page.evaluate(async () => {
    const { violations } = await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] });
    return violations.map(({ id, nodes }) => [id, nodes.length, nodes[0].target, nodes[0].failureSummary]);
  });
  assert.deepEqual(findings, [], `Accessibility: ${page.url()} ${JSON.stringify(findings)}`);
}

async function checkPagination(page, pageSize, selector, total) {
  const links = page.locator(selector);
  const controls = page.locator('.load-more');
  assert.equal(await links.count(), Math.min(pageSize, total));
  assert.equal(await controls.count(), Number(total > pageSize));
  if (total <= pageSize) return;
  const next = Math.min(pageSize, total - pageSize);
  await controls.getByRole('button', { name: `Load ${next} more` }).press('Enter');
  await page.waitForURL(url => url.searchParams.get('show') === String(2 * pageSize));
  assert.equal(await links.count(), pageSize + next);
  assert(await links.nth(pageSize).evaluate(el => el === document.activeElement));
}

async function exercise(page, width) {
  const errors = [];
  page.setDefaultTimeout(45000);
  page.on('pageerror', error => errors.push(error.message));
  await page.context().route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.origin !== origin) return route.abort();
    const file = resolve(build, '.' + decodeURIComponent(url.pathname) + (url.pathname.endsWith('/') ? 'index.html' : ''));
    if (!file.startsWith(build + sep) || !existsSync(file) || !statSync(file).isFile()) {
      errors.push(url.pathname);
      return route.fulfill({ status: 404 });
    }
    return route.fulfill({ path: file });
  });

  console.log(width, path);
  await page.goto(origin, { waitUntil: 'domcontentloaded' });
  await page.locator('button[data-theme]:enabled').waitFor();
  const cards = page.locator('a.card-primary');
  const search = page.getByRole('searchbox');
  const filter = page.getByRole('search').getByRole('button', { name: new RegExp(`^${label} `) });
  await checkPagination(page, CATALOG_PAGE_SIZE, 'a.card-primary', catalog.length);
  await filter.click();
  await page.waitForURL(url => url.searchParams.get('section') === section);
  assert(!new URL(page.url()).searchParams.has('show'));
  assert.equal(await filter.getAttribute('aria-pressed'), 'true');
  const paths = await cards.evaluateAll(links => links.map(link => link.pathname));
  assert(paths.includes(path) && paths.every(p => p.startsWith(`/${section}/`)));
  await search.fill('no-such-project-587214');
  await cards.first().waitFor({ state: 'detached' });
  await search.fill(project.name);
  const card = page.locator(`a.card-primary[href="${path}"]`);
  await card.waitFor();
  assert(await cards.count() < paths.length);
  await page.waitForURL(url => url.searchParams.get('q') === project.name);
  await audit(page);
  await card.click();
  await page.waitForURL(origin + path);
  const comments = page.locator('.giscus-mount script[src="https://giscus.app/client.js"][data-mapping="pathname"]');
  const original = await comments.elementHandle();
  await audit(page);

  const thumbnails = page.locator('.shot-thumb-btn:not(.mosaic-btn)');
  const firstHidden = await thumbnails.count();
  const expand = page.locator('.shot-grid .mosaic-btn');
  await expand.press('Enter');
  const trigger = thumbnails.nth(firstHidden);
  await trigger.waitFor();
  assert(await trigger.evaluate(el => el === document.activeElement));
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog');
  await dialog.waitFor();
  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'hidden' });
  assert(await trigger.evaluate(el => el === document.activeElement));
  await page.locator('[aria-label="Screenshots"] .media-toggle-btn').click();
  await page.locator('.mosaic-btn:focus').waitFor();

  const suggestion = page.locator('a[data-suggestion]').first();
  const next = await suggestion.getAttribute('href');
  assert(next && next !== path);
  await suggestion.click();
  await page.waitForURL(origin + next);
  await page.waitForFunction(node => !node.isConnected, original);
  await comments.waitFor({ state: 'attached' });
  assert.equal(await page.locator('.giscus-mount script').count(), 1);
  await page.goBack();
  await page.waitForURL(origin + path);
  await page.goBack();
  await card.waitFor();
  assert.equal(await search.inputValue(), project.name);
  assert.equal(await filter.getAttribute('aria-pressed'), 'true');

  for (const [mode, media] of [['Light', 'not all'], ['Dark', 'all'], ['Auto', '(prefers-color-scheme: dark)']]) {
    await page.locator('button[data-theme]').click();
    await page.locator(`button[data-theme="${mode}"]`).waitFor();
    assert.equal(await page.locator('#dark-theme').getAttribute('media'), media);
    assert.equal(await page.evaluate(() => localStorage.getItem('samplemods-theme')), mode === 'Auto' ? null : mode.toLowerCase());
  }
  if (width === 390) {
    const menu = page.locator('[aria-controls="primary-menu"]');
    await menu.click();
    await page.locator('#primary-menu').waitFor();
    await page.keyboard.press('Escape');
    await page.locator('#primary-menu').waitFor({ state: 'hidden' });
    await menu.click();
  }
  await page.locator('#primary-menu a[href="/boots/"]').click();
  await page.waitForURL(origin + '/boots/');
  await comments.waitFor({ state: 'attached' });

  await page.goto(origin + '/releases/');
  await page.locator('button[data-theme]:enabled').waitFor();
  const sections = page.locator('.section-filter-group button');
  const total = Number(await sections.first().locator('.btn-count').textContent());
  const rows = page.locator('.release-entry-link');
  const html = readFileSync('build/releases/index.html', 'utf8');
  assert.equal((html.match(/<article class="release-row /g) ?? []).length, Math.min(total, RELEASE_PAGE_SIZE));
  await checkPagination(page, RELEASE_PAGE_SIZE, '.release-entry-link', total);
  await page.reload();
  await page.locator('button[data-theme]:enabled').waitFor();
  assert.equal(await rows.count(), Math.min(2 * RELEASE_PAGE_SIZE, total));
  const days = await page.locator('.day-heading').allTextContents();
  assert.equal(new Set(days).size, days.length, 'a split day keeps one heading');
  if (await sections.count() > 1) {
    const count = Number(await sections.nth(1).locator('.btn-count').textContent());
    await sections.nth(1).click();
    assert(!new URL(page.url()).searchParams.has('show'));
    assert.equal(await rows.count(), Math.min(count, RELEASE_PAGE_SIZE));
    await page.getByRole('button', { name: 'Reset filter' }).click();
    assert.equal(await rows.count(), Math.min(total, RELEASE_PAGE_SIZE));
    if (width === 1280 && total > 2 * RELEASE_PAGE_SIZE) {
      await page.getByRole('button', { name: `Show all ${total}` }).click();
      assert.equal(await rows.count(), total);
      assert.equal(await page.locator('.load-more').count(), 0);
    }
  }
  assert.deepEqual(errors, []);
  console.log(`${width}px passed: ${path}`);
}

const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH });
try {
  for (const width of [1280, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 844 }, isMobile: width === 390,
      hasTouch: width === 390, reducedMotion: 'reduce', serviceWorkers: 'block' });
    await exercise(page, width);
    await page.close();
  }
} finally {
  await browser.close();
}
