import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { compile } from 'svelte/compiler';
import { render } from 'svelte/server';
import { GISCUS, giscusScriptAttributes, isGiscusConfigured } from '../src/lib/giscus.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// 1. Without IDs the config stays dormant.
const emptyConfig = { ...GISCUS, repoId: '', categoryId: '' };
assert.equal(isGiscusConfigured(emptyConfig), false, 'config without IDs is dormant');
assert.equal(giscusScriptAttributes(emptyConfig), null);
assert.equal(giscusScriptAttributes({ ...GISCUS, repoId: 'R_123', categoryId: '   ' }), null);
assert.equal(giscusScriptAttributes({ ...GISCUS, repoId: '', categoryId: 'DIC_123' }), null);

const activeConfig = { ...GISCUS, repoId: 'R_test123', categoryId: 'DIC_test456' };
const attrs = giscusScriptAttributes(activeConfig);
assert.ok(attrs);
assert.equal(attrs['data-repo'], '2wenty2wo/samplemods');
assert.equal(attrs['data-repo-id'], 'R_test123');
assert.equal(attrs['data-category-id'], 'DIC_test456');
assert.equal(attrs['data-mapping'], 'pathname');
assert.equal(attrs['data-reactions-enabled'], '1');
assert.equal(attrs['data-input-position'], 'bottom');
assert.equal(attrs['data-loading'], 'lazy');
assert.equal(attrs['data-lang'], 'en');

if (GISCUS.theme.endsWith('/giscus-theme.css')) {
	const theme = fs.readFileSync(path.join(root, 'static', 'giscus-theme.css'), 'utf8');
	const [light, dark] = theme.split('@media (prefers-color-scheme: dark) {');
	assert.ok(dark, 'custom comments theme supports dark mode');
	const comments = fs.readFileSync(path.join(root, 'src/lib/components/Comments.svelte'), 'utf8');
	assert.match(comments, /\.giscus-mount :global\(\.giscus-frame\)\s*\{[^}]*color-scheme:\s*inherit;/,
		'the embedded theme must follow the site switch, not just the device');
	// Code highlighting uses the chassis neutrals and the two MPC accents.
	const palette = new Set(['#121317', '#191b20', '#eceae5', '#a8adb8', '#ff8a1e', '#008cc1']);
	const syntaxTokens = css => [...css.matchAll(/--color-prettylights-syntax-([\w-]+):\s*([^;]+);/g)];
	const syntax = syntaxTokens(dark);
	assert.ok(syntax.length > 0);
	// Missing overrides would silently restore light-mode colours.
	assert.deepEqual(new Set(syntax.map(m => m[1])), new Set(syntaxTokens(light).map(m => m[1])));
	assert.match(dark, /--color-success-fg:\s*#008cc1;/i);
	assert.match(dark, /--color-danger-fg:\s*#ff8a1e;/i);
	for (const [, name, value] of syntax) {
		assert.ok(palette.has(value.toLowerCase()), `unexpected dark syntax colour for ${name}: ${value}`);
	}
}

// 2. Compile and SSR-render Comments.svelte: empty without IDs, populated when configured.
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'comments-test-'));
try {
	const svelteServerUrl = import.meta.resolve('svelte/internal/server');
	const compileSvelte = (relPath, outName, rewrite = (code) => code) => {
		const source = fs.readFileSync(path.join(root, relPath), 'utf8');
		const { js } = compile(source, { filename: relPath, generate: 'server' });
		const outPath = path.join(tmp, outName);
		fs.writeFileSync(outPath, rewrite(js.code).replaceAll("'svelte/internal/server'", JSON.stringify(svelteServerUrl)));
		return outPath;
	};
	const iconUrl = pathToFileURL(compileSvelte('src/lib/ExternalIcon.svelte', 'ExternalIcon.mjs')).href;
	const giscusUrl = pathToFileURL(path.join(root, 'src/lib/giscus.js')).href;
	const commentsPath = compileSvelte('src/lib/components/Comments.svelte', 'Comments.mjs', (code) =>
		code
			.replaceAll('$lib/ExternalIcon.svelte', iconUrl)
			.replaceAll('$lib/giscus.js', giscusUrl)
	);
	const { default: Comments } = await import(pathToFileURL(commentsPath).href);

	const stripComments = (html) => html.replace(/<!--[\s\S]*?-->/g, '').trim();

	const dormant = render(Comments, { props: { pathname: '/app/sampleterm/', repo: 'OSCILLUNE/SampleTERM', config: emptyConfig } });
	assert.equal(stripComments(dormant.body), '', 'Comments renders nothing while IDs are empty');

	const withRepo = render(Comments, {
		props: { pathname: '/app/sampleterm/', repo: 'OSCILLUNE/SampleTERM', config: activeConfig }
	});
	assert.match(withRepo.body, /<h2[^>]*hw-band-title[^>]*>Comments<\/h2>/);
	assert.match(withRepo.body, /Bugs in this project belong on/);
	assert.match(withRepo.body, /https:\/\/github\.com\/OSCILLUNE\/SampleTERM\/issues/);

	const withoutRepo = render(Comments, {
		props: { pathname: '/boots/', config: activeConfig }
	});
	assert.match(withoutRepo.body, /<h2[^>]*hw-band-title[^>]*>Comments<\/h2>/);
	assert.match(withoutRepo.body, /Bugs in a project belong on that project's own repo\./);
	assert.doesNotMatch(withoutRepo.body, /\/issues/);

	const withHint = render(Comments, {
		props: { pathname: '/maker/x/', hint: 'Ask the maker a question.', config: activeConfig }
	});
	assert.match(withHint.body, /Ask the maker a question\./);
	assert.doesNotMatch(withHint.body, /Bugs in/, 'a custom hint replaces the bug-report hint');
} finally {
	fs.rmSync(tmp, { recursive: true, force: true });
}

console.log('Comments checks passed: dormant without IDs, configured attributes and repo-aware hint.');
