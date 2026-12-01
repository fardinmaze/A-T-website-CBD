<script setup>
// Services as full-screen cards that stack (position: sticky). Each card: photo with a
// counter-parallax as it rises, a top row (counter | title + summary | first feature group),
// the title revealed letter by letter once the card is in place, and a "Learn more" CTA.
// The whole card is one link to the service page.
const { services } = useContent()
const root = ref(null)
const pad = (n) => String(n).padStart(2, '0')
const words = (t) =>
  t
    .toUpperCase()
    .split(' ')
    .map((w) => w.split(''))

let ctx
let mm

onMounted(() => {
  const { $gsap: gsap, $ScrollTrigger: ScrollTrigger } = useNuxtApp()
  if (!gsap || !root.value) return
  ctx = gsap.context(() => {
    mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('.scard').forEach((card) => {
        const ls = gsap.utils.shuffle([...card.querySelectorAll('.scard__letter')])
        const metas = card.querySelectorAll('.scard__side, .scard__summary')
        gsap.set(ls, { opacity: 0 })
        gsap.set(metas, { opacity: 0 })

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

        const tl = gsap
          .timeline({ paused: true })
          .to(ls, { opacity: 1, duration: 0.3, stagger: { each: 0.028 }, ease: 'power1.out' })
          .to(metas, { opacity: 1, duration: 0.4 }, '-=.2')
        ScrollTrigger.create({
          trigger: card,
          start: 'top 12%',
          onEnter: () => tl.play(),
          onLeaveBack: () => tl.reverse(),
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
            <h3 class="scard__title t-display">
              <span class="visually-hidden">{{ s.title }}</span>
              <span class="scard__words" aria-hidden="true"
                ><span v-for="(w, wi) in words(s.title)" :key="wi" class="scard__word"
                  ><span v-for="(ch, c) in w" :key="c" class="scard__letter">{{ ch }}</span></span
                ></span
              >
            </h3>
            <p class="scard__summary t-mono">{{ s.summary }}</p>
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
  background: var(--scrim-full);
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
  width: 184px;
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
  font-size: var(--fs-display);
  white-space: nowrap;
}

.scard__words {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  column-gap: 0.3em;
}

.scard__word {
  display: inline-flex;
}

.scard__letter {
  display: inline-block;
}

.scard__summary {
  max-width: 52ch;
  opacity: 0.9;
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
