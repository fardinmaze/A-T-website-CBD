<script setup>
const { site } = useContent()
const root = ref(null)
let ctx

onMounted(() => {
  const { $gsap: gsap } = useNuxtApp()
  if (!gsap || !root.value) return

  ctx = gsap.context(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out', duration: 0.6 } })
      tl.from('[data-hero-item]', { opacity: 0, y: 24, stagger: 0.08 }).from(
        '[data-hero-media]',
        { opacity: 0, scale: 1.03, duration: 0.9 },
        '-=0.4',
      )
    })
  }, root.value)
})

onUnmounted(() => ctx?.revert())
</script>

<template>
  <section ref="root" class="hero" aria-labelledby="hero-title">
    <div class="container">
      <div class="hero__text">
        <p class="eyebrow" data-hero-item>
          Family owned since {{ site.established }} · Brisbane, Logan &amp; Redlands
        </p>
        <h1 id="hero-title" class="hero__title" data-hero-item>
          Custom kitchens made for your home
        </h1>
        <p class="lead hero__lead" data-hero-item>
          For over 40 years we've designed, manufactured and installed custom kitchens and cabinetry
          in-house, with one-to-one service and no hard sell. It all starts with a free in-home
          consultation.
        </p>
        <div class="hero__actions" data-hero-item>
          <UiBaseButton :to="site.cta.to" size="lg">{{ site.cta.label }}</UiBaseButton>
          <UiBaseButton to="/projects" variant="secondary" size="lg">See our projects</UiBaseButton>
        </div>
      </div>

      <div class="bp-corners" data-hero-media>
        <div class="hero__media parallax-frame">
          <NuxtImg
            data-speed="auto"
            preset="photo"
            src="/images/photos/kitchen-white-timber-pendants.jpg"
            alt="A&T kitchen with white and timber-look cabinetry, a waterfall island and three globe pendants"
            width="1600"
            height="900"
            sizes="xs:100vw lg:1200px"
            preload
            fetchpriority="high"
          />
        </div>
      </div>
      <p class="bp-dim" data-hero-item>
        <span>Made to measure · Loganholme workshop · est. {{ site.established }}</span>
      </p>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  isolation: isolate;
  padding-block: var(--space-6) var(--section-pad);
}

/* Soft blue-teal glow behind the headline. */
.hero::before {
  content: '';
  position: absolute;
  z-index: -1;
  top: -20%;
  left: -15%;
  width: min(90vw, 900px);
  aspect-ratio: 1;
  background: var(--grad-hero-glow);
  pointer-events: none;
}

.hero__text {
  display: grid;
  gap: var(--space-3);
  max-width: 880px;
  margin-bottom: var(--space-6);
}

.hero__lead {
  max-width: 56ch;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.hero__media {
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: var(--radius);
  border: var(--border);
  background: var(--c-surface-warm);
}

.hero__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

@media (max-width: 479px) {
  .hero__actions > * {
    flex: 1 1 100%;
  }
  .hero__media {
    aspect-ratio: 4 / 3;
  }
}

@media (min-width: 1024px) {
  .hero {
    padding-top: var(--space-10);
  }
}
</style>
