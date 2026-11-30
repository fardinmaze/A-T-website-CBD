# Step 1 brief — skeleton (verbatim from client prompt, 2026-11-30)

You are building the first draft structure of a new website for A&T Cabinet Makers, a cabinetry and kitchen renovation business in Brisbane/Logan, Australia. This is step 1 of a one-day MVP. Build a working skeleton that every later step will fill in. Do not build the full Design Studio visualiser yet.

## Stack (do not deviate)

- Nuxt 3 (latest stable), Vue 3 Composition API with `<script setup>`. Plain JavaScript only: no TypeScript, no .ts files, no `lang="ts"`.
- Static generation: the site must build with `npx nuxi generate` and pre-render every route to HTML.
- Styling: plain CSS with custom properties plus scoped component styles. No Tailwind, no UI library.
- Animation: `gsap` (with `ScrollTrigger` and `Flip`) loaded only on the client through `plugins/gsap.client.js`.
- Modules: `@nuxt/image`, `@nuxtjs/sitemap`. Nothing else unless strictly needed.
- ESLint + Prettier with a simple config.

## Design direction: bright and minimal

Create `assets/css/tokens.css` with these tokens and use them everywhere (no hard-coded colours in components):

- `--c-surface: #FFFFFF` (main background, about 50% of the screen)
- `--c-surface-warm: #F7F6F2` (alternate sections, form fields)
- `--c-stone: #E8E2D8` (dividers, borders, tags)
- `--c-ink: #18282F` (text, header)
- `--c-accent: #203F4D` (buttons, links, active states, focus ring)
- `--c-accent-soft: rgb(32 63 77 / 0.08)` (hover and selected backgrounds)
- One self-hosted sans font (Inter, weights 400 and 600). Type scale 14/16/18/24/32/48/64 px, body line-height 1.6.
- 8 px spacing grid, section padding 96 px desktop / 56 px mobile, max content width 1200 px, radius 4 to 8 px, 1 px stone borders, no shadows, no gradients.
- Mobile-first, works from 360 px wide. Visible focus styles on every interactive element.
- Also create `assets/css/base.css` (reset, typography, layout helpers like `.container`, `.section`, `.section--warm`) and load both globally in `nuxt.config.js`.

## Animation rules

- `plugins/gsap.client.js` registers ScrollTrigger and Flip and provides `gsap` to the app.
- `composables/useReveal.js`: given a template ref, fades children up (y 24 to 0, opacity 0 to 1, 0.6 s, `power2.out`, start `top 80%`, once), with `ScrollTrigger.batch` and a stagger of 0.08 for card lists.
- Wrap every component's animations in `gsap.context()` and revert it in `onUnmounted`.
- Use `gsap.matchMedia()` so `(prefers-reduced-motion: reduce)` shows everything instantly.
- Animate only transform and opacity. Content must be fully visible and readable with JavaScript disabled (set initial hidden states from JS, never in CSS).
- For this draft, only wire up the hero reveal on the homepage and `useReveal` on section headings and card grids. Leave other motion for later.

## Content (local JSON, shaped like future CMS collections)

Create these in `content/` with realistic placeholder text in Australian English, and read them through `composables/useContent.js`:

- `site.json`: business name, phone, email, address placeholder, service areas (Logan, Brisbane Southside, Redlands), nav items.
- `services.json`: 5 services (kitchen renovations, bathroom cabinetry, laundry cabinetry, custom cabinetry, outdoor kitchens), each with `slug`, `title`, `summary`, `body` (2 to 3 paragraphs), `image`, `seoTitle`, `seoDescription`.
- `projects.json`: 6 projects with `slug`, `title`, `type` (kitchen, bathroom, laundry, custom), `style` (modern, classic, coastal, industrial), `suburb`, `summary`, `images` (array), `beforeImage`, `afterImage`, `materials` (array of material IDs), `relatedService`.
- `materials.json`: about 20 materials with `id`, `name`, `category` (timber, stone, laminate, hardware, tile), `hex`, `supplierRef` (placeholder), `compatibleSurfaces` (any of upper, lower, island, benchtop, splashback, handles).
- `templates.json`: one template `island` with its surfaces and a default material ID per surface.
- `testimonials.json`: 3 clearly marked placeholder testimonials (`"placeholder": true`).
  Use placeholder images from `public/images/placeholder/` (generate simple neutral SVG placeholders with correct aspect ratios; do not hotlink or copy third-party images).

