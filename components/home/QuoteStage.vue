<script setup>
// Pinned stage after the hero: a cream panel rises on a plain charcoal ground (no repeat of the hero frame) at partial width
// with the tagline in masked lines, widens to full screen, shows the highlights and a CTA, then
// the panel turns charcoal and the services heading appears.
//
// Static layout (no JS / reduced motion): the panel at full width, then the heading block below.
// The animated layout is switched on from JS with .is-anim.
const { site } = useContent()
const root = ref(null)
const anim = ref(false)

// "Custom kitchens and cabinetry, family owned since 1985" → three lines.
const tagline = site.tagline
const lines = (() => {
  const [a, b] = tagline.split(', ')
  if (!b) return [tagline]
  const words = b.split(' ')
  const mid = Math.ceil(words.length / 2)
  return [a + ',', words.slice(0, mid).join(' '), words.slice(mid).join(' ')]
})()

let ctx
let mm
const token = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim()

onMounted(() => {
  const { $gsap: gsap } = useNuxtApp()
  if (!gsap || !root.value) return
  ctx = gsap.context(() => {
    mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Apply the animated layout now (not on Vue's next tick) so GSAP measures it.
      root.value.classList.add('is-anim')
      anim.value = true
      const q = root.value.querySelector('.qs__panel')
      const lineSpans = root.value.querySelectorAll('.qs__lines .mask > span')
      gsap.set(q, { xPercent: -50 })
      gsap.set(lineSpans, { yPercent: 115 })
      gsap.set(['.qs__stats', '.qs__cta', '.qs__next'], { opacity: 0 })

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root.value,
          start: 'top top',
          end: '+=300%',
          pin: true,
          scrub: 0.6,
        },
      })
      // The panel is already in place (it scrolls up with the section); the pin then reveals the
      // quote, widens the panel and shows the highlights.
      tl.to(lineSpans, { yPercent: 0, duration: 1.2, stagger: 0.25, ease: 'power3.out' })
        .to(q, { width: '100vw', height: '100vh', duration: 2.4, ease: 'power1.inOut' })
        .to('.qs__stats', { opacity: 1, duration: 0.8, ease: 'power2.out' }, '-=.8')
        .to('.qs__cta', { opacity: 1, duration: 0.6, ease: 'power2.out' }, '-=.4')
        .to({}, { duration: 1 })
        .to(q, { backgroundColor: token('--c-ink'), color: token('--c-cream'), duration: 1.1 })
        .to(['.qs__inner', '.qs__stats', '.qs__cta'], { opacity: 0, duration: 0.7 }, '<')
        .to('.qs__next', { opacity: 1, duration: 0.8, ease: 'power2.out' }, '-=.35')
        .to({}, { duration: 0.5 })

      return () => {
        root.value?.classList.remove('is-anim')
        anim.value = false
      }
    })
  }, root.value)
})

onUnmounted(() => {
  mm?.revert()
  ctx?.revert()
})
</script>

<template>
  <section ref="root" class="qs" :class="{ 'is-anim': anim }" aria-labelledby="services-title">
    <div class="qs__panel">
      <div class="qs__content">
      <div class="qs__inner">
        <p class="qs__lines t-heading" aria-hidden="true">
          <span v-for="(l, i) in lines" :key="i" class="mask"
            ><span
              >{{ i === 0 ? '“ ' : '' }}{{ l }}{{ i === lines.length - 1 ? ' ”' : '' }}</span
            ></span
          >
        </p>
        <p class="visually-hidden">{{ tagline }}</p>
        <p class="qs__src t-mono">
          <span>{{ site.name }}</span>
          <span>{{ site.address.suburb }}, {{ site.established }}</span>
        </p>
      </div>

      <ul class="qs__stats">
        <li v-for="h in site.highlights" :key="h" class="qs__stat">{{ h }}</li>
      </ul>

      <div class="qs__cta">
        <UiBaseButton :to="site.cta.to" variant="solid" size="lg">{{ site.cta.label }}</UiBaseButton>
      </div>
      </div>

      <!-- Appears once the panel has turned charcoal: the services section heading. -->
      <div class="qs__next">
        <p class="eyebrow"><span class="eyebrow__index">01</span> / What we do</p>
        <h2 id="services-title">Cabinetry for every room</h2>
        <p class="qs__sub t-mono">
          From full kitchen renovations to a single built-in wardrobe, everything is designed for
          your home and made to measure in our own workshop.
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.qs {
  position: relative;
  background: var(--c-surface);
}

