<script setup>
// Scroll-driven kitchen build hero (homepage, first section).
//
// A WebP frame sequence is drawn to a <canvas> as the visitor scrolls; the section is pinned
// for 500% of its height. Numbers come from the hero package (assets/kitchen-hero-web/,
// README-WEB.md) and must not change: end "+=500%", scrub 0.5, the stage swap points in
// content/kitchen-hero.json, and the camera moves on .khero__camera below.
//
// Layout follows the editorial hero: full-bleed image, stage title centred at the top (counter
// left, hint right), H1 lockup bottom-left, lead + CTAs bottom-right.
//
// - Without JS: the poster <img> (frame 0) with the first stage, lockup, lead and CTAs.
// - Reduced motion: no pin or scrub; the finished kitchen (last frame), reveal copy and CTAs.
// - Frames 0–20 load first so the first scene paints at once; the rest load in the background.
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

// H1 split into words of letters (aria-hidden) for the letter reveal; the real text is
// visually hidden alongside for assistive tech.
const titleWords = hero.title
  .toUpperCase()
  .split(' ')
  .map((w) => w.split(''))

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
let onIntroDone

onMounted(() => {
  const { $gsap: gsap } = useNuxtApp()
  if (!gsap || !root.value) return

  // Created synchronously: sibling sections mount after this one, so their triggers are
  // measured with this pin's spacer in place.
  gsapCtx = gsap.context(() => {
    mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      setupEntrance(gsap)
      return setupScrub(gsap)
    })
    mm.add('(prefers-reduced-motion: reduce)', () => setupReduced())
  }, root.value)
})

onUnmounted(() => {
  if (onIntroDone) window.removeEventListener('intro:done', onIntroDone)
  mm?.revert()
  gsapCtx?.revert()
})

function frameSet() {
  return window.matchMedia('(max-width: 768px)').matches ? hero.frames.mobile : hero.frames.desktop
}

// Lockup entrance: kicker slides up, then the letters one by one. Waits for the intro loader.
function setupEntrance(gsap) {
  const kicker = root.value.querySelector('.khero__kicker > span')
  const letters = root.value.querySelectorAll('.khero__letter')
  gsap.set(kicker, { yPercent: 110 })
  gsap.set(letters, { yPercent: 110 })
  const play = () =>
    gsap
      .timeline()
      .to(kicker, { yPercent: 0, duration: 0.5, ease: 'power3.out' })
      .to(letters, { yPercent: 0, duration: 0.55, ease: 'power3.out', stagger: 0.02 }, '-=.3')
  if (document.documentElement.classList.contains('intro')) {
    onIntroDone = () => play()
    window.addEventListener('intro:done', onIntroDone, { once: true })
  } else {
    play()
  }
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

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: root.value,
      start: 'top top',
      end: '+=500%',
      pin: true,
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
    data-theme="dark"
    :class="{ 'is-reduced': reducedMotion, 'is-intro': stageIndex === 0 }"
    aria-labelledby="hero-title"
  >
    <div class="khero__media">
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

    <!-- Stage title, centred at the top like the collection cards: counter | title | hint -->
    <div class="khero__stages">
      <article
        v-for="(s, i) in hero.stages"
        :key="s.id"
        class="khero__stage"
        :class="{ 'is-active': s.id === stage }"
        :aria-hidden="s.id === stage ? undefined : 'true'"
      >
        <span class="khero__side t-mono">{{ pad(i + 1) }} / {{ pad(hero.stages.length) }}</span>
        <div class="khero__block">
          <p class="khero__type t-mono">{{ s.kicker }}</p>
          <h2 class="khero__stage-title">{{ s.title }}</h2>
          <p class="khero__body t-mono">{{ s.body }}</p>
        </div>
        <span class="khero__side khero__side--end t-mono" aria-hidden="true">{{
          i === hero.stages.length - 1 ? '' : hero.scrollHint + ' ↓'
        }}</span>
      </article>
    </div>

    <!-- Lockup bottom-left: kicker + H1 -->
    <div class="khero__lockup">
      <p class="khero__kicker t-cta">
        <span>{{ hero.eyebrow }}</span>
      </p>
      <h1 id="hero-title" class="khero__title">
        <span class="visually-hidden">{{ hero.title }}</span>
        <span class="khero__words" aria-hidden="true">
          <span v-for="(word, w) in titleWords" :key="w" class="khero__word"
            ><span v-for="(ch, c) in word" :key="c" class="khero__letter">{{ ch }}</span></span
          >
        </span>
      </h1>
    </div>

    <!-- Lead + CTAs bottom-right (first stage), final CTAs bottom-centre (reveal) -->
    <div class="khero__aside">
      <p class="khero__lead t-mono">{{ hero.lead }}</p>
      <div class="khero__actions">
        <UiBaseButton :to="site.cta.to">{{ site.cta.label }}</UiBaseButton>
        <UiBaseButton to="/projects" variant="secondary">See our projects</UiBaseButton>
      </div>
    </div>

    <div class="khero__final" :class="{ 'is-visible': showFinalCta }">
      <UiBaseButton :to="site.cta.to" variant="solid" size="lg">{{ site.cta.label }}</UiBaseButton>
      <UiBaseButton :to="hero.finalCta.to" variant="solid-light" size="lg">{{
        hero.finalCta.label
      }}</UiBaseButton>
    </div>
  </section>
</template>

<style scoped>
.khero {
  position: relative;
  isolation: isolate;
  height: 100vh;
  height: 100svh;
  min-height: 520px;
  overflow: hidden;
  background: var(--c-photo);
  color: var(--c-white);
}

.khero__media {
  position: absolute;
  inset: 0;
  z-index: -1;
  overflow: hidden;
}

/* Scrims so white type reads over a bright kitchen. */
.khero__media::before,
.khero__media::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
}

