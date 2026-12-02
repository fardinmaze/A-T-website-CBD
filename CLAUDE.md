# CLAUDE.md — A&T Cabinet Makers website

Instructions for Claude (and any developer) working in this repo. Read this first, then
`PROGRESS_CONTEXT.md` for current state and `DESIGN.md` for the visual system.

## Project

Marketing website + (later) Design Studio visualiser for **A&T Cabinet Makers**, a cabinetry and
kitchen renovation business in Brisbane / Logan, Queensland, Australia. One-day MVP built in steps.
Step 1 = working skeleton. The original step briefs live in `docs/`.

## Stack — do not deviate

- **Nuxt 3** (latest stable), Vue 3 Composition API, `<script setup>` only.
- **Plain JavaScript.** No TypeScript, no `.ts` files, no `lang="ts"`, no type annotations.
- **Static generation**: must build with `npx nuxi generate`; every route pre-rendered to HTML.
- **Styling**: plain CSS with custom properties (`assets/css/tokens.css`) + scoped component styles.
  No Tailwind, no UI library, no CSS-in-JS.
- **Animation**: `gsap` (+ `ScrollTrigger`, `Flip`) on the client only, via `plugins/gsap.client.js`.
- **Modules**: `@nuxt/image`, `@nuxtjs/sitemap`. Library: `three` (Design Studio only). Do not add others unless strictly needed — and log why.
- ESLint + Prettier (simple config). Run `npm run lint` before committing.

## Hard rules

1. **No hard-coded colours in components.** Use tokens from `assets/css/tokens.css` only.
2. **No shadows, no gradients.** 1 px `--c-stone` borders, radius 4–8 px.
3. **Content lives in `content/*.json`**, read through `composables/useContent.js`. Never inline
   copy that belongs in content. JSON is shaped like future CMS collections — keep field names stable.
4. **Australian English** in all copy (colour, organise, metre, neighbour, centre).
5. **Content visible without JS.** Initial hidden animation states are set from JS, never CSS.
6. **Animate only `transform` and `opacity`.** Wrap animations in `gsap.context()`, revert in
   `onUnmounted`. Use `gsap.matchMedia()` so `prefers-reduced-motion: reduce` = no animation.
7. **SEO on every page**: `useSeoMeta` with unique title/description, one H1, correct heading order,
   canonical link, OG tags. Images always have `width`, `height` and `alt`.
8. **Logo is not ours to redesign.** Use `public/images/logo-placeholder.svg` until the client's
   original vector arrives. Never recolour or restyle the real logo.
9. **No third-party images.** Placeholders only from `public/images/placeholder/` (local SVGs).
10. **Accessibility**: visible focus on every interactive element, keyboard-operable nav and
    controls, labelled form fields, `aria-live` error messages, skip link.
11. **Top-level JSON keys must not shadow globals** (`process`, `window`, `global`…). Vite turns
    them into named exports and the server bundle crashes ("Identifier 'process' has already
    been declared").
12. Testimonials in JSON are placeholders (`"placeholder": true`) — never present them as real.

## Commands

```
npm install
npm run dev        # http://localhost:3000
npm run generate   # static build -> .output/public
npm run preview    # serve the generated build
npm run lint       # eslint
npm run format     # prettier
```

## Environment

- `NUXT_PUBLIC_SITE_URL` — canonical base URL (default staging placeholder).
- `NUXT_PUBLIC_NOINDEX` — `true` (default) adds `noindex, nofollow`. Set `false` for production,
  and replace `public/robots.txt` (`Disallow: /` while staging).

## Working style

- Small, logical commits. Message ends with the Co-Authored-By line.
- After each work session, append to `PROGRESS_LOG.md` and update `PROGRESS_CONTEXT.md`.
- Design Studio is built (`docs/BRIEF-step-2.md`): `components/studio/`, `composables/useStudio.js`, `utils/studio/`.
  `three` is the one approved extra dependency, loaded lazily on /design-studio only.
