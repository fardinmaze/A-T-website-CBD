<script setup>
// Featured projects as a horizontal strip: the section pins and vertical scroll moves the strip
// sideways; tiles grow towards the centre and their photos drift (internal parallax).
// Without JS / with reduced motion the strip is a native horizontal scroller.
const props = defineProps({
  limit: { type: Number, default: 8 },
})
const { projects } = useContent()
const items = computed(() =>
  [...projects].sort((a, b) => Number(b.featured) - Number(a.featured)).slice(0, props.limit),
)
const label = (s) => s.charAt(0).toUpperCase() + s.slice(1)

const root = ref(null)
const anim = ref(false)
let ctx
let mm

onMounted(() => {
  const { $gsap: gsap } = useNuxtApp()
  if (!gsap || !root.value) return
  ctx = gsap.context(() => {
    mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Apply the animated layout now (not on Vue's next tick) so GSAP measures it.
      root.value.classList.add('is-anim')
      anim.value = true
      const track = root.value.querySelector('.pg__track')
      const tiles = gsap.utils.toArray('.pg__tile')
      const heading = root.value.querySelectorAll('.pg__head .mask > span')
      gsap.set(heading, { yPercent: 115 })
      gsap.to(heading, {
        yPercent: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: root.value, start: 'top 88%' },
      })
      gsap.from(tiles, {
        y: 160,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: root.value, start: 'top 60%' },
      })

      const dist = () => track.scrollWidth - window.innerWidth + 40
      gsap.to(track, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: {
          trigger: root.value,
          start: 'top top',
          end: () => '+=' + dist(),
          pin: root.value,
          scrub: 0.5,
          invalidateOnRefresh: true,
          onUpdate() {
            const vw = window.innerWidth
            tiles.forEach((t) => {
              const r = t.getBoundingClientRect()
              const c = (r.left + r.width / 2 - vw / 2) / vw
              gsap.set(t, {
                scale: 1 - Math.min(0.09, Math.abs(c) * 0.16),
                transformOrigin: '50% 100%',
              })
              gsap.set(t.querySelector('img'), { x: c * -40 })
            })
          },
        },
      })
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
  <section ref="root" class="pg" :class="{ 'is-anim': anim }" aria-labelledby="projects-title">
    <div class="pg__head">
      <div>
        <p class="eyebrow"><span class="eyebrow__index">03</span> / Recent work</p>
        <h2 id="projects-title">
          <span class="mask"><span>Featured projects</span></span>
        </h2>
      </div>
      <div class="pg__aside">
        <p class="t-mono">
          A selection of kitchens and custom cabinetry from around Brisbane, Logan and the Redlands.
        </p>
        <UiBaseButton to="/projects" variant="secondary">View all projects</UiBaseButton>
      </div>
    </div>

    <div class="pg__wrap">
      <ul class="pg__track">
        <li v-for="p in items" :key="p.slug" class="pg__tile">
          <NuxtLink :to="`/projects/${p.slug}`" class="pg__link">
            <div class="pg__img">
              <NuxtImg
                preset="photo"
                :src="p.images[0].src"
                :alt="p.images[0].alt"
                width="800"
                height="520"
                sizes="xs:80vw lg:575px"
                loading="lazy"
              />
            </div>
            <p class="pg__cap">
              <span class="pg__name t-cta">{{ p.title }}</span>
              <span class="pg__meta t-mono">
                <span>{{ label(p.type) }}</span>
                <span aria-hidden="true">·</span>
                <span>{{ label(p.style) }}</span>
                <span aria-hidden="true">+</span>
              </span>
            </p>
          </NuxtLink>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.pg {
  padding-bottom: var(--section-pad);
  background: var(--c-surface);
  overflow: hidden;
}

.pg__head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-2);
  padding: 50px var(--gutter) 0;
}

.pg__head .eyebrow {
  margin-bottom: var(--space-2);
}

.pg__aside {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-1) var(--space-4);
}

.pg__aside p {
  max-width: 54ch;
  font-size: var(--fs-16);
  line-height: 1.5;
}

.pg__wrap {
  margin-top: var(--space-8);
}

.pg__track {
  display: flex;
  gap: 20px;
  padding: 0 var(--gutter) var(--space-2);
  overflow-x: auto;
  scroll-snap-type: x proximity;
}

.pg__tile {
  flex: none;
  width: clamp(280px, 40vw, 575px);
  scroll-snap-align: start;
}

.pg__link {
  display: block;
}

.pg__link:focus-visible {
  outline-offset: 4px;
}

.pg__img {
  height: clamp(200px, min(25.7vw, 42vh), 370px);
  overflow: hidden;
  background: var(--c-photo);
}

.pg__img img {
  width: 112%;
  max-width: none;
  height: 100%;
  margin-left: -6%;
  object-fit: cover;
}

.pg__cap {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: var(--space-2);
  padding-top: 10px;
}

.pg__meta {
  display: flex;
  gap: 12px;
  color: var(--c-ink-soft);
  white-space: nowrap;
}

/* Animated: the strip is a pinned, full-height row moved by scroll. */
/* Animated: the whole section is one pinned screen; heading on top, strip centred below. */
.pg.is-anim {
  display: flex;
  flex-direction: column;
  height: 100vh;
  height: 100svh;
  padding-bottom: 0;
}

.pg.is-anim .pg__head {
  padding-top: calc(var(--header-height) + 24px);
}

.pg.is-anim .pg__wrap {
  display: flex;
  align-items: center;
  flex: 1;
  min-height: 0;
  margin-top: 0;
  overflow: hidden;
}

.pg.is-anim .pg__track {
  overflow: visible;
  padding-bottom: 0;
  will-change: transform;
}

@media (max-width: 768px) {
  .pg__aside {
    flex-direction: column;
    align-items: flex-start;
  }
  .pg.is-anim .pg__aside p {
    display: none;
  }
}
</style>