/* ---- Static layout ---- */
.qs__panel {
  padding: var(--section-pad) var(--gutter);
  text-align: center;
}

.qs__content {
  display: grid;
  justify-items: center;
  gap: var(--space-5);
  width: 100%;
  max-width: 1120px;
  margin: 0 auto;
}

.qs__inner {
  display: grid;
  justify-items: center;
  gap: 20px;
}

.qs__lines {
  font-size: var(--fs-heading);
}

.qs__lines .mask {
  line-height: 1.05;
}

.qs__src {
  display: grid;
  gap: 3px;
  color: var(--c-ink-soft);
}

/* Highlights as a 3 + 2 grid of bold cells, close under the quote. */
.qs__stats {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  width: 100%;
  border-top: 2px solid var(--c-ink);
}

.qs__stat {
  grid-column: span 2;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 64px;
  padding: 14px 16px;
  border-bottom: var(--border);
  font-family: var(--font-sans);
  font-weight: var(--fw-semibold);
  font-size: clamp(13px, 1.2vw, 18px);
  line-height: 1.2;
  letter-spacing: -0.01em;
  white-space: nowrap;
}

.qs__stat:nth-child(n + 4) {
  grid-column: span 3;
}

.qs__stat:not(:nth-child(3n + 1)):not(:nth-child(4)) {
  border-left: var(--border);
}

.qs__stat:nth-child(5) {
  border-left: var(--border);
}

.qs__next {
  display: grid;
  justify-items: center;
  gap: 12px;
  padding: var(--section-pad) var(--gutter);
  margin: var(--space-8) calc(var(--gutter) * -1) calc(var(--section-pad) * -1);
  width: calc(100% + var(--gutter) * 2);
  background: var(--c-ink);
  color: var(--c-cream);
}

.qs__next .eyebrow,
.qs__sub {
  color: var(--c-on-dark-muted);
}

.qs__sub {
  max-width: 52ch;
  font-size: var(--fs-16);
  line-height: 1.6;
}

/* ---- Animated layout (JS): rising panel on a charcoal ground ---- */
.qs.is-anim {
  height: 100vh;
  height: 100svh;
  overflow: hidden;
  background: var(--c-ink);
}

.qs.is-anim .qs__panel {
  position: absolute;
  left: 50%;
  bottom: 0;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 73.6vw;
  height: 74vh;
  padding: 0 var(--space-4);
  background: var(--c-cream);
  color: var(--c-ink);
}

.qs.is-anim .qs__content {
  gap: var(--space-4);
}

.qs.is-anim .qs__next {
  position: absolute;
  inset: 0;
  align-content: center;
  margin: 0;
  width: auto;
  padding: 0 var(--gutter);
  background: transparent;
}

@media (max-width: 768px) {
  .qs.is-anim .qs__panel {
    width: 92vw;
  }
  .qs__stats {
    grid-template-columns: 1fr 1fr;
  }
  .qs__stat,
  .qs__stat:nth-child(n + 4) {
    grid-column: span 1;
    min-height: 64px;
    padding: 12px 10px;
    font-size: var(--fs-13);
    white-space: normal;
    border-left: 0;
  }
  .qs__stat:nth-child(even) {
    border-left: var(--border);
  }
  .qs__stat:last-child {
    grid-column: span 2;
    border-left: 0;
  }
}
</style>
