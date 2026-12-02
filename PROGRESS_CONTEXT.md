# PROGRESS_CONTEXT.md — current state snapshot

> Living snapshot. Overwrite sections as things change; history goes in `PROGRESS_LOG.md`.
> Last updated: 2026-11-30

## Client

**A&T Cabinet Makers** — cabinetry and kitchen renovations, Brisbane / Logan QLD.
Service areas: Logan, Brisbane Southside, Redlands.
Services: kitchen renovations, bathroom cabinetry, laundry cabinetry, custom cabinetry, outdoor kitchens.

## MVP plan (one day, stepwise)

| Step | Scope                                                                                   | Status                            |
| ---- | --------------------------------------------------------------------------------------- | --------------------------------- |
| 1    | Skeleton: stack, tokens, content JSON, all pages/components, SEO baseline, static build | Done (2026-11-30)                 |
| 2    | Design Studio (3D Three.js island kitchen, material swapping, quote hand-off)           | Built 2026-12-02, needs visual QA |
| 3+   | TBD by client brief (real content, imagery, form backend, launch)                       | —                                 |

## Current status

- Step 1 skeleton complete: all pages and components, content JSON, SEO baseline, static build (17 pages).
- 2026-12-01: kitchen scroll hero added to the homepage (`components/home/KitchenHero.vue`).
- Step 2 built (see `docs/BRIEF-step-2.md`); next: visual QA of the 3D scene, then real supplier materials. (Old plan: Design Studio proof of concept (`components/studio/`, `composables/useStudio.js`,
  `pages/design-studio.vue`). The QuoteForm already reads `?design=` into its hidden `design` field.
- Still to do: a manual visual review at 360/768/1280 (screenshots weren't available in the build session).

## Key decisions

- Nuxt 3 + plain JS, static generation, plain CSS tokens, GSAP client plugin (per brief — fixed).
- Content in `content/*.json` via `useContent()` — mirrors future CMS collections.
- Module versions pinned to the Nuxt 3 lines: @nuxt/image ^1.11, @nuxtjs/sitemap ^7.6.
- Project filters: query-param links; the static HTML shows all projects and the filter applies after mount (`useHydratedQuery`).
- Staging defaults: `NUXT_PUBLIC_NOINDEX=true`, `robots.txt` = `Disallow: /`.

## Open items / waiting on client

> Real details captured from the existing site: `source-data/CONTENT.md` (phone 07 3801 2230,
> 1 Josephine St Loganholme, ABN 82 010 560 433, licence shown as "QBSA 061 786", hours Mon–Fri 7–3).
> Its section 11 lists the questions for the client.

- [ ] Original vector logo (placeholder in use).
- [ ] Real business details: phone, email, address, ABN, QBCC licence number.
- [x] Real project photography: 31 photos imported from the existing site (needs client sign-off;
      request full-res originals, before/after pairs, project suburbs and materials).
- [ ] Real testimonials (current ones are flagged placeholders).
- [ ] Material supplier list (Polytec / Laminex / Caesarstone etc.) to replace `supplierRef` placeholders.
- [ ] Quote form destination (email service / CRM).
- [ ] Production domain for `NUXT_PUBLIC_SITE_URL`.

## Where things are

- GitHub (private): https://github.com/fardinmaze/A-T-website-CBD, branch `main`

- Brief for step 1: `docs/BRIEF-step-1.md`
- Tokens: `assets/css/tokens.css` · Base: `assets/css/base.css`
- Content: `content/*.json` · Accessor: `composables/useContent.js`
- Animation: `plugins/gsap.client.js`, `composables/useReveal.js`
- Quote submission stub: `submitQuote()` in `components/forms/QuoteForm.vue`
- Placeholder generator: `scripts/generate-placeholders.mjs`
