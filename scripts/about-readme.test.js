import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { compile } from 'svelte/compiler';
import { render } from 'svelte/server';

// Compile the About card and its two children in memory for SSR.
function component(filename) {
	const { js } = compile(readFileSync(filename, 'utf8'), { filename, generate: 'server' });
	const code = js.code
		.replaceAll('svelte/internal/server', import.meta.resolve('svelte/internal/server'))
		.replace(/#lib\/([\w/]+\.svelte)/g, (_, path) => component(`src/lib/${path}`));
	return `data:text/javascript;base64,${Buffer.from(code).toString('base64')}`;
}
const { default: AboutReadme } = await import(component('src/lib/components/AboutReadme.svelte'));
const website = 'https://maker.example/plugins/delay';
const linked = { repo: 'maker/host', readme_link_only: true, release_prefix: 'delay-v', website };
function about(mod, siteHost = 'maker.example') {
	return render(AboutReadme, { props: { mod, siteHost, isLongReadme: false } }).body;
}

test('link-only About points to the product page instead of a shared root README', () => {
	const html = about(linked);
	assert.match(html, /More details on/);
	assert.ok(html.includes(`href="${website}"`));
	assert.doesNotMatch(html, /github\.com/);
});

test('link-only entries without a release prefix keep their root README', () => {
	const html = about({ repo: linked.repo, readme_link_only: true, website });
	assert.ok(html.includes('href="https://github.com/maker/host#readme"'));
	assert.match(html, /Read the project documentation on/);
});

test('explicit documentation, ordinary repositories and missing sites keep GitHub links', () => {
	const path = 'https://github.com/maker/host/blob/main/delay/README.md';
	assert.ok(about({ ...linked, readme_url: path }).includes(`href="${path}"`));
	for (const html of [
		about({ ...linked, readme_link_only: false }),
		about({ ...linked, website: null }, null),
		about(linked, null)
	]) {
		assert.ok(html.includes('href="https://github.com/maker/host#readme"'));
	}
});

test('removed and unavailable repositories never regain GitHub links', () => {
	for (const state of [{ status: 'removed' }, { repo_unavailable: true }]) {
		assert.ok(about({ ...linked, ...state }).includes(`href="${website}"`));
		assert.doesNotMatch(about({ ...linked, ...state, website: null }, null), /href=/);
	}
});