## Pages and components

Pages:

- `pages/index.vue`: hero (large image, headline "Custom kitchens made for your home", "Book a consultation" button), services overview grid, featured projects (3), testimonials, Design Studio teaser card, final consultation call to action.
- `pages/about.vue`: short history, workshop, team placeholders.
- `pages/services/index.vue` and `pages/services/[slug].vue`.
- `pages/projects/index.vue` with a filter bar (type and style, using query params) and `pages/projects/[slug].vue` with image gallery, materials used, a before/after slider (`ui/BeforeAfter.vue`, accessible with keyboard via a range input) and related service link.
- `pages/design-studio.vue`: placeholder only for now. Layout shell with a large preview area and a side panel, labelled "Design Studio coming in the next step", plus the disclaimer: "Colours and finishes are indicative only. Final design, dimensions, price and availability are confirmed during consultation."
- `pages/contact.vue`: contact details, click-to-call link, and `forms/QuoteForm.vue` with fields name, email, phone, suburb, budget range (select), timeframe (select), message, hidden `design` field, and a honeypot field. Client-side validation with accessible error messages. Leave submission as a stub function with a TODO.
- A friendly 404 page (`error.vue`).
  Components (in `components/`): `layout/SiteHeader.vue`, `layout/SiteFooter.vue`, `layout/MobileNav.vue`, `ui/BaseButton.vue`, `ui/SectionHeading.vue`, `ui/Card.vue`, `ui/FilterBar.vue`, `ui/BeforeAfter.vue`, `home/HeroReveal.vue`, `home/ServicesGrid.vue`, `home/FeaturedProjects.vue`, `home/Testimonials.vue`, `home/StudioTeaser.vue`, `forms/QuoteForm.vue`. Create empty `studio/` and `composables/useStudio.js` stubs with a short comment describing their future job.
  Layout: `layouts/default.vue` with header, `<main>`, footer, and a skip-to-content link.

## Logo

The client's logo must not be redesigned or recoloured. Use a placeholder at `public/images/logo-placeholder.svg` (a neutral rectangle with the text "A&T logo") with clear space around it, and add a TODO to swap in the original vector artwork.

## SEO baseline

- `useSeoMeta` on every page with a unique title and description (from JSON for dynamic pages). One H1 per page, correct heading order.
- Canonical link per page, Open Graph tags, `lang="en-AU"` on html.
- `public/robots.txt` with `Disallow: /` and a `noindex` meta tag controlled by a `NUXT_PUBLIC_NOINDEX` env var (default true for staging).
- Sitemap through `@nuxtjs/sitemap`, including all dynamic service and project routes (configure prerender routes from the JSON).
- LocalBusiness JSON-LD in the default layout and BreadcrumbList JSON-LD on service and project detail pages.
- All images have width, height and alt text to avoid layout shift.

## Done when

1. `npm run dev` runs without errors or warnings in the console.
2. `npx nuxi generate` pre-renders every route, including all 5 services and 6 projects.
3. Every page reads well at 360, 768 and 1280 px, and the mobile nav works by keyboard.
4. Viewing page source of any route shows its full text content.
5. Reduced-motion setting removes all animation.
6. A `README.md` explains how to run, build, and edit content in `content/*.json`.

Work in small, logical commits. At the end, list what you built, anything you stubbed or skipped, and suggested next steps (the Design Studio proof of concept is next).
