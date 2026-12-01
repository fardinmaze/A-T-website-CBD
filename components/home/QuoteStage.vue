<script setup>
// Pinned stage after the hero: over the finished kitchen, a cream panel rises at partial width
// with the tagline in masked lines, widens to full screen, shows the highlights and a CTA, then
// the panel turns charcoal and the services heading appears.
//
// Static layout (no JS / reduced motion): the panel at full width, then the heading block below.
// The animated layout is switched on from JS with .is-anim.
const { site, kitchenHero } = useContent()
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

const bg = `${kitchenHero.frames.base}${kitchenHero.frames.desktop.folder}/frame-${String(kitchenHero.frames.desktop.count - 1).padStart(3, '0')}.webp`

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
      gsap.set(q, { xPercent: -50, yPercent: 115 })
      gsap.set(lineSpans, { yPercent: 115 })
      gsap.set(['.qs__stats', '.qs__cta', '.qs__next'], { opacity: 0 })

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root.value,
          start: 'top top',
          end: '+=340%',
          pin: true,
          scrub: 0.6,
        },
      })
      tl.to(q, { yPercent: 0, duration: 3, ease: 'power1.out' })
        .to(lineSpans, { yPercent: 0, duration: 1.2, stagger: 0.25, ease: 'power3.out' }, '-=1.6')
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
    <img class="qs__bg" :src="bg" alt="" width="1920" height="1080" loading="lazy" />

    <div class="qs__panel">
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

      <ul class="qs__stats t-mono">
        <template v-for="(h, i) in site.highlights" :key="h">
          <li v-if="i" class="qs__sep" aria-hidden="true">+</li>
          <li class="qs__stat">{{ h }}</li>
        </template>
      </ul>

      <div class="qs__cta">
        <UiBaseButton :to="site.cta.to">{{ site.cta.label }}</UiBaseButton>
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

.qs__bg {
  display: none;
}

/* ---- Static layout ---- */
.qs__panel {
  display: grid;
  justify-items: center;
  gap: var(--space-8);
  padding: var(--section-pad) var(--gutter);
  text-align: center;
}

.qs__inner {
  display: grid;
  justify-items: center;
  gap: 48px;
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

.qs__stats {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: var(--space-1) 2.4vw;
  max-width: 1100px;
}

.qs__sep {
  opacity: 0.8;
}

.qs__next {
  display: grid;
  justify-items: center;
  gap: 12px;
  padding: var(--section-pad) var(--gutter);
  margin: 0 calc(var(--gutter) * -1) calc(var(--section-pad) * -1);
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
}

/* ---- Animated layout (JS): background frame, rising panel ---- */
.qs.is-anim {
  height: 100vh;
  height: 100svh;
  overflow: hidden;
  background: var(--c-ink);
}

.qs.is-anim::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 1;
  background: var(--scrim-top);
  pointer-events: none;
}

.qs.is-anim .qs__bg {
  display: block;
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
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
  padding: 0;
  background: var(--c-cream);
  color: var(--c-ink);
}

.qs.is-anim .qs__stats {
  position: absolute;
  left: var(--gutter);
  right: var(--gutter);
  bottom: 14vh;
  margin: 0 auto;
}

.qs.is-anim .qs__cta {
  position: absolute;
  left: 50%;
  bottom: 5.5vh;
  transform: translateX(-50%);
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
    width: 88vw;
  }
  .qs.is-anim .qs__stats {
    bottom: 16vh;
    font-size: var(--fs-11);
  }
}
</style>
