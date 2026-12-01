<script setup>
// Scroll-driven kitchen build hero (homepage, first section).
//
// A WebP frame sequence is drawn to a <canvas> as the visitor scrolls; the section is pinned
// for 500% of its height. Numbers come from the hero package (assets/kitchen-hero-web/,
// README-WEB.md) and must not change: end "+=500%", scrub 0.5, the stage swap points in
// content/kitchen-hero.json, and the camera moves on .khero__camera below.
//
// - Without JS: the poster <img> (frame 0) shows with the headline, intro and CTAs.
// - Reduced motion: no pin or scrub; the finished kitchen (last frame), reveal copy and CTAs.
// - Frames 0–20 load first so the first scene paints at once; the rest load in the background.
// - Works with ScrollSmoother (pinType "transform" when the smoother is active).
import { getSmoother } from '~/composables/useSmoothScroll'

const { site, kitchenHero: hero } = useContent()

const root = ref(null)
const camera = ref(null)
const canvas = ref(null)
const poster = ref(null)

const stage = ref(hero.stages[0].id)
const showFinalCta = ref(false)
const reducedMotion = ref(false)
const canvasReady = ref(false)

const stageIndex = computed(() => hero.stages.findIndex((s) => s.id === stage.value))
const pad = (n) => String(n).padStart(2, '0')
const framePath = (set, i) =>
  `${hero.frames.base}${set.folder}/frame-${String(i).padStart(3, '0')}.webp`

const posterDesktop = framePath(hero.frames.desktop, 0)
const posterMobile = framePath(hero.frames.mobile, 0)

useHead({
  link: [
    {
      rel: 'preload',
      as: 'image',
      href: posterDesktop,
      media: '(min-width: 769px)',
      fetchpriority: 'high',
    },
    {
      rel: 'preload',
      as: 'image',
      href: posterMobile,
      media: '(max-width: 768px)',
      fetchpriority: 'high',
    },
  ],
})

let gsapCtx
let mm
let rafId
let unmounted = false

onMounted(() => {
  const { $gsap: gsap } = useNuxtApp()
  if (!gsap || !root.value) return

  // Wait a frame so the layout's ScrollSmoother (set up in the parent's onMounted, which runs
  // after this one) exists before the pin is created.
  rafId = requestAnimationFrame(() => {
    if (unmounted) return
    gsapCtx = gsap.context(() => {
      mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => setupScrub(gsap))
      mm.add('(prefers-reduced-motion: reduce)', () => setupReduced())
    }, root.value)
  })
})

onUnmounted(() => {
  unmounted = true
  cancelAnimationFrame(rafId)
  mm?.revert()
  gsapCtx?.revert()
})

function frameSet() {
  return window.matchMedia('(max-width: 768px)').matches ? hero.frames.mobile : hero.frames.desktop
}

function setupReduced() {
  reducedMotion.value = true
  const set = frameSet()
  if (poster.value) poster.value.src = framePath(set, set.count - 1)
  stage.value = hero.stages[hero.stages.length - 1].id
  showFinalCta.value = true
  return () => {
    reducedMotion.value = false
    stage.value = hero.stages[0].id
    showFinalCta.value = false
  }
}

