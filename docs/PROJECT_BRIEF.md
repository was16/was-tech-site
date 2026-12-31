# WAS Tech Website — Project Brief

> Kickoff document for the coding agent. Read this before planning or writing code.

## 1. Product

The public website of **WAS Tech**, a one-person software studio from Curitiba, Brazil, focused on **AI agents, workflow automation and custom software**. It is the hub that a client from Upwork, LinkedIn or a proposal opens to answer three questions in under a minute: *What do you do? Can you prove it? How do I talk to you?*

- **Languages (dual language):** English (default, at `/`) and Brazilian Portuguese (at `/pt/`). Every page exists in both. A language switch in the header on every page keeps the visitor on the same page; the choice is remembered (localStorage). On the first visit from a browser set to Portuguese, a small dismissible banner suggests the PT version — no automatic redirect, so search engines index both languages correctly.
- **Audience:** international clients and recruiters first, Brazilian clients second.
- **Tone:** direct, practical, concrete. Show work, not adjectives.

## 2. Hard constraints

- **Honest content only.** No invented testimonials, client logos, metrics or certifications. Anything not yet provided by the owner is a visible `TODO` placeholder in the content files, never made-up text.
- **No employer names or confidential details.** Past work is described generically (e.g. "a LegalTech company") with no internal numbers.
- Static site: no database, no server required to view it. No tracking cookies.
- No secrets in the repo. License: **MIT** for the code; texts and images © WAS Tech.
- Code and docs in English; site content in EN and PT-BR.

## 3. Stack

| Layer | Choice |
| --- | --- |
| Framework | **Astro** (static output) + TypeScript |
| Styling | Tailwind CSS |
| Content | Astro content collections (Markdown/MDX + Zod schemas) |
| i18n | Astro built-in i18n routing (`/` = EN, `/pt/` = PT-BR) |
| Hosting | **Cloudflare Pages** (production on `main`, preview URL per branch/PR) |
| Analytics | Cloudflare Web Analytics (cookieless) |
| CI | GitHub Actions: typecheck, build, link check, Lighthouse CI |

Do not add other dependencies without asking. GitHub Pages is the fallback host if needed (on GitHub's free plan it requires the repository to be public; Cloudflare Pages works with public or private repositories).

## 3.1 Repository and publishing

- The repository is **public**: the site itself is part of the portfolio (Astro, i18n, Lighthouse CI, preview deploys).
- Code is MIT; texts, images and the WAS Tech brand are © WAS Tech. State both in `LICENSE` and the README.
- **`main` only holds publishable content.** Drafts, unfinished texts and work-in-progress translations live in feature branches and reach `main` through a PR once ready.
- Never commit projects that are not meant to be public yet, client work or anything covered by a confidentiality agreement — not even as "coming soon".
- No secrets in the repo. If the optional contact form is added later, its keys live only in Cloudflare Pages environment variables.

## 4. Pages

| Page | Content |
| --- | --- |
| **Home** | One-line positioning, 3 service cards, 3 featured projects, call to action (contact / Upwork) |
| **Services** | AI agents & copilots · Workflow automation (n8n, APIs) · Custom web, mobile & desktop software · Data & BI dashboards. Each: what problem it solves, typical deliverables, stack |
| **Projects** | Grid of portfolio repos with filters by tech; each card: title, one-line summary, stack badges, links to GitHub and live demo |
| **Project detail** | Problem, solution, architecture (image or diagram), key decisions, what I'd do next; links |
| **About** | Short story (self-taught, from IT support to AI systems in production), how I work (Story → Spec → Implement, tests, CI), languages, certifications as they are earned |
| **Contact** | Email link, Upwork profile, LinkedIn, GitHub; optional form later |
| **404** | Friendly page in both languages |

Footer: legal name and CNPJ (filled by the owner), city, year, links.

## 5. Content model

- `src/content/projects/{en,pt}/<slug>.md` — frontmatter: `title`, `summary`, `stack[]`, `repo`, `demo?`, `cover`, `featured`, `order`, `status` (`live` / `in-progress`).
- `src/content/services/{en,pt}/<slug>.md` — `title`, `summary`, `deliverables[]`, `stack[]`, `order`.
- `src/content/certifications/<slug>.md` — `name`, `issuer`, `date`, `verifyUrl`.
- `src/i18n/ui.ts` — UI strings per language.

Initial projects (status `in-progress` until published): Sales Goals BI, Prompt Runner, AI Support Copilot. Their texts come from each repo's README; leave `TODO` where a README is not ready.

## 6. Quality bar

- Lighthouse ≥ 95 in Performance, Accessibility, Best Practices and SEO (mobile).
- Accessible: semantic HTML, keyboard navigation, visible focus, alt text, contrast AA.
- SEO: unique title/description per page and language, `hreflang` alternates, sitemap, robots.txt, Open Graph image per page.
- Light and dark theme following the system setting.
- Images optimized with Astro's image pipeline.

## 7. Stories

**W1 — Scaffold and layout**
- Astro + Tailwind + i18n routing, base layout (header with language switch, footer), theme, 404.
- Acceptance: `/` and `/pt/` render; switching language keeps the same page and is remembered; a PT browser sees the suggestion banner once; `hreflang` tags link both versions; CI builds.

**W2 — Home and Services**
- Content collections for services; home sections.
- Acceptance: all texts come from content/i18n files; no hard-coded copy in components.

**W3 — Projects**
- Projects collection, grid with tech filter, detail pages.
- Acceptance: adding a Markdown file adds a card and a page in both languages; missing translation falls back to EN with a notice.

**W4 — About, Contact, SEO and deploy**
- About and Contact pages, SEO tags, sitemap, analytics, Cloudflare Pages deploy with preview per PR.
- Acceptance: Lighthouse CI passes the thresholds; link check passes; production URL live.

**W5 — Later**
- Contact form (Cloudflare Pages Function + Turnstile + email), short blog/notes section.

## 8. Workflow (Story → Spec → Implement)

For each story:
1. Write `docs/specs/<story-id>-<slug>.md` with: context, tasks, acceptance criteria, test plan. **Wait for approval before coding.**
2. Implement in small commits.
3. CI must pass.
4. Update the README if setup or usage changed.

## 9. Definition of done

- Live on Cloudflare Pages (custom domain when the owner buys one), EN and PT-BR.
- CI green: typecheck, build, link check, Lighthouse thresholds.
- README with: screenshot, stack, how to run (`npm i && npm run dev`), how to add a project or service, deploy notes, license.
- No `TODO` left in published pages, except where the owner chose to keep a project as "coming soon".

## 10. First step for the agent

Read this brief, propose the folder structure, the content schemas and the `docs/specs/W1-scaffold-and-layout.md` spec, then stop and wait for review.
