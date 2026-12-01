<script setup>
// Services as full-screen cards that stack (position: sticky). Each card: photo with a
// counter-parallax as it rises, a top row (counter | title + summary | first feature group)
// and a "Learn more" CTA. The text is always visible (no reveal animation).
// The whole card is one link to the service page.
const { services } = useContent()
const root = ref(null)
const pad = (n) => String(n).padStart(2, '0')

let ctx
let mm

onMounted(() => {
  const { $gsap: gsap } = useNuxtApp()
  if (!gsap || !root.value) return
  ctx = gsap.context(() => {
    mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('.scard').forEach((card) => {
        // Counter-parallax of the photo while the card rises.
        gsap.fromTo(
          card.querySelector('.scard__img'),
          { yPercent: 10 },
          {
            yPercent: 0,
            ease: 'none',
            scrollTrigger: { trigger: card, start: 'top bottom', end: 'top top', scrub: true },
          },
        )

        // The heading drifts down a little once the card is in place.
        gsap.to(card.querySelector('.scard__heading'), {
          y: '9vh',
          ease: 'none',
          scrollTrigger: { trigger: card, start: 'top top', end: '+=90%', scrub: true },
        })
      })
    })
  }, root.value)
})

onUnmounted(() => {
  mm?.revert()
  ctx?.revert()
})
</script>

<template>
  <div ref="root" class="scards">
    <article v-for="(s, i) in services" :key="s.slug" class="scard">
      <NuxtLink :to="`/services/${s.slug}`" class="scard__link">
        <div class="scard__media">
          <NuxtImg
            class="scard__img"
            preset="photo"
            :src="s.image"
            :alt="s.imageAlt"
            width="1920"
            height="1200"
            sizes="xs:100vw lg:1920px"
            loading="lazy"
          />
        </div>

        <div class="scard__heading">
          <span class="scard__side t-mono">{{ pad(i + 1) }} / {{ pad(services.length) }}</span>
          <div class="scard__block">
            <h3 class="scard__title t-display">{{ s.title }}</h3>
            <p class="scard__summary">{{ s.summary }}</p>
          </div>
          <span class="scard__side scard__side--end t-mono">{{
            s.features?.[0]?.title || ''
          }}</span>
        </div>

        <span class="scard__btn t-cta">
          <span class="roll"
            ><span class="roll__in"
              ><span>+ Learn more +</span><span aria-hidden="true">+ Learn more +</span></span
            ></span
          >
        </span>
      </NuxtLink>
    </article>
  </div>
</template>

<style scoped>
.scards {
  position: relative;
}

.scard {
  position: sticky;
  top: 0;
  height: 100vh;
  height: 100svh;
  overflow: hidden;
  background: var(--c-ink);
  color: var(--c-white);
}

.scard__link {
  position: absolute;
  inset: 0;
  display: block;
  color: inherit;
}

.scard__link:focus-visible {
  outline: var(--focus-ring-dark);
  outline-offset: -6px;
}

.scard__media {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.scard__media::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, rgb(17 17 17 / 0.72), rgb(17 17 17 / 0.35) 55%, rgb(17 17 17 / 0.5));
}

.scard__img {
  position: absolute;
  left: 0;
  right: 0;
  top: -12%;
  width: 100%;
  height: 112%;
  object-fit: cover;
}

.scard__heading {
  position: absolute;
  inset: 8.5vh 0 auto;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 3.3vw;
  padding: 0 var(--gutter);
}

.scard__side {
  width: 160px;
  flex: none;
}

.scard__side--end {
  text-align: right;
}

.scard__block {
  display: grid;
  justify-items: center;
  gap: 14px;
  text-align: center;
}

.scard__title {
  font-size: clamp(36px, 4vw, 64px);
  white-space: nowrap;
}

.scard__summary {
  font-family: var(--font-sans);
  font-size: clamp(14px, 1.05vw, 16px);
  line-height: 1.5;
  color: var(--c-white);
  text-shadow: 0 1px 12px rgb(0 0 0 / 0.5);
}

@media (min-width: 881px) {
  .scard__summary {
    white-space: nowrap;
  }
}

.scard__btn {
  position: absolute;
  left: 50%;
  bottom: 4.5vh;
  z-index: 3;
  padding: 15px 0;
  transform: translateX(-50%);
}

@media (max-width: 880px) {
  .scard__side {
    display: none;
  }
  .scard__heading {
    top: calc(var(--header-height) + 6vh);
  }
  .scard__title {
    font-size: clamp(28px, 8vw, 48px);
    white-space: normal;
  }
}
</style>
