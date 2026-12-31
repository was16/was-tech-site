# WAS Tech Website

Bilingual (EN / PT-BR) static website for WAS Tech, a software studio focused on AI agents, automation and custom software (Astro + Tailwind, hosted on Cloudflare Pages). Code under MIT; texts and images © WAS Tech.

**Read `docs/PROJECT_BRIEF.md` before any planning or code.** It holds the pages, content model, quality bar, stories and definition of done.

## Commands

- `npm run dev` — local site
- `npm run build` · `npm run preview`
- `npm run check` — Astro/TypeScript checks

## Rules

- Honest content only: never invent testimonials, logos, metrics or certifications; missing content is a visible `TODO` in the content files.
- Never name past employers or share confidential details; describe past work generically.
- All copy lives in content collections or `src/i18n/`, never hard-coded in components; every page exists in EN and PT-BR.
- Static output, no tracking cookies, no secrets in the repo (form keys, if any, only in Cloudflare env vars).
- Public repo: `main` holds only publishable content; drafts stay in feature branches; never add unpublished, client or confidential projects.
- Dual language: language switch on every page, choice remembered, PT suggestion banner for PT browsers, no auto-redirect.
- Keep Lighthouse ≥ 95 and WCAG AA contrast; images through Astro's image pipeline.
- No new dependency without asking.
- Code, comments, commits and docs in English.
- Workflow per story: spec in `docs/specs/` → wait for approval → implement → CI green.
- No commit, push or PR without an explicit request.
