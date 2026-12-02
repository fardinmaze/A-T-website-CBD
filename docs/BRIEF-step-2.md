# Step 2 — Design Studio (3D visualiser)

Written 2026-12-02 from the owner's request ("develop the Design Studio feature"); chosen approach: simple 3D with Three.js, core visualiser plus quote hand-off.

## Scope

- `/design-studio`: orbitable 3D island kitchen; six surfaces (upper, lower, island, benchtop, splashback, handles); material picker filtered by `compatibleSurfaces`; four starter looks; camera presets; click a surface in 3D to select it.
- State in `composables/useStudio.js`; selection serialised to `?design=island.<material id per surface>` and restored on load. Unknown or incompatible ids fall back to defaults.
- Hand-off: "Request a quote" goes to `/contact?design=…`; `QuoteForm` shows the finishes and sends `design` plus a readable `designSummary`.
- Disclaimer always visible. Static HTML shows the defaults and full UI without JS.

## Out of scope (later)

More templates, save/compare, real supplier names/images, photo-real textures, PDF export.

## Technical decisions

- `three` added (user-approved; CLAUDE.md allows extra modules only if strictly needed). Imported lazily from `utils/studio/viewer.js` inside `StudioScene.vue` on mount, so it only loads on this page.
- No image assets: textures are drawn on canvas as near-white detail maps and tinted by each material's `hex`. Scene neutrals come from CSS tokens.
- Wheel zoom is Ctrl/⌘ + wheel only (plain wheel keeps scrolling the page); zoom buttons and arrow/+/- keys also work. Rendering pauses off-screen.
- Material fields added to `materials.json`: `texture`, `roughness`, `metalness`, `handleStyle`. Template field added: `presets`.