function setupScrub(gsap) {
  const { $ScrollTrigger: ScrollTrigger } = useNuxtApp()
  const set = frameSet()
  const total = set.count
  const el = canvas.value
  const c2d = el.getContext('2d')
  el.width = set.width
  el.height = set.height

  const images = new Array(total)
  let current = 0
  let loaded = 0
  let killed = false

  // Draw the requested frame, or the nearest earlier one that has loaded.
  const draw = (i) => {
    for (let k = i; k >= 0; k--) {
      const img = images[k]
      if (img && img.complete && img.naturalWidth) {
        c2d.drawImage(img, 0, 0, el.width, el.height)
        if (!canvasReady.value) canvasReady.value = true
        return
      }
    }
  }

  const preload = (from, to) => {
    for (let i = from; i <= to; i++) {
      if (images[i]) continue
      const img = new Image()
      img.decoding = 'async'
      img.onload = () => {
        if (killed) return
        loaded++
        if (i <= current) draw(current)
        if (loaded === 21) preload(21, total - 1)
      }
      img.src = framePath(set, i)
      images[i] = img
    }
  }
  preload(0, 20)

  const setStageFromProgress = (p) => {
    let id = hero.stages[0].id
    for (const s of hero.stages) if (p >= s.at) id = s.id
    if (stage.value !== id) stage.value = id
    const cta = p >= 0.87
    if (showFinalCta.value !== cta) showFinalCta.value = cta
  }

  const smoothing = !!getSmoother()
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: root.value,
      // Pin where the hero meets the fixed header, so none of it slides underneath.
      start: () => `top ${document.querySelector('.header')?.offsetHeight || 0}px`,
      end: '+=500%',
      pin: true,
      pinType: smoothing ? 'transform' : 'fixed',
      scrub: 0.5,
      anticipatePin: 1,
      onUpdate: (self) => {
        const f = Math.round(self.progress * (total - 1))
        if (f !== current) {
          current = f
          draw(f)
        }
        setStageFromProgress(self.progress)
      },
    },
  })

  // Camera moves, keyed to the same progress as the frames (see README-WEB.md).
  const cam = camera.value
  tl.fromTo(
    cam,
    { scale: 1.06, xPercent: 0, yPercent: 0 },
    { scale: 1, xPercent: 0, yPercent: 0, duration: 0.11, ease: 'none' },
    0,
  )
    .to(cam, { scale: 1, duration: 0.12, ease: 'none' }, 0.11) // base cabinets
    .to(cam, { scale: 1.03, yPercent: -1, duration: 0.12, ease: 'none' }, 0.23) // upper & tall
    .to(cam, { scale: 1.05, yPercent: 1, duration: 0.13, ease: 'none' }, 0.35) // island
    .to(cam, { scale: 1.05, yPercent: 1, duration: 0.12, ease: 'none' }, 0.48) // surfaces (hold)
    .to(cam, { xPercent: -1.5, duration: 0.13, ease: 'none' }, 0.6) // hardware
    .to(cam, { scale: 1.05, xPercent: -1.5, duration: 0.13, ease: 'none' }, 0.73) // lighting (hold)
    .to(cam, { scale: 1, xPercent: 0, yPercent: 0, duration: 0.08, ease: 'none' }, 0.86) // reveal
    .to(cam, { scale: 1, xPercent: 0, yPercent: 0, duration: 0.06, ease: 'none' }, 0.94) // hold end

  ScrollTrigger.refresh()

  return () => {
    killed = true
    canvasReady.value = false
    stage.value = hero.stages[0].id
    showFinalCta.value = false
  }
}
</script>

