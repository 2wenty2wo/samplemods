import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

test('catalog HTML allows up to 8,000 bytes per entry', () => {
  // Exercise the smoke check without a build or a browser.
  const source = readFileSync(new URL('./browser-smoke.js', import.meta.url), 'utf8');
  const check = source.match(/function budget\([\s\S]*?budget\('Catalog HTML'[^;]+;/)[0];
  for (const count of [1, 3]) {
    const run = size => runInNewContext(check, {
      assert, catalog: Array(count), statSync: () => ({ size })
    });
    run(8_000 * count);
    assert.throws(() => run(8_000 * count + 1), /Catalog HTML missing or over budget/);
    assert.throws(() => run(0), /Catalog HTML missing or over budget/);
  }
});
