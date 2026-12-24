import assert from 'node:assert/strict';
import fs from 'node:fs';
import { entryPath, sectionFromParam, sectionLabel } from '../src/lib/categories.js';
import { makerPath } from '../src/lib/makers.js';
import { projectSuggestions } from '../src/lib/server/project-suggestions.js';

const current = { id: 'echo', name: 'Echo', author: 'Studio', section: 'knob-fx', tags: ['effect', 'delay'] };
const make = (id, extra = {}) => ({ ...current, id, name: id, ...extra });
const ids = (cards) => cards.map(card => card.id);
const other = make('guide', { section: 'guides', tags: undefined });
const one = projectSuggestions(current, [current, other, make('old', { status: 'removed' })]);
assert.deepEqual(ids(one.maker), ['guide'], 'other projects by the same maker across sections');
assert.deepEqual(one.similar, []);

const rival = (id, extra = {}) => make(id, { author: 'Neighbour', ...extra });
const catalog = [current, other, make('sibling'), rival('pack', { tags: ['delay', 'pitch', 'glitch'] }),
	rival('solo', { tags: ['Delay'], website: 'https://example.org/', thumbs: ['a.webp', 'b.webp'] }),
	rival('wrong', { section: 'apps' }), rival('empty', { tags: undefined }), rival('off', { status: 'archived' }),
	rival('dormant', { archived: true }), rival('idea', { status: 'concept' }), rival('delisted', { status: 'removed' })];
const offline = { repo_unavailable: true };
const reachable = projectSuggestions(current, [
	make('closed', offline), rival('missing', { ...offline, downloads: [] }),
	make('mirror', { ...offline, downloads: [{ url: 'https://example.org/file' }] }),
	rival('independent', { ...offline, website: 'https://example.org/' })
]);
assert.deepEqual(ids(reachable.maker), ['mirror']);
assert.deepEqual(ids(reachable.similar), ['independent']);
const picks = projectSuggestions(current, catalog);
assert.deepEqual(ids(picks.similar), ['solo', 'pack'], 'dedicated matches before bundles, not generic or inactive projects');
assert.deepEqual(ids(picks.maker), ['sibling', 'guide']);
assert.deepEqual(picks.similar[0], { id: 'solo', name: 'solo', section: 'knob-fx', author: 'Neighbour', image: 'a.webp', feature: 'delay' });
assert.deepEqual(projectSuggestions({ ...current, status: 'removed' }, catalog), { maker: [], similar: [], other: [] });
assert.deepEqual(projectSuggestions(current, catalog.toReversed()), picks, 'stable across input ordering');

const related = new Set(['sibling', 'solo']);
const separate = projectSuggestions(current, catalog, related);
assert.deepEqual(ids(separate.maker), ['guide'], 'already linked dependencies stay out of discovery');
assert.deepEqual(ids(separate.similar), ['pack'], 'skip linked alternatives before ranking');

const mixed = [make('a'), make('b'), make('c'), make('d'), make('e', { tags: ['chorus'] }), make('f', { tags: ['tape'] })];
assert.deepEqual(ids(projectSuggestions(current, mixed).maker), ['a', 'e', 'f', 'b'], 'vary features, then fill remaining slots');
const alternatives = mixed.map(r => ({ ...r, author: 'Two', tags: ['delay'] }));
alternatives.push(rival('z', { tags: ['delay', 'delay', 'pitch'] }));
assert.deepEqual(ids(projectSuggestions(current, alternatives).similar), ['a', 'z', 'b', 'c'], 'show other makers before repeating one');

const host = make('host', { section: 'plugins', hosts: ['one'], tags: ['synth', 'clap'] });
const plugin = { ...host, id: 'other', author: 'Two', logo: 'logo.webp' };
const plugins = projectSuggestions(host, [plugin, { ...plugin, id: 'unrelated', hosts: ['two'] }]);
assert.deepEqual(ids(plugins.similar), ['other'], 'hosted alternatives must share a host');
assert.equal(plugins.similar[0].image, 'logo.webp');
const untitled = make('desktop', { section: 'tools', tags: [' desktop ', 'UTILITY', ''] });
assert.deepEqual(projectSuggestions(untitled, [{ ...untitled, id: 'other', author: 'B' }]).similar, []);
assert.deepEqual(projectSuggestions(other, [rival('no-tags', { section: 'guides', tags: undefined })]).similar, []);
const tool = make('kits', { section: 'tools', tags: ['kits', 'converter'] });
const tools = [rival('single', { section: 'tools', tags: ['kits'] }), rival('both', { section: 'tools', tags: ['converter', 'kits'] })];
assert.deepEqual(ids(projectSuggestions(tool, tools).similar), ['both', 'single']);
assert.equal(projectSuggestions(tool, tools).similar[0].image, null);