<template>
  <section
    ref="root"
    class="khero"
    :class="{ 'is-reduced': reducedMotion, 'is-intro': stageIndex === 0 }"
    aria-labelledby="hero-title"
  >
    <div class="khero__stage-media">
      <div ref="camera" class="khero__camera">
        <picture>
          <source media="(max-width: 768px)" :srcset="posterMobile" width="1280" height="720" />
          <img
            ref="poster"
            class="khero__poster"
            :src="posterDesktop"
            :alt="hero.posterAlt"
            width="1920"
            height="1080"
            fetchpriority="high"
            decoding="async"
          />
        </picture>
        <canvas
          ref="canvas"
          class="khero__canvas"
          :class="{ 'is-ready': canvasReady }"
          aria-hidden="true"
        ></canvas>
      </div>
    </div>

    <div class="container khero__layout">
      <div class="khero__intro">
        <p class="eyebrow">{{ hero.eyebrow }}</p>
        <h1 id="hero-title" class="khero__title">{{ hero.title }}</h1>
        <p class="khero__lead">{{ hero.lead }}</p>
        <div class="khero__actions">
          <UiBaseButton :to="site.cta.to" size="lg">{{ site.cta.label }}</UiBaseButton>
          <UiBaseButton to="/projects" variant="secondary" size="lg">See our projects</UiBaseButton>
        </div>
        <p class="khero__hint" aria-hidden="true">{{ hero.scrollHint }} ↓</p>
      </div>

      <div class="khero__panels">
        <article
          v-for="(s, i) in hero.stages"
          :key="s.id"
          class="khero__panel"
          :class="{ 'is-active': s.id === stage }"
          :aria-hidden="s.id === stage ? undefined : 'true'"
        >
          <p class="khero__kicker">
            <span class="khero__count">{{ pad(i + 1) }} / {{ pad(hero.stages.length) }}</span>
            {{ s.kicker }}
          </p>
          <h2 class="khero__panel-title">{{ s.title }}</h2>
          <p class="khero__panel-body">{{ s.body }}</p>
        </article>

        <div class="khero__final" :class="{ 'is-visible': showFinalCta }">
          <UiBaseButton :to="site.cta.to" size="lg">{{ site.cta.label }}</UiBaseButton>
          <UiBaseButton :to="hero.finalCta.to" variant="secondary" size="lg">{{
            hero.finalCta.label
          }}</UiBaseButton>
        </div>
      </div>

      <ol class="khero__progress" aria-hidden="true">
        <li v-for="(s, i) in hero.stages" :key="s.id" :class="{ 'is-done': i <= stageIndex }"></li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
/* Full-bleed and one viewport tall (below the fixed header), so pinning causes no shift. */
.khero {
  position: relative;
  isolation: isolate;
  height: calc(100svh - var(--header-height));
  min-height: 520px;
  overflow: hidden;
  background: var(--c-surface);
}

.khero__stage-media {
  position: absolute;
  inset: 0;
  z-index: -1;
  overflow: hidden;
}

.khero__camera {
  position: absolute;
  inset: 0;
  transform-origin: center;
  will-change: transform;
}

.khero__poster,
.khero__canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
}

.khero__canvas {
  opacity: 0;
}

.khero__canvas.is-ready {
  opacity: 1;
}

.khero__layout {
  position: relative;
  height: 100%;
  display: grid;
  grid-template-rows: minmax(0, 1fr) auto;
  padding-block: var(--space-4);
}

/* Readable cards over the photo: translucent white, 1 px border, no shadow. */
.khero__intro,
.khero__panel {
  background: var(--c-header);
  border: var(--border);
  border-radius: var(--radius);
  backdrop-filter: blur(6px);
}

.khero__intro {
  /* Shares a cell with the stage panels: intro at the top, panels at the bottom. */
  grid-area: 1 / 1;
  align-self: start;
  display: grid;
  gap: var(--space-2);
  max-width: 560px;
  padding: var(--space-4);
  transition:
    opacity 300ms var(--ease),
    transform 300ms var(--ease);
}

/* Once the build starts, the intro steps aside (it stays in the DOM for SEO and screen readers). */
.khero:not(.is-intro) .khero__intro {
  opacity: 0;
  transform: translateY(-12px);
  pointer-events: none;
}

.khero.is-reduced .khero__intro {
  opacity: 1;
  transform: none;
  pointer-events: auto;
}

.khero__title {
  font-size: clamp(var(--fs-32), 4.4vw, var(--fs-48));
  line-height: var(--lh-heading);
}

.khero__lead {
  color: var(--c-ink-muted);
  font-size: var(--fs-18);
}

.khero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-top: var(--space-1);
}

.khero__hint {
  font-family: var(--font-mono);
  font-size: var(--fs-14);
  color: var(--c-blueprint);
  letter-spacing: 0.04em;
}

