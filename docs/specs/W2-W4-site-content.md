# W2–W4 — Site content, projects and launch

**Status:** approved
**Source:** `docs/PROJECT_BRIEF.md`, sections 4 to 7 (W2, W3, W4)
**Depends on:** W1

## 1. Context

W1 delivered the bilingual base. This spec covers everything left before launch. The three stories share one approval but ship as three pull requests, in order.

Out of scope: contact form and blog (W5), theme toggle, custom domain.

## 2. Visual direction

The owner supplied Supabase, Nuxt and Resend design studies as references. The site borrows their approach, not their brand, layouts or assets:

- Near-white and near-black surfaces, thin borders, little shadow
- One green accent, used only for primary actions, links and small highlights
- Large, tight headings in Figtree; stack labels in JetBrains Mono; both open source and served from our own site
- Real product images as the main visual element
- Light and dark versions of every screen

The existing colour tokens change in `global.css`, so W1 pages pick up the new look automatically.

## 3. Content model

Folders follow the brief. Three rules were approved with W1:

- Shared fields (`stack`, `repo`, `demo`, `cover`, `featured`, `order`, `status`) live only in the English file. The Portuguese file holds the translated text.
- `repo` and `cover` are required only when a project is `live`.
- `coverAlt` is required whenever there is a cover.

A project without a Portuguese file shows the English text with a notice. A Portuguese file without an English one fails the build.

## 4. Stories

### W2 — Home and Services

- **Home:** positioning line, three service cards, featured projects (added in W3) and a contact call to action.
- **Services:** one page with four sections: AI agents and copilots, workflow automation, custom software, data and BI. Each has the problem, deliverables and stack.
- The home page shows the first three services by `order` and links to all four.

### W3 — Projects

| Project | Status | Content source |
| --- | --- | --- |
| Prompt Runner | `live` | README; cover from its demo recording |
| Sales Goals BI | `in-progress` | README; available features only; cover from a local run with demo data |
| AI Support Copilot | `in-progress` | README; ticket intake and inbox only; cover from a local run with demo data |

- **Grid:** title, summary, stack, status and links, with a filter by technology. Without JavaScript, all projects show and the filter is hidden.
- **Detail page:** problem, solution, architecture, key decisions, next steps and links.
- `live` means finished and public. No project has a hosted demo yet, so no demo link appears.
- Known limits stated in a README are not hidden or contradicted on the site.

### W4 — About, Contact, SEO and launch

- **About:** the owner's path from IT support to AI solutions architecture, and how the work is done. Language levels are left out at the owner's request. Employers are described only by type.
- **Certifications:** the section is not rendered while the collection is empty.
- **Contact:** email, phone, Upwork, LinkedIn and GitHub.
- **SEO:** sitemap with language alternates, robots.txt, and a generated Open Graph image per page.
- **CI:** Lighthouse thresholds of 95 on mobile, run on every page type. The existing internal link test covers the new pages. External links are checked by hand, because LinkedIn and Upwork block automated requests.
- **Launch (postponed):** Cloudflare Pages with a preview per pull request, and cookieless Web Analytics. On 2026-12-31 the owner chose to add more projects before publishing. The rest of W4 does not depend on it.

## 5. Dependencies

| Package | Use |
| --- | --- |
| `@astrojs/sitemap` | Sitemap with language alternates |
| `@lhci/cli` | Lighthouse in CI only; run from the workflow, not added to `package.json` |

Fonts use Astro's built-in font support, and Open Graph images use the image library Astro already installs.

## 6. Acceptance criteria

**W2**
- [ ] Home and Services exist in both languages, and all copy comes from content or `src/i18n/`.
- [ ] Text contrast passes WCAG AA in both themes with the new palette.

**W3**
- [ ] Adding one English Markdown file adds a card and a page in both languages, with the notice on the Portuguese page.
- [ ] The filter works by keyboard and announces the number of results.
- [ ] Every statement about a project can be traced to its repository.

**W4**
- [ ] No published page contains `TODO`, an employer's name or an empty certifications section.
- [ ] Every page has its own title, description and Open Graph image.
- [ ] Lighthouse is at least 95 in all four categories in CI.
- [ ] The production site is live, and unknown `/pt/` addresses show the Portuguese 404.

## 7. Test plan

- **Automated:** schema rules, translation fallback, filter logic, the W1 build tests on all new pages, no `TODO` in the output, and sitemap entries for both languages.
- **In a browser:** filter, keyboard order, both themes, 320 px width and 200% zoom.
- **After deploy:** 404 pages, preview URL, analytics and link previews.
- **Owner review:** all copy in both languages before each merge.

## 8. Needed from the owner

| Item | Needed for |
| --- | --- |
| Cloudflare account, to be created and connected to the repository | W4 |