const unique = { ...current, tags: ['effect', 'resonator'] };
const only = projectSuggestions(unique, catalog, related);
assert.deepEqual(ids(only.maker), ['guide']);
assert.deepEqual(only.similar, []);
assert.deepEqual(ids(only.other ?? []).sort(), ['empty', 'pack'], 'same section only; skip linked, hidden and maker cards');
assert.deepEqual(picks.other, [], 'never pad genuine matches with unrelated projects');
assert.deepEqual(one.other, [], 'no fallback without eligible alternatives');
const pool = mixed.map((e, i) => ({ ...e, id: `studio-${i}`, author: `Studio ${i}`, stars: i, tags: undefined }));
pool.push(...alternatives);
const fallback = projectSuggestions(unique, pool).other;
assert.equal(fallback.length, 4);
assert.equal(new Set(fallback.map(c => c.author)).size, 4, 'distinct makers before repeat projects');
assert.deepEqual(projectSuggestions(unique, pool.toReversed().map(e => ({ ...e, stars: 0, repo: undefined }))).other, fallback);
const crowded = pool.concat(mixed.map(e => ({ ...e, id: `${e.id}-extra`, author: 'Studio 0' })));
assert.deepEqual(projectSuggestions(unique, crowded).other.map(c => c.author), fallback.map(c => c.author), 'extra listings do not improve maker placement');
const selections = pool.map(e => ids(projectSuggestions({ ...unique, id: `from-${e.id}` }, pool).other).join(','));
assert.ok(new Set(selections).size > 1, 'vary choices by source page');
assert.deepEqual(ids(projectSuggestions({ ...host, tags: [] }, [plugin, { ...plugin, id: 'different', hosts: ['two'] }]).other), ['other']);
assert.deepEqual(projectSuggestions({ ...host, hosts: undefined }, [plugin]).other, []);
assert.deepEqual(ids(projectSuggestions(other, [rival('notes', { section: 'guides', tags: undefined })]).other), ['notes']);
console.log('Project suggestions passed: maker variety, feature ranking, host, visibility and compact cards.');

if (process.argv.includes('--require-build')) {
	const rows = JSON.parse(fs.readFileSync('src/lib/data.json', 'utf8'));
	for (const row of rows) {
		const related = new Set([row.requires, row.required_by, row.based_on, row.derived,
			row.compatible, row.launchers, row.hosts, row.plugins, row.compatible_fx, row.fx_panels].flat());
		const { maker, similar, other } = projectSuggestions(row, rows, related);
		assert.ok(!similar.length || !other.length, row.id);
		const html = fs.readFileSync(`build${entryPath(row)}index.html`, 'utf8');
		for (const [key, title] of [['compatible_fx', 'Compatible FX'], ['fx_panels', 'Companion panels']]) {
			const group = html.split(`data-group="${key}"`)[1]?.split('</section>')[0];
			const ids = row[key] ?? [];
			assert.equal(Boolean(group), ids.length > 0, `${row.id}: ${key}`);
			if (!ids.length) continue;
			assert.ok(group.includes(`${title} (${ids.length})`), row.id);
			for (const id of ids) assert.ok(group.includes(`href="${entryPath(rows.find(r => r.id === id))}"`), id);
		}
		assert.doesNotMatch(html, /<h2[^>]*>More (?:multi-fx|eq|nam) effects<\/h2>/, row.id);
		const headings = [...html.matchAll(/<div class="row-head\b[^>]*>\s*<h2[^>]*\bhw-band-title\b[^>]*>([^<]+)<\/h2>\s*<a[^>]*href="([^"]+)"/g)];
		assert.equal(headings.length, Number(maker.length > 0) + Number(similar.length + other.length > 0), `${row.id}: heading for each suggestion row`);
		if (headings.length) {
			const comments = html.indexOf('id="comments-heading"');
			assert.ok(comments >= 0 && comments < headings[0].index, row.id);
			if (maker.length) assert.equal(headings[0][2], makerPath(row.author), row.id);
			if (similar.length || other.length) {
				const [, title, href] = headings.at(-1);
				assert.ok(href.startsWith('/?section='), row.id);
				assert.equal(sectionFromParam(new URLSearchParams(href.slice(1)).get('section')), row.section);
				if (other.length) assert.equal(title, `Other ${row.section === 'dev' ? 'developer projects' : sectionLabel(row.section)}`);
			}
		}
		const links = [...html.matchAll(/data-suggestion="(maker|similar|other)"[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)];
		assert.deepEqual(links.map(match => match[1]), [...maker.map(() => 'maker'), ...similar.map(() => 'similar'), ...other.map(() => 'other')], row.id);
		const seen = new Set([row.id, ...related]);
		for (const [index, card] of [...maker, ...similar, ...other].entries()) {
			assert.ok(!seen.has(card.id), `${row.id}: repeated ${card.id}`);
			seen.add(card.id);
			assert.ok(links[index][2].endsWith(entryPath(card)), `${row.id} links to ${card.id}`);
			assert.ok(fs.existsSync(`build${entryPath(card)}index.html`));
			const body = links[index][3];
			assert.equal(body.includes('splash-fallback'), !card.image, `${row.id}: splash only for missing artwork on ${card.id}`);
			if (card.image) assert.match(body, /<img\b/);
			else {
				assert.match(body, /splash-cat[^>]*>[^<]+</);
				assert.match(body, /splash-title[^>]*>[^<]+</);
				assert.match(body, /splash-author[^>]*>[^<]+</);
			}
		}
	}
}
