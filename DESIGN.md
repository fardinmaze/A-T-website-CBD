# DESIGN.md — A&T Cabinet Makers

Direction: **bright and minimal, drawn on a blueprint.** The work (timber, stone, joinery) is the hero; the interface stays
quiet, warm-white, and precise like a well-made cabinet: square edges, fine lines, nothing
decorative that doesn't earn its place.

## Colour tokens (`assets/css/tokens.css`)

| Token              | Value                  | Use                                       |
| ------------------ | ---------------------- | ----------------------------------------- |
| `--c-surface`      | `#FFFFFF`              | Main background (~50% of the screen)      |
| `--c-surface-warm` | `#F7F6F2`              | Alternate sections, form fields           |
| `--c-stone`        | `#E8E2D8`              | Dividers, borders, tags                   |
| `--c-ink`          | `#18282F`              | Text, header                              |
| `--c-accent`       | `#0E5654`              | Brand teal: buttons, links, active, focus |
| `--c-accent-soft`  | `rgb(14 86 84 / 0.08)` | Hover and selected backgrounds            |

Accent changed on 2026-11-30 from the brief's `#203F4D` to the client's established brand teal
`#0E5654` (taken from the existing site's CSS); hover `#0A4240`. Contrast: white on accent 8.48:1,
accent on warm surface 7.84:1.

Derived tokens (muted text, error) are defined in `tokens.css` as mixes of the above — no new hues
except a single error red for form validation.

Rules: no hard-coded colours in components, **no shadows**. Gradients are allowed only as the soft
atmospheric washes defined in `tokens.css` (`--grad-*`); never gradient text or gradient buttons. Contrast: ink on surface
and white on accent both exceed WCAG AA.

## Blueprint theme (added 2026-11-30)

Inspired by the calm, smooth-scrolling feel of nextcart.bitflex.xyz, smicee.com, catchglobal.com.au,
createquickcv.com and guacado-mexican-grill.vercel.app, with a cabinet maker's drafting-table theme.

- **Drafting grid:** a fixed layer behind the page (`.blueprint-grid` in the layout), 24 px minor and
  120 px major lines in brand teal at 4.5% and 8.5% opacity. Content scrolls over it.
  The grid lines use `linear-gradient` only to draw hairlines; there are still no decorative gradients.
- **Translucent bands:** `.section--warm` and the footer use `--c-band` (warm white at 82%), so the
  grid shows faintly through them.
- **Corner marks:** `.bp-corners` draws drafting corner ticks 8 px outside framed photos.
- **Dimension line:** `.bp-dim` is a `|—— LABEL ——|` annotation, used under the hero.
- **Technical labels:** eyebrows use the system monospace stack (`--font-mono`, no extra font
  download) with a 24 px leader line. Home sections are numbered like drawing sheets ("01 / What we do").
- **Header:** fixed and frosted (`--c-header`, blur on a `::before` layer).

### Blueprint blue and gradients (updated 2026-11-30)

- **Blueprint blue** `--c-blueprint: #2563AF` (6.0:1 on white) draws the grid, corner marks,
  dimension lines and eyebrow leader lines. **Brand teal stays the action colour** (buttons, links, focus).
- **Grid:** `rgb(37 99 175 / 0.07)` minor, `/ 0.13` major, faded towards the edges with `--mask-sheet`.
- `--grad-page`: a fixed wash, pale blue-white with a blue glow top-right and a teal glow bottom-left.
- `--grad-hero-glow`: a soft radial glow behind the hero headline and every inner page header.
- `--grad-band`: tinted sections fade from pale blue to warm white.
- `--grad-blueprint`: teal `#0E5654` to blueprint navy `#1B3F73` at 135°. `.section--blueprint` is
  the deep "blueprint sheet" band with a white grid, used for each page's closing call to action.
  Buttons there use the `inverse` and `inverse-outline` variants. Contrast: white text ≥ 8.5:1,
  82% white ≥ 6.3:1.

## Scrolling and motion tone

- **GSAP ScrollSmoother** (`composables/useSmoothScroll.js`): `smooth: 1.1`, `smoothTouch: 0.1`,
  `effects: true`. Calm and unhurried, never laggy on touch.
- **Parallax:** large photos sit in `.parallax-frame` with `data-speed="auto"` (hero, Studio
  teaser, service and About photos).
- **Scroll progress:** a 2 px brand-teal line at the top of the viewport.
- **Card hover:** a slow 4% photo zoom (700 ms).
- **Reduced motion:** no smoother, no parallax, no zoom; the page scrolls natively.

## Typography

- One self-hosted sans: **Inter**, weights **400** and **600** (`public/fonts/`, `font-display: swap`).
- Scale (px): **14 / 16 / 18 / 24 / 32 / 48 / 64** → `--fs-14` … `--fs-64`.
- Body 16 px (18 px for lead paragraphs), line-height **1.6**. Headings 600, line-height 1.15,
  slight negative tracking on 48/64.
- H1 64 desktop / 32–48 mobile (fluid via `clamp()` between scale steps).

## Spacing & layout

- **8 px grid**: `--space-1` (8) … `--space-12` (96).
- Section padding **96 px desktop / 56 px mobile** (`--section-pad`).
- Max content width **1200 px** (`.container`), gutters 20 px mobile / 32 px desktop.
- Radius **4–8 px** (`--radius-sm: 4px`, `--radius: 8px`).
- Borders **1 px `--c-stone`**.
- Mobile-first; must work from **360 px**. Breakpoints: 768 px (tablet), 1024 px (desktop).

## Components (visual notes)

- **Buttons**: primary = accent fill, white text; secondary = 1 px accent outline; min height 48 px;
  radius 4 px; hover = slightly darker / accent-soft background.
- **Cards**: white, 1 px stone border, radius 8 px, image on top with fixed aspect ratio, no shadow.
  Hover: border becomes accent (no lift / shadow).
- **Tags**: stone background, 14 px, radius 4 px.
- **Header**: white, 1 px stone bottom border, sticky. Logo left with clear space ≥ logo height × 0.25.
- **Focus**: 2 px solid accent outline, 2 px offset, on every interactive element.
- **Forms**: warm-surface fields, 1 px stone border, accent border on focus, errors below the field
  in an `aria-live` region.

## Motion

- GSAP client-only. Reveal = y 24 → 0, opacity 0 → 1, 0.6 s, `power2.out`, start `top 80%`, once.
  Card lists via `ScrollTrigger.batch`, stagger 0.08.
- Only transform and opacity. Reduced motion → everything shown instantly.
- Step 1 scope: hero reveal + headings/card grids only.

## Imagery

- Placeholder SVGs in `public/images/placeholder/` with correct aspect ratios (hero 16:9,
  cards 4:3, gallery 3:2, portraits 4:5). Neutral warm-grey tones from the palette.
- Real photography later: natural light, true-to-life timber and stone tones, no heavy grading.

## Logo

Client logo must **not** be redesigned or recoloured. Placeholder `public/images/logo-placeholder.svg`
until the original vector artwork is supplied (TODO in `SiteHeader.vue` / `SiteFooter.vue`).

## Design Studio (future step)

Large preview area + side panel of material swatches per surface (upper, lower, island, benchtop,
splashback, handles). Disclaimer always visible: _"Colours and finishes are indicative only. Final
design, dimensions, price and availability are confirmed during consultation."_