.khero.is-reduced .khero__hint {
  display: none;
}

.khero__panels {
  grid-area: 1 / 1;
  align-self: end;
  display: grid;
  grid-template-columns: minmax(0, 420px) 1fr;
  align-items: end;
  gap: var(--space-2);
}

/* All stage panels share one grid cell and cross-fade. */
.khero__panel {
  grid-area: 1 / 1;
  padding: var(--space-3);
  opacity: 0;
  visibility: hidden;
  transform: translateY(8px);
  transition:
    opacity 250ms var(--ease),
    transform 250ms var(--ease),
    visibility 0s linear 250ms;
}

.khero__panel.is-active {
  opacity: 1;
  visibility: visible;
  transform: none;
  transition:
    opacity 250ms var(--ease),
    transform 250ms var(--ease);
}

.khero__kicker {
  display: flex;
  gap: var(--space-1);
  align-items: baseline;
  font-size: var(--fs-14);
  font-weight: var(--fw-semibold);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--c-accent);
}

.khero__count {
  font-family: var(--font-mono);
  color: var(--c-blueprint);
  letter-spacing: 0;
}

.khero__panel-title {
  font-size: var(--fs-24);
  margin-block: var(--space-half) var(--space-1);
}

.khero__panel-body {
  color: var(--c-ink-muted);
}

.khero__final {
  grid-area: 1 / 2;
  justify-self: end;
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  opacity: 0;
  visibility: hidden;
  transform: translateY(8px);
  transition:
    opacity 250ms var(--ease),
    transform 250ms var(--ease),
    visibility 0s linear 250ms;
}

.khero__final.is-visible {
  opacity: 1;
  visibility: visible;
  transform: none;
  transition:
    opacity 250ms var(--ease),
    transform 250ms var(--ease);
}

/* Stage progress: eight ticks along the bottom. */
.khero__progress {
  grid-row: 2;
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: var(--space-half);
  margin-top: var(--space-2);
  padding: 0;
  list-style: none;
}

.khero__progress li {
  height: 3px;
  border-radius: 2px;
  background: var(--c-stone);
  transition: background-color 250ms var(--ease);
}

.khero__progress li.is-done {
  background: var(--c-accent);
}

/* Small screens: the intro card covers the measure stage, so its panel stays hidden. */
@media (max-width: 768px) {
  .khero__poster,
  .khero__canvas {
    object-position: 62% center;
  }

  .khero__layout {
    padding-block: var(--space-2);
  }

  .khero__intro {
    padding: var(--space-3);
    gap: var(--space-1);
  }

  .khero__lead {
    font-size: var(--fs-16);
  }

  .khero.is-intro .khero__panel {
    opacity: 0;
    visibility: hidden;
  }

  .khero__panel {
    padding: var(--space-2);
  }

  .khero__panel-title {
    font-size: var(--fs-18);
  }

  .khero__panel-body {
    font-size: var(--fs-14);
  }

  /* One column: CTAs sit above the reveal panel. */
  .khero__panels {
    grid-template-columns: minmax(0, 1fr);
  }

  .khero__panel {
    grid-area: 2 / 1;
  }

  .khero__final {
    grid-area: 1 / 1;
    justify-self: stretch;
  }
}

@media (max-width: 479px) {
  .khero__actions > *,
  .khero__final > * {
    flex: 1 1 100%;
  }
}

/* Reduced motion: no pin, so the panels sit in normal flow under the intro. */
.khero.is-reduced {
  height: auto;
  min-height: calc(100svh - var(--header-height));
}

.khero.is-reduced .khero__layout {
  grid-template-rows: auto auto;
  align-content: space-between;
  gap: var(--space-3);
  min-height: calc(100svh - var(--header-height));
}

.khero.is-reduced .khero__panels {
  grid-area: 2 / 1;
}

.khero.is-reduced .khero__progress {
  display: none;
}
</style>
