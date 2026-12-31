// Checks the generated site: run `npm run build` first.
import assert from 'node:assert/strict';
import { existsSync, globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

const dist = join(import.meta.dirname, '..', 'dist');
const read = (file: string) => readFileSync(join(dist, file), 'utf8');
const pages = globSync('**/*.html', { cwd: dist });
const isErrorPage = (page: string) => page.endsWith('404.html');
const isPortuguese = (page: string) => /^pt[\\/]/.test(page);

test('the expected pages exist', () => {
  for (const page of [
    'index.html',
    'pt/index.html',
    'services/index.html',
    'pt/services/index.html',
    'projects/index.html',
    'pt/projects/index.html',
    'projects/prompt-runner/index.html',
    'pt/projects/prompt-runner/index.html',
    'about/index.html',
    'pt/about/index.html',
    'contact/index.html',
    'pt/contact/index.html',
    '404.html',
    'pt/404.html',
  ]) {
    assert.ok(existsSync(join(dist, page)), page);
  }
});

test('every page has the right language, one h1, a title and a description', () => {
  for (const page of pages) {
    const html = read(page);
    assert.match(html, isPortuguese(page) ? /<html lang="pt-BR"/ : /<html lang="en"/, page);
    assert.equal(html.match(/<h1[\s>]/g)?.length, 1, page);
    assert.match(html, /<title>[^<]+<\/title>/, page);
    assert.match(html, /<meta name="description" content="[^"]+"/, page);
  }
});

test('titles are unique within each language', () => {
  for (const portuguese of [true, false]) {
    const group = pages.filter((page) => isPortuguese(page) === portuguese);
    const titles = group.map((page) => read(page).match(/<title>(.*?)<\/title>/)?.[1]);
    assert.equal(new Set(titles).size, group.length);
  }
});

test('indexable pages link both versions with absolute URLs', () => {
  for (const page of pages.filter((page) => !isErrorPage(page))) {
    const html = read(page);
    const path = page.replaceAll('\\', '/').replace(/^pt\//, '').replace(/index\.html$/, '');
    const en = `https://[^/"]+/${path}`;
    const pt = `https://[^/"]+/pt/${path}`;
    assert.match(html, new RegExp(`rel="canonical" href="${isPortuguese(page) ? pt : en}"`), page);
    assert.match(html, new RegExp(`hreflang="en" href="${en}"`), page);
    assert.match(html, new RegExp(`hreflang="pt-BR" href="${pt}"`), page);
    assert.match(html, new RegExp(`hreflang="x-default" href="${en}"`), page);
  }
});

test('error pages are noindex and have no alternates', () => {
  for (const page of pages.filter(isErrorPage)) {
    const html = read(page);
    assert.match(html, /<meta name="robots" content="noindex"/, page);
    assert.doesNotMatch(html, /rel="(alternate|canonical)"/, page);
  }
});

test('internal links and assets point to generated files', () => {
  for (const page of pages) {
    for (const [, url] of read(page).matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
      const file = url!.endsWith('/') ? `${url}index.html` : url!;
      assert.ok(existsSync(join(dist, file)), `${page} links to ${url}`);
    }
  }
});

test('the banner is on English pages only and hidden by default', () => {
  for (const page of pages) {
    const banner = read(page).match(/<section id="language-banner"[^>]*>/)?.[0];
    if (isPortuguese(page)) assert.equal(banner, undefined, page);
    else assert.match(banner ?? '', / hidden/, page);
  }
});

test('no page shows a TODO', () => {
  for (const page of pages) assert.doesNotMatch(read(page), /TODO/, page);
});

test('home shows three services that link to their section', () => {
  for (const [home, services] of [
    ['index.html', 'services/index.html'],
    ['pt/index.html', 'pt/services/index.html'],
  ] as const) {
    const path = `/${services.replace('index.html', '')}`;
    const slugs = [...read(home).matchAll(new RegExp(`href="${path}#([^"]+)"`, 'g'))].map(([, slug]) => slug);
    assert.equal(slugs.length, 3, home);
    for (const slug of slugs) assert.match(read(services), new RegExp(`id="${slug}"`), slug);
  }
});

test('both services pages list the same sections', () => {
  const sections = (page: string) => [...read(page).matchAll(/<section id="([^"]+)"/g)].map(([, id]) => id)
    .filter((id) => id !== 'language-banner');
  assert.equal(sections('services/index.html').length, 4);
  assert.deepEqual(sections('services/index.html'), sections('pt/services/index.html'));
});

test('every project has a card and a page in both languages', () => {
  const slugs = globSync('*.md', { cwd: join(dist, '../src/content/projects/en') }).map((file) => file.slice(0, -3));
  assert.ok(slugs.length > 0);
  for (const prefix of ['', 'pt/']) {
    for (const slug of slugs) {
      const path = `${prefix}projects/${slug}/`;
      assert.ok(existsSync(join(dist, path, 'index.html')), path);
      assert.match(read(`${prefix}projects/index.html`), new RegExp(`href="/${path}"`), path);
    }
  }
});

test('the filter is hidden without JavaScript, and no project starts hidden', () => {
  for (const page of ['projects/index.html', 'pt/projects/index.html']) {
    assert.match(read(page), /<div id="project-filter" class="[^"]*noscript:hidden/, page);
    assert.doesNotMatch(read(page), /<li[^>]* hidden/, page);
  }
});

test('every indexable page has its own sharing image of the right size', () => {
  const images = pages.filter((page) => !isErrorPage(page)).map((page) => {
    const html = read(page);
    const image = html.match(/property="og:image" content="https:\/\/[^/"]+(\/[^"]+)"/)?.[1];
    assert.ok(image, page);
    const png = readFileSync(join(dist, image));
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630], image);
    for (const tag of ['og:title', 'og:description', 'og:url', 'og:locale']) {
      assert.match(html, new RegExp(`property="${tag}" content="[^"]+"`), `${page} ${tag}`);
    }
    return image;
  });
  assert.equal(new Set(images).size, images.length);
});

test('the sitemap lists every indexable page with its alternates, and robots.txt points to it', () => {
  const sitemap = read('sitemap-0.xml');
  const indexable = pages.filter((page) => !isErrorPage(page));
  assert.equal(sitemap.match(/<loc>/g)?.length, indexable.length);
  for (const page of indexable) {
    const path = page.replaceAll('\\', '/').replace(/index\.html$/, '');
    assert.match(sitemap, new RegExp(`<loc>https://[^/<]+/${path}</loc>`), page);
  }
  assert.equal(sitemap.match(/hreflang="pt-BR"/g)?.length, indexable.length);
  assert.match(read('robots.txt'), /^Sitemap: https:\/\/.+\/sitemap-index\.xml$/m);
});

test('the certifications section only appears when there is one', () => {
  const count = globSync('*.md', { cwd: join(dist, '../src/content/certifications') }).length;
  assert.equal(/Certifications<\/h2>/.test(read('about/index.html')), count > 0);
  assert.equal(/Certificações<\/h2>/.test(read('pt/about/index.html')), count > 0);
});
