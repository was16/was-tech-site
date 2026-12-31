# W1 — Scaffold and layout

**Status:** approved
**Source:** `docs/PROJECT_BRIEF.md`, sections 3, 4, 6 and 7 (W1)

## 1. Context

The repository holds only the license, README, brief and agent instructions. W1 creates the Astro project and the parts every later page depends on: bilingual routing, the base layout, light and dark themes, the 404 pages and a CI build.

After W1, `/` and `/pt/` are minimal but publishable: the site name and a one-line description taken from the brief. The real home sections arrive in W2.

### In scope

- Astro (static) + TypeScript + Tailwind project
- EN at `/`, PT-BR at `/pt/`
- Base layout: head metadata, header with language switch, footer, skip link
- Remembered language choice and Portuguese suggestion banner
- Light and dark theme following the system setting
- 404 page in each language
- GitHub Actions: typecheck, build, tests

### Out of scope

| Item | Story |
| --- | --- |
| Content collections and home sections | W2 (services), W3 (projects), W4 (certifications) |
| Sitemap, robots.txt, Open Graph images, analytics | W4 |
| Cloudflare Pages deploy, link check, Lighthouse CI | W4 |
| Theme toggle | Not planned; the brief asks for the system setting only |

## 2. Design

### 2.1 Dependencies

| Package | Version | Reason |
| --- | --- | --- |
| `astro` | 7.x | Framework |
| `tailwindcss`, `@tailwindcss/vite` | 4.x | Styling; the Vite plugin is how Tailwind 4 connects to Astro |
| `@astrojs/check` (dev) | 0.9.x | Powers `npm run check` |
| `typescript` (dev) | **6.x** | `@astrojs/check` 0.9 accepts TypeScript 5 or 6, not the current 7 |

Tests use Node's built-in runner, so they add no package. Node 24 is pinned in `.nvmrc` and used in CI; Astro 7 requires at least 22.23.4.

### 2.2 Files

```text
.github/workflows/ci.yml
.gitignore
.nvmrc
astro.config.mjs
package.json, package-lock.json
tsconfig.json
docs/
  PROJECT_BRIEF.md            moved from the repository root
public/
  favicon.svg
src/
  components/
    Header.astro
    Footer.astro
    LanguageSwitch.astro
    LanguageBanner.astro
  i18n/
    config.ts                 locales, default locale, html lang codes
    ui.ts                     UI strings per language
    company.ts                legal name, CNPJ, email, links
    navigation.ts             header links
    paths.ts                  URL helpers (pure functions)
    preference.ts             language preference and banner rule (pure functions)
  layouts/
    BaseLayout.astro
  views/
    HomeView.astro
    NotFoundView.astro
  pages/
    index.astro
    404.astro
    pt/index.astro
    pt/404.astro
  styles/
    global.css
tests/
  i18n.test.ts                helpers and banner rule
  build.test.ts               assertions on the generated HTML
```

Files in `pages/` are thin: each one renders a shared view and passes its `locale`. Markup exists once, while routes remain visible in the file tree.

### 2.3 Routing and i18n

- Astro config: `locales: ['en', 'pt']`, `defaultLocale: 'en'`, `prefixDefaultLocale: false`, `trailingSlash: 'always'`, `output: 'static'`.
- URL prefixes are `en` and `pt`. The HTML and `hreflang` codes are `en` and `pt-BR`, mapped in `config.ts`.
- Slugs are the same in both languages (`/services/` and `/pt/services/`), so the counterpart of any page is found by adding or removing `/pt`.
- `ui.ts` defines the English strings first. The Portuguese object must have the same keys, so a missing translation fails `npm run check`.
- `site` in the Astro config supplies the absolute origin for canonical and `hreflang` URLs.

### 2.4 Base layout

`BaseLayout` takes `locale`, `title`, `description` and an optional `noindex`. It renders:

- `<html lang>`, title, description and canonical URL
- `hreflang` links for `en`, `pt-BR` and `x-default` (pointing to EN)
- skip link, header, `<main id="main">`, footer and, on EN pages only, the banner

Pages with `noindex` (the 404s) omit canonical and `hreflang`.

The header navigation is a list to which each story adds its own page. W1 contains no links to pages that do not exist yet.

The footer shows legal name, CNPJ, city, year and links from `company.ts`. Values not yet provided are marked `TODO` in that file and left out of the rendered page.

### 2.5 Language switch, preference and banner

The switch is a normal link to the counterpart page, so it works without JavaScript. On a 404 page it links to the other language's home.

One `localStorage` key, `was-lang`, holds the explicit choice:

| Action | Stored value |
| --- | --- |
| Use the switch | Language chosen |
| Accept the banner | `pt` |
| Dismiss the banner | `en` |

The banner appears only on EN pages, when either condition is true:

1. The stored value is `pt`.
2. Nothing is stored and the browser's first language starts with `pt`.

The site never redirects. A visitor who chose Portuguese and later opens an English link gets the banner as a way back.

Other behaviour:

