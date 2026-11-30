# A&T Cabinet Makers — website

Static marketing site for A&T Cabinet Makers (cabinetry and kitchen renovations, Logan / Brisbane
Southside / Redlands). Built with Nuxt 3 (plain JavaScript), plain CSS tokens and GSAP, and
pre-rendered to static HTML.

> Working on this repo? Read `CLAUDE.md` (rules), `DESIGN.md` (visual system) and
> `PROGRESS_CONTEXT.md` (current state) first.

## Requirements

- Node.js 20 or later (tested on Node 24)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build the static site

```bash
npm run generate     # same as: npx nuxi generate
npm run preview      # serve the result locally
```

The finished site is written to `.output/public/`. Upload that folder to any static host
(Netlify, Vercel, Cloudflare Pages, S3 and so on). Every page, including all services and projects,
is pre-rendered to HTML, so view-source shows the full text.

## Environment variables

Copy `.env.example` to `.env` to override.

| Variable               | Default                                  | Purpose                                                       |
| ---------------------- | ---------------------------------------- | ------------------------------------------------------------- |
| `NUXT_PUBLIC_SITE_URL` | `https://staging.atcabinetmakers.com.au` | Canonical links, Open Graph URLs, sitemap                     |
| `NUXT_PUBLIC_NOINDEX`  | `true`                                   | Adds `noindex, nofollow` to every page. Set `false` to launch |

**Before launch:** set `NUXT_PUBLIC_NOINDEX=false`, set the real `NUXT_PUBLIC_SITE_URL`, and
replace `public/robots.txt` (it currently blocks all crawlers) with one that allows crawling and
points to `/sitemap.xml`.

## Editing content

All copy lives in `content/*.json`. Edit the file, save, and the dev server reloads. Rebuild
(`npm run generate`) to publish. Pages read content only through `composables/useContent.js`,
which is the single file to change when content moves to a CMS.

| File                | What it holds                                                                                                                                                                                                                                                                                      |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `site.json`         | Business name, phone (`phone` for display, `phoneHref` for `tel:` links), email, address, hours, service areas, navigation, About page text and team                                                                                                                                               |
| `services.json`     | One entry per service: `slug` (the URL), `title`, `summary`, `body` (array of paragraphs), `image`, `seoTitle`, `seoDescription`                                                                                                                                                                   |
| `projects.json`     | One entry per project: `slug`, `title`, `type` (kitchen, bathroom, laundry, custom), `style` (modern, classic, coastal, industrial), `suburb`, `summary`, `images`, `beforeImage`, `afterImage`, `materials` (material IDs), `relatedService` (a service slug), `featured` (shown on the homepage) |
| `materials.json`    | Material library: `id`, `name`, `category`, `hex`, `supplierRef`, `compatibleSurfaces`                                                                                                                                                                                                             |
| `templates.json`    | Design Studio templates (currently `island`) with their surfaces and default material per surface                                                                                                                                                                                                  |
| `testimonials.json` | Testimonials. The current three are marked `"placeholder": true` and display a "Placeholder" tag                                                                                                                                                                                                   |

**Adding a service or project:** add an object with a new unique `slug`. Its page, sitemap entry
and pre-rendered HTML are created automatically on the next build (`nuxt.config.js` reads the slugs
from the JSON).

**Images:** client photos live in `public/images/photos/` (imported and optimised with
`node scripts/import-photos.mjs <folder>`). In `projects.json` each image is
`{ src, alt, width, height }`; services use `image` + `imageAlt`. Photos are converted to WebP at
build time through the `photo` preset in `nuxt.config.js`. The remaining placeholders (team
portraits, Design Studio template) live in `public/images/placeholder/`.
Keep the aspect ratios: hero 16:9, service cards 4:3, project photos and before/after 3:2,
team portraits 4:5.

**Logo:** `public/images/logo-placeholder.svg` is a stand-in. Swap in the client's original vector
artwork without redesigning or recolouring it (see the TODOs in `components/layout/SiteHeader.vue`
and `SiteFooter.vue`).

## Project structure

```
assets/css/        tokens.css (design tokens) and base.css (reset, type, layout helpers)
components/
  layout/          SiteHeader, SiteFooter, MobileNav
  ui/              BaseButton, SectionHeading, Card, FilterBar, BeforeAfter, Breadcrumb
  home/            HeroReveal, ServicesGrid, FeaturedProjects, Testimonials, StudioTeaser
  forms/           QuoteForm
  studio/          (stub) Design Studio visualiser — next step
composables/       useContent, useReveal, useBreadcrumbs, useHydratedQuery, useStudio (stub)
content/           JSON content collections
layouts/default    header, <main>, footer, skip link, LocalBusiness JSON-LD
pages/             index, about, services/, projects/, design-studio, contact
plugins/           gsap.client.js (GSAP + ScrollTrigger + Flip, client only)
public/            fonts (Inter 400/600), images, robots.txt
scripts/           generate-placeholders.mjs
docs/              step briefs
```

## Scripts

| Command            | Does                       |
| ------------------ | -------------------------- |
| `npm run dev`      | Dev server with hot reload |
| `npm run generate` | Pre-render the static site |
| `npm run preview`  | Serve the built output     |
| `npm run lint`     | ESLint                     |
| `npm run format`   | Prettier (writes changes)  |

## Notes

- Motion respects `prefers-reduced-motion: reduce` (no animation). All content is in the HTML and
  visible without JavaScript; hidden starting states for animations are set from JS only.
- Project filters use query params (`/projects?type=kitchen&style=modern`), so filtered views can
  be shared. The pre-rendered page shows every project, and the filter is applied once the page loads.
- The generated `404.html` is Nuxt's client-rendered fallback. Its message appears once JavaScript
  runs.
- The quote form submission is a stub (`submitQuote` in `components/forms/QuoteForm.vue`).
