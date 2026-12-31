import assert from 'node:assert/strict';
import { test } from 'node:test';
import { localizePath } from '../src/i18n/paths.ts';
import { shouldSuggestPortuguese } from '../src/i18n/preference.ts';

test('localizePath maps each page to its counterpart', () => {
  for (const [en, pt] of [
    ['/', '/pt/'],
    ['/services/', '/pt/services/'],
    ['/projects/prompt-runner/', '/pt/projects/prompt-runner/'],
  ] as const) {
    assert.equal(localizePath(en, 'pt'), pt);
    assert.equal(localizePath(pt, 'en'), en);
    assert.equal(localizePath(en, 'en'), en);
    assert.equal(localizePath(pt, 'pt'), pt);
  }
});

test('localizePath only treats a whole /pt segment as the language prefix', () => {
  assert.equal(localizePath('/ptarmigan/', 'en'), '/ptarmigan/');
  assert.equal(localizePath('/ptarmigan/', 'pt'), '/pt/ptarmigan/');
  assert.equal(localizePath('/pt', 'en'), '/');
});

test('banner follows the browser language when nothing is stored', () => {
  const suggest = (browserLanguage: string | undefined) =>
    shouldSuggestPortuguese({ pageLocale: 'en', stored: null, browserLanguage });
  assert.equal(suggest('pt-BR'), true);
  assert.equal(suggest('pt'), true);
  assert.equal(suggest('PT-pt'), true);
  assert.equal(suggest('en-US'), false);
  assert.equal(suggest('ptx'), false);
  assert.equal(suggest(undefined), false);
});

test('a stored choice wins over the browser language', () => {
  const page = { pageLocale: 'en' } as const;
  assert.equal(shouldSuggestPortuguese({ ...page, stored: 'en', browserLanguage: 'pt-BR' }), false);
  assert.equal(shouldSuggestPortuguese({ ...page, stored: 'pt', browserLanguage: 'en-US' }), true);
});

test('banner never shows on Portuguese pages', () => {
  for (const stored of ['en', 'pt', null] as const) {
    assert.equal(
      shouldSuggestPortuguese({ pageLocale: 'pt', stored, browserLanguage: 'pt-BR' }),
      false,
    );
  }
});