- The text is in Portuguese and marked `lang="pt-BR"`.
- The banner is hidden in the HTML and revealed by script. It sticks to the bottom of the screen and sits after the footer, so it neither shifts the layout nor covers the footer at the end of the page. It does not take focus.
- If `localStorage` is unavailable, the site still works, but the choice is not remembered.

### 2.6 Theme

Colours are CSS variables in `global.css`, exposed to Tailwind as theme tokens. A `prefers-color-scheme: dark` block changes their values, and `color-scheme: light dark` covers native controls. Text uses the system font stack, so no font files are loaded.

### 2.7 404 pages

Cloudflare Pages serves the closest `404.html` up the directory tree, so the build must produce both `dist/404.html` and `dist/pt/404.html`. Astro special-cases the root file; it writes the nested page to `dist/pt/404/index.html`, so a small build step in `astro.config.mjs` moves it to the required path.

## 3. Tasks

1. Move the brief to `docs/`. The Portuguese translation stays local, listed in `.gitignore`.
2. Scaffold: `package.json`, Astro config, TypeScript config, Tailwind, `.gitignore`, `.nvmrc`.
3. Add `src/i18n/` with unit tests.
4. Add the build step that generates `dist/pt/404.html`.
5. Build `BaseLayout`, header, footer and theme tokens.
6. Add the language switch, stored preference and banner.
7. Add the home and 404 views and their EN and PT pages.
8. Add the generated HTML tests.
9. Add the CI workflow for pull requests and pushes to `main`: `npm ci`, `npm run check`, `npm run build`, `npm test`.
10. Update the README with requirements, commands and structure.

## 4. Acceptance criteria

From the brief:

- [ ] **AC1** `/` renders in English and `/pt/` in Brazilian Portuguese.
- [ ] **AC2** The switch opens the same page in the other language, and the choice is remembered across visits.
- [ ] **AC3** A browser set to Portuguese sees the banner on its first visit to an EN page. After dismissal it does not return.
- [ ] **AC4** Each indexable page has absolute `hreflang` links to both versions, plus `x-default`.
- [ ] **AC5** CI passes on the pull request.

Added by this spec:

- [ ] **AC6** Nothing redirects automatically, whatever the browser language or stored choice.
- [ ] **AC7** Each language has its own 404 page, marked `noindex`, at the path Cloudflare Pages expects.
- [ ] **AC8** Light and dark themes follow the system setting, with WCAG AA contrast in both.
- [ ] **AC9** Every control works by keyboard with visible focus, and the skip link reaches the main content.
- [ ] **AC10** Components contain no hard-coded copy, and the site sets no cookies.
- [ ] **AC11** A local mobile Lighthouse run on `/` and `/pt/` scores at least 95 in all four categories.

## 5. Test plan

### Automated (`npm run check`, `npm run build`, `npm test`)

| Test | Covers |
| --- | --- |
| Counterpart paths: `/` ↔ `/pt/`, `/services/` ↔ `/pt/services/`; `/ptarmigan/` is not treated as Portuguese | AC2 |
| Banner rule: each combination of page language, stored value and browser language | AC3 |
| Generated pages: `lang`, title, description, canonical and `hreflang` | AC1, AC4 |
| `dist/404.html` and `dist/pt/404.html` exist, use the right language and have `noindex` | AC7 |
| Every internal link in the generated pages points to a generated file | AC2 |
| Type check, including matching EN and PT keys | AC5, AC10 |

### Manual (`npm run build && npm run preview`)

| Step | Expected | Covers |
| --- | --- | --- |
| Clear storage, set the browser to `pt-BR`, open `/` | Banner in Portuguese; URL stays `/` | AC3, AC6 |
| Dismiss the banner and reload | Banner stays hidden | AC3 |
| Clear storage, accept the banner, then open `/` again | Goes to `/pt/`; back on `/`, no redirect and the banner is offered | AC2, AC6 |
| Clear storage, set the browser to `en-US`, open `/` | No banner | AC3 |
| Disable JavaScript and use the switch | Opens the counterpart page | AC2 |
| Change the system theme | Colours follow; contrast passes in both | AC8 |
| Navigate using only the keyboard | Logical order, visible focus, working skip link | AC9 |
| View at 320 px width and 200% zoom | No horizontal scrolling or hidden content | AC9 |
| Inspect storage after using the site | Only `was-lang`; no cookies | AC10 |
| Run Lighthouse (mobile) on `/` and `/pt/` | At least 95 in each category | AC11 |

The 404 that Cloudflare serves for an unknown `/pt/...` URL can only be checked end to end once the site is deployed in W4. W1 checks the generated files.

## 6. Decisions

Approved with the spec. Changing one affects only the section shown.

| Decision | Choice | Section |
| --- | --- | --- |
| Production origin | `https://was-tech-site.pages.dev` until a domain is bought | 2.3 |
| Banner when Portuguese was chosen earlier | Offer it again on EN pages | 2.5 |
| Visual identity | Text wordmark, neutral palette with one accent colour, system fonts | 2.6 |
| Footer details not yet provided | Left out of the page | 2.4 |