.khero__media::before {
  background: var(--scrim-top);
}

.khero__media::after {
  background: var(--scrim-bottom);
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
}

.khero__canvas {
  opacity: 0;
}

.khero__canvas.is-ready {
  opacity: 1;
}

/* ---- Stage title (top) ---- */
.khero__stages {
  position: absolute;
  inset: 8.5vh 0 auto;
  display: grid;
  padding: 0 var(--gutter);
}

.khero__stage {
  grid-area: 1 / 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 3.3vw;
  opacity: 0;
  visibility: hidden;
  transform: translateY(10px);
  transition:
    opacity 300ms var(--ease-out),
    transform 300ms var(--ease-out),
    visibility 0s linear 300ms;
}

.khero__stage.is-active {
  opacity: 1;
  visibility: visible;
  transform: none;
  transition:
    opacity 300ms var(--ease-out),
    transform 300ms var(--ease-out);
}

.khero__side {
  width: 184px;
  flex: none;
}

.khero__side--end {
  text-align: right;
}

.khero__block {
  display: grid;
  justify-items: center;
  gap: 10px;
  text-align: center;
}

.khero__stage-title {
  font-size: var(--fs-heading);
  white-space: nowrap;
}

.khero__body {
  max-width: 46ch;
  opacity: 0.85;
}

/* ---- Lockup (bottom-left) ---- */
.khero__lockup {
  position: absolute;
  left: 10px;
  bottom: 0;
  max-width: min(980px, calc(100% - 20px));
}

.khero__kicker {
  margin: 0 0 0.3em 8px;
  overflow: hidden;
  font-size: clamp(9px, 0.83vw, 12px);
  letter-spacing: 0.02em;
}

.khero__kicker > span {
  display: inline-block;
}

.khero__title {
  padding-left: 8px;
  font-family: var(--font-display);
  font-stretch: var(--stretch-ext);
  font-weight: var(--fw-semibold);
  font-size: clamp(20px, 3vw, 48px);
  line-height: 0.86;
  letter-spacing: 0;
}

.khero__words {
  display: flex;
  flex-wrap: wrap;
  column-gap: 0.32em;
}

.khero__word {
  display: inline-flex;
  overflow: hidden;
  padding-bottom: 0.06em;
}

.khero__letter {
  display: inline-block;
}

/* ---- Lead + CTAs (bottom-right) ---- */
.khero__aside {
  position: absolute;
  right: var(--gutter);
  bottom: 18px;
  display: grid;
  justify-items: end;
  gap: var(--space-1);
  max-width: 34ch;
  text-align: right;
  transition:
    opacity 300ms var(--ease-out),
    transform 300ms var(--ease-out);
}

.khero:not(.is-intro) .khero__aside {
  opacity: 0;
  transform: translateY(10px);
  pointer-events: none;
}

.khero.is-reduced .khero__aside {
  opacity: 1;
  transform: none;
  pointer-events: auto;
}

.khero__lead {
  opacity: 0.9;
}

.khero__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 0 var(--space-4);
}

.khero :deep(:focus-visible) {
  outline: var(--focus-ring-dark);
}

/* ---- Final CTAs (bottom-right, from 87%) ---- */
.khero__final {
  position: absolute;
  right: var(--gutter);
  bottom: 4.5vh;
  display: flex;
  gap: var(--space-2);
  opacity: 0;
  visibility: hidden;
  transform: translateY(10px);
  transition:
    opacity 300ms var(--ease-out),
    transform 300ms var(--ease-out),
    visibility 0s linear 300ms;
}

.khero__final.is-visible {
  opacity: 1;
  visibility: visible;
  transform: none;
  transition:
    opacity 300ms var(--ease-out),
    transform 300ms var(--ease-out);
}

/* Reduced motion: final frame; lead/CTAs on the right, the reveal CTAs centred. */
.khero.is-reduced .khero__final {
  display: none;
}

@media (max-width: 880px) {
  .khero__side {
    display: none;
  }
  .khero__stages {
    top: calc(var(--header-height) + 5vh);
  }
  .khero__stage-title {
    white-space: normal;
  }
}

@media (max-width: 768px) {
  .khero__poster,
  .khero__canvas {
    object-position: 62% center;
  }

  .khero__body {
    font-size: var(--fs-11);
  }

  /* Lockup sits above a stacked lead + CTAs. */
  .khero__lockup {
    bottom: calc(18px + 8.5rem);
  }

  .khero__aside {
    left: var(--gutter);
    right: var(--gutter);
    max-width: none;
    justify-items: start;
    text-align: left;
  }

  .khero__actions {
    justify-content: flex-start;
  }

  .khero__final {
    left: var(--gutter);
    right: var(--gutter);
    bottom: 18px;
    flex-direction: column;
    align-items: stretch;
    gap: var(--space-1);
    transform: translateY(10px);
  }

  .khero__final.is-visible {
    transform: none;
  }

  .khero:not(.is-intro) .khero__lockup {
    bottom: calc(18px + 7rem);
  }
}
</style>
