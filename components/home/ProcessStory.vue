<script setup>
// The 5-step process as a pinned charcoal story. The section heading shows first, then each
// step replaces the previous one (masked lines), while a photo slides in from the right and
// ends full-frame. A cream wipe closes the pin. The enclosing .darkzone background is scrubbed
// cream → charcoal on the way in, so the change happens behind both sections at once.
//
// Static layout (no JS / reduced motion): heading, ordered list of steps and the photo.
const { site } = useContent()
const root = ref(null)
const anim = ref(false)
const pad = (n) => String(n).padStart(2, '0')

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
      const zone = root.value.closest('.darkzone')
      const slides = gsap.utils.toArray('.ps__slide')
      const spansOf = (el) => el.querySelectorAll('.mask > span')
      slides.forEach((s) => gsap.set(spansOf(s), { yPercent: 115 }))
      gsap.set(slides.slice(1), { autoAlpha: 1 })
      gsap.set('.ps__sur', { opacity: 0 })
      gsap.set('.ps__photo', { xPercent: 78, yPercent: 26, scale: 1.05, opacity: 0 })
      gsap.set('.ps__wipe', { xPercent: 102 })

      if (zone) {
        gsap.fromTo(
          zone,
          { backgroundColor: token('--c-cream') },
          {
            backgroundColor: token('--c-ink'),
            ease: 'none',
            scrollTrigger: {
              trigger: root.value,
              start: 'top bottom',
              end: 'top top',
              scrub: true,
            },
          },
        )
      }

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root.value,
          start: 'top top',
          end: '+=' + 110 * (slides.length + 1) + '%',
          pin: true,
          scrub: 0.6,
        },
      })
      tl.to('.ps__sur', { opacity: 1, duration: 0.5 }).to(
        spansOf(slides[0]),
        { yPercent: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out' },
        '<',
      )
      slides.slice(1).forEach((slide, i) => {
        tl.to({}, { duration: 1 })
        if (i === 0) {
          tl.to('.ps__photo', {
            opacity: 0.9,
            xPercent: 38,
            yPercent: 12,
            duration: 2,
            ease: 'power1.inOut',
          })
        } else if (i === slides.length - 2) {
          tl.to('.ps__photo', {
            xPercent: 0,
            yPercent: 0,
            opacity: 1,
            duration: 2,
            ease: 'power1.inOut',
          })
        }
        tl.to(
          spansOf(slides[i]),
          { yPercent: -115, duration: 0.7, stagger: 0.08, ease: 'power2.in' },
          i === 0 || i === slides.length - 2 ? '-=1.2' : '>',
        ).to(
          spansOf(slide),
          { yPercent: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' },
          '-=.5',
        )
      })
      tl.to({}, { duration: 1 }).to('.ps__wipe', {
        xPercent: 0,
        duration: 1.1,
        ease: 'power2.inOut',
      })
      // Hold on cream for about one screen of scroll while the next section (pulled up by
      // 100vh, see .rise in pages/index.vue) slides over the wipe: cream on cream, no seam.
      const pinScreens = 1.1 * (slides.length + 1)
      tl.to({}, { duration: (tl.duration() * 1.05) / (pinScreens - 1.05) })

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
  <section ref="root" class="ps" :class="{ 'is-anim': anim }" aria-labelledby="process-title">
    <div class="ps__photo">
      <NuxtImg
        preset="photo"
        src="/images/photos/kitchen-detail-stone-timber.jpg"
        alt=""
        width="1920"
        height="1280"
        sizes="xs:100vw lg:1920px"
        loading="lazy"
      />
    </div>

    <div class="ps__group">
      <p class="ps__sur eyebrow"><span class="eyebrow__index">04</span> / How it works</p>
      <div class="ps__slides">
        <div class="ps__slide ps__slide--title">
          <h2 id="process-title">
            <span class="mask"><span>From design to completion:</span></span>
            <span class="mask"><span>one team, one point of contact</span></span>
          </h2>
        </div>
        <ol class="ps__steps">
          <li v-for="(step, i) in site.processSteps" :key="step.title" class="ps__slide">
            <p class="ps__num t-mono">
              <span class="mask"
                ><span>Step {{ pad(i + 1) }}</span></span
              >
            </p>
            <h3 class="ps__title t-heading">
              <span class="mask"
                ><span>{{ step.title }}</span></span
              >
            </h3>
            <p class="ps__text t-mono">
              <span class="mask"
                ><span>{{ step.text }}</span></span
              >
            </p>
          </li>
        </ol>
      </div>
    </div>

    <div class="ps__wipe" aria-hidden="true"></div>
  </section>
</template>

<style scoped>
.ps {
  position: relative;
  padding: var(--section-pad) var(--gutter);
  background: var(--c-ink);
  color: var(--c-cream);
  overflow: hidden;
}

.ps :focus-visible {
  outline: var(--focus-ring-dark);
}

.ps .eyebrow {
  color: var(--c-on-dark-muted);
}

/* ---- Static layout ---- */
.ps__photo {
  aspect-ratio: 16 / 9;
  max-width: 900px;
  margin: 0 auto var(--space-8);
  overflow: hidden;
}

.ps__photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.ps__group {
  display: grid;
  justify-items: center;
  gap: 18px;
  text-align: center;
}

.ps__slides {
  display: grid;
  gap: var(--space-8);
}

.ps__steps {
  display: grid;
  gap: var(--space-6);
}

.ps__slide {
  display: grid;
  justify-items: center;
  gap: 10px;
}

.ps__title {
  font-size: var(--fs-heading);
}

.ps__text {
  max-width: 46ch;
  color: var(--c-on-dark-muted);
}

.ps__num {
  color: var(--c-on-dark-muted);
}

.ps__wipe {
  display: none;
}

/* ---- Animated: pinned full screen, slides stacked in one spot ---- */
.ps.is-anim {
  z-index: 0; /* own stacking context, so the next section can rise over the wipe */
  height: 100vh;
  height: 100svh;
  padding: 0;
  background: transparent;
}

.ps.is-anim .ps__photo {
  position: absolute;
  inset: -5% -4% 0;
  z-index: 1;
  max-width: none;
  aspect-ratio: auto;
  margin: 0;
}

.ps.is-anim .ps__photo::after {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--scrim-full);
}

.ps.is-anim .ps__group {
  position: absolute;
  inset: 34% 0 auto;
  z-index: 2;
  display: block;
}

.ps.is-anim .ps__sur {
  margin-bottom: 18px;
}

.ps.is-anim .ps__slides,
.ps.is-anim .ps__steps {
  display: grid;
  gap: 0;
}

.ps.is-anim .ps__steps {
  grid-area: 1 / 1;
}

.ps.is-anim .ps__slide,
.ps.is-anim .ps__slide--title {
  grid-area: 1 / 1;
  padding: 0 var(--gutter);
}

.ps.is-anim .ps__wipe {
  display: block;
  position: absolute;
  inset: 0;
  z-index: 4;
  background: var(--c-cream);
}

.mask {
  line-height: 1.08;
}
</style>
