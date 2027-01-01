// docs/gel.json says what a visitor came for (flisk-sh/gel ADR 0110). The page must have what it names, or nothing is counted.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { readEntries } from '../kit/list.mjs';
import { page } from '../kit/site.mjs';

test('the page has the button that counts as finished', () => {
  const { finished } = JSON.parse(readFileSync(new URL('../docs/gel.json', import.meta.url), 'utf8'));
  const html = page(readEntries());
  assert.ok(finished.event.length > 0);
  for (const name of finished.event) assert.ok(html.includes(`data-flisk-event="${name}"`), name);
});
