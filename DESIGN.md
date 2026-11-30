# DESIGN.md — A&T Cabinet Makers

Direction: **bright and minimal.** The work (timber, stone, joinery) is the hero; the interface stays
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

Rules: no hard-coded colours in components, **no shadows, no gradients**. Contrast: ink on surface
and white on accent both exceed WCAG AA.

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
