import assert from 'node:assert/strict';
import { searchCatalog, shorterSearches } from '../src/lib/catalog-search.js';
import { SECTIONS, sectionLabel } from '../src/lib/categories.js';

const fx = { section: 'knob-fx', name: 'Glass Room', tags: ['reverb'], author: 'René' };
const guide = { section: 'guides', name: 'Glass guide' };
const entries = [guide, fx];
assert.deepEqual(searchCatalog(entries, 'KNOB FX reverb'), [fx]);
assert.deepEqual(searchCatalog(entries, '  reverb   knob-fx  '), [fx]);
assert.deepEqual(searchCatalog(entries, 'glass reverb'), [fx]);
assert.deepEqual(searchCatalog(entries, 'glass echo'), []);
assert.deepEqual(searchCatalog(entries, '  '), entries);
for (const section of SECTIONS) {
	const item = { section };
	assert.deepEqual(searchCatalog([item], sectionLabel(section)), [item]);
	assert.deepEqual(searchCatalog([item], section), [item]);
}

const synth = { section: 'plugins', host_names: ['Wave Lab'], downloads: [{ label: 'Deep Bass', url: 'https://example.org/not-a-tag' }] };
const tool = { section: 'tools', runs_on: ['browser'], install: 'sd-card', description: 'Build kits' };
assert.deepEqual(searchCatalog([synth, tool], 'bass plugins wave'), [synth]);
assert.deepEqual(searchCatalog([synth, tool], 'browser kit sd card'), [tool]);
assert.deepEqual(searchCatalog([synth, tool], 'not-a-tag'), []);
assert.deepEqual(searchCatalog([synth, tool], 'undefined'), []);

const tape = { section: 'mods', name: 'Bande', tags: ['lo-fi'], firmware: '1.4.0+', firmware_label: 'FW 1.4' };
const unrelated = { section: 'mods', name: 'Loop filter' };
assert.deepEqual(searchCatalog(entries, 'rene glass'), [fx]);
assert.deepEqual(searchCatalog([unrelated, tape], 'lo fi'), [tape]);
assert.deepEqual(searchCatalog([unrelated, tape], 'lo-fi'), [tape]);
assert.deepEqual(searchCatalog([tool], 'sd-card'), [tool]);
assert.deepEqual(searchCatalog([tape], '1.4.0+ bande'), [tape]);
assert.deepEqual(searchCatalog([tape], 'fw 1.4'), [tape]);
assert.deepEqual(searchCatalog([tape], '1.4.0.8'), []);
assert.deepEqual(searchCatalog([tape], '1.3'), []);
assert.deepEqual(searchCatalog([synth], '1.4'), []);
assert.deepEqual(searchCatalog([{ name: '图文教程' }], '教程'), [{ name: '图文教程' }]);
assert.deepEqual(searchCatalog(entries, '[]'), []);

assert.deepEqual(shorterSearches(entries, 'reverb guide'), [
	{ query: 'reverb', count: 1 }, { query: 'guide', count: 1 }
]);
assert.deepEqual(shorterSearches([fx], 'knob fx missing'), [{ query: 'knob fx', count: 1 }]);
assert.deepEqual(shorterSearches(entries, 'glass 1.4.0.8'), []);
assert.deepEqual(shorterSearches(entries, 'unknown'), []);
assert.deepEqual(shorterSearches(entries, 'glass ' + 'x'.repeat(100)), []);
assert.deepEqual(shorterSearches(entries, 'glass glass glass glass glass unknown'), []);
assert.deepEqual(shorterSearches([guide], 'reverb missing'), []);

assert.deepEqual(searchCatalog(entries, 'knob fx re'), [fx]);
assert.deepEqual(searchCatalog([fx], 'glass reverb'), [fx]);
assert.deepEqual(searchCatalog([guide], 'GUIDES'), [guide]);

assert.deepEqual(searchCatalog([unrelated, tape], 'mods lo fi'), [tape]);
assert.deepEqual(searchCatalog([unrelated, tape], 'lo-fi mods'), [tape]);

assert.deepEqual(searchCatalog([unrelated, tape], 'lofi'), [tape]);

console.log('Catalog search checks passed: sections, multi-field terms, spelling, builds and recovery.');
