import assert from 'node:assert/strict';
import { renderMarkdown } from './render-markdown.js';

const options = { repo: 'owner/project', branch: 'feature/docs', readmePath: 'docs/README.md', name: 'Project' };
const html = renderMarkdown(`# Project v1.2.3

## Install
[guide](install.md) [root](/LICENSE) [section](#install) [external](https://example.com)
![screen](images/screen.png) ![root screen](/screen.png)
![build](https://img.shields.io/badge/build-passing-green) ![CI](https://github.com/owner/project/actions/workflows/test.yml/badge.svg)
<h1>Project</h1><script>alert('script')</script><style>body{display:none}</style><iframe src="https://example.com">frame</iframe>
<img src="javascript:alert(1)" onerror="alert(1)"><a href="javascript:alert(1)" onclick="alert(1)">bad</a>
<img src="data:image/svg+xml,evil"><img src="http://[invalid">
<svg><a href="javascript:alert(1)">svg</a></svg>
<details><summary>More</summary><b>Details</b></details>
`, options);
assert.doesNotMatch(html, /<h1|<script|<style|<iframe|<svg|javascript:|onclick|onerror|data:image|shields\.io|badge\.svg|display:none/);
assert.match(html, /https:\/\/github.com\/owner\/project\/blob\/feature%2Fdocs\/docs\/install.md/);
assert.match(html, /https:\/\/github.com\/owner\/project\/blob\/feature%2Fdocs\/LICENSE/);
assert.match(html, /docs\/README.md#install/);
assert.match(html, /https:\/\/raw.githubusercontent.com\/owner\/project\/feature%2Fdocs\/docs\/images\/screen.png/);
assert.match(html, /https:\/\/raw.githubusercontent.com\/owner\/project\/feature%2Fdocs\/screen.png/);
assert.match(html, /href="https:\/\/example.com\/" target="_blank" rel="noopener nofollow"/);
assert.match(html, /<details><summary>More<\/summary><b>Details<\/b><\/details>/);
assert.equal(renderMarkdown('', options), '');
assert.match(renderMarkdown('# Different title', options), /<h1>Different title<\/h1>/);
const local = renderMarkdown('[Guide](guide.pdf) ![Screen](/images/screen.png)<script>unsafe()</script><img src="javascript:unsafe()" onerror="unsafe()">', { website: 'https://maker.example/products/synth/' });
assert.match(local, /href="https:\/\/maker.example\/products\/synth\/guide.pdf" target="_blank" rel="noopener nofollow"/);
assert.match(local, /src="https:\/\/maker.example\/images\/screen.png"/);
assert.doesNotMatch(local, /script|javascript:|onerror|github.com/);
// Removed repositories keep readable text and independent destinations, not dead links or images.
const unavailable = renderMarkdown(`
[**Guide**](guide.md) [section](#install) [release](https://www.github.com/OWNER/Project/releases)
![panel](images/panel.png) [raw](https://raw.githubusercontent.com/owner/project/main/page.md)
[archive](https://codeload.github.com/owner/project/zip/main) [api](https://api.github.com/repos/owner/project/releases)
[other](https://github.com/owner/project-extra) [doc](https://maker.example/guide)
![other](https://raw.githubusercontent.com/owner/other/main/panel.png) [contact](mailto:help@example.org)
`, { ...options, status: 'removed' });
assert.match(unavailable, /<strong>Guide<\/strong> section release/);
assert.doesNotMatch(unavailable, /owner\/project\/|<a\b[^>]*>raw<|<a\b[^>]*>archive<|<a\b[^>]*>api</i);
for (const href of ['https://github.com/owner/project-extra', 'https://maker.example/guide', 'mailto:help@example.org']) {
	assert.ok(unavailable.includes(`href="${href}"`));
}
assert.ok(unavailable.includes('src="https://raw.githubusercontent.com/owner/other/main/panel.png"'));
assert.match(renderMarkdown('[clone](https://github.com/Owner/Project.git)', { ...options, status: 'removed' }), /<p>clone<\/p>/);
assert.match(renderMarkdown('[guide](install.md)', { repo: 'another/tool', status: 'removed' }), /<p>guide<\/p>/);
assert.match(renderMarkdown('[guide](install.md)', { repo: 'another/tool', status: 'archived' }), /<a href=/);
assert.match(renderMarkdown('[guide](install.md)', { website: 'https://example.org', status: 'removed' }), /href="https:\/\/example.org\/install.md"/);
console.log('Markdown checks passed: safe HTML, relative URLs, external links, badges and duplicate titles.');
