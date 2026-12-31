# was-tech-site

Bilingual (EN/PT-BR) website of WAS Tech: AI agents, automation and custom software. Astro + Tailwind on Cloudflare Pages.

## Run it locally

Requires Node.js 22.23.4 or newer (CI uses the version in `.nvmrc`).

```sh
npm i && npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the local site |
| `npm run check` | Runs Astro and TypeScript checks |
| `npm run build` | Builds the site into `dist/` |
| `npm run preview` | Serves the built site |
| `npm test` | Runs the tests; needs a build first |
| `npx @lhci/cli@0.18.0 autorun` | Runs Lighthouse with the CI thresholds; needs a build and Chrome |

## Structure

| Path | Content |
| --- | --- |
| `src/pages/`, `src/pages/pt/` | English and Portuguese routes; each file renders a shared view |
| `src/views/` | One view per page, used by both languages |
| `src/content/` | Services, projects, certifications and the About text, in Markdown |
| `src/assets/` | Images, optimised during the build |
| `src/i18n/` | Interface texts, language settings and company details |
| `src/layouts/`, `src/components/` | Page layout, header, footer and language controls |
| `docs/` | Project brief and one spec per story |

To add a service, create a file with the same name in `src/content/services/en/` and `src/content/services/pt/`. `stack` and `order` go only in the English one.

To add a project, create a file in `src/content/projects/en/` and put its image in `src/assets/projects/`. That adds the card and the page in both languages. For the Portuguese text, add a file with the same name in `src/content/projects/pt/`; until then, the page shows the English text with a notice.

To add a certification, create a file in `src/content/certifications/` with `name`, `issuer`, `date` and `verifyUrl`. The section appears on the About page with the first one.

To add a page, create its view, add one route file per language, and add a link in `src/i18n/navigation.ts`. Its sharing image is listed in `src/pages/og/`.

## Deployment

The site is not published yet. It will run on Cloudflare Pages, with `npm run build` as the build command and `dist` as the output folder. The production address is the `site` value in `astro.config.mjs`.

## License

Code: MIT. The Figtree font is under the [SIL Open Font License](src/assets/fonts/OFL.txt). Content (texts, images, logo, brand): © WAS Tech, all rights reserved. See [LICENSE](LICENSE).
