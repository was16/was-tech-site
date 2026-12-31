import assert from 'node:assert/strict';
import { test } from 'node:test';
import { listTechnologies, matchesTechnology } from '../src/lib/filter.ts';
import { pairTranslations } from '../src/lib/translations.ts';

test('a missing translation leaves the English entry on its own', () => {
  const pairs = pairTranslations([{ id: 'a' }, { id: 'b' }], [{ id: 'b' }]);
  assert.deepEqual(pairs, [
    { entry: { id: 'a' }, translation: undefined },
    { entry: { id: 'b' }, translation: { id: 'b' } },
  ]);
});

test('a translation without an English entry is an error', () => {
  assert.throws(() => pairTranslations([{ id: 'a' }], [{ id: 'x' }]), /"x" has a Portuguese file/);
});

test('the filter matches whole technology names, and nothing selected matches all', () => {
  assert.equal(matchesTechnology(['Next.js', 'n8n'], ''), true);
  assert.equal(matchesTechnology(['Next.js', 'n8n'], 'n8n'), true);
  assert.equal(matchesTechnology(['Next.js'], 'Next'), false);
});

test('technologies are listed once, most used first', () => {
  assert.deepEqual(listTechnologies([['B', 'C'], ['C', 'A']]), ['C', 'A', 'B']);
});
