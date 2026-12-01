<script setup>
// Full-screen detail-page hero: photo, breadcrumb at the top, mono metas centred on the sides,
// the H1 lockup bottom-left (letters slide up), actions bottom-right.
const props = defineProps({
  image: { type: String, required: true },
  imageAlt: { type: String, required: true },
  title: { type: String, required: true },
  crumbs: { type: Array, default: () => [] },
  sideLeft: { type: String, default: '' },
  sideRight: { type: String, default: '' },
  lead: { type: String, default: '' },
})

const words = computed(() =>
  props.title
    .toUpperCase()
    .split(' ')
    .map((w) => w.split('')),
)

const root = ref(null)
let ctx
let mm

onMounted(() => {
  const { $gsap: gsap } = useNuxtApp()
  if (!gsap || !root.value) return
  ctx = gsap.context(() => {
    mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.dh__letter', {
        yPercent: 110,
        duration: 0.55,
        ease: 'power3.out',
        stagger: 0.02,
        delay: 0.1,
      })
      gsap.from('.dh__fade', { opacity: 0, duration: 0.6, delay: 0.5, stagger: 0.08 })
      gsap.fromTo(
        '.dh__img',
        { scale: 1.08 },
        { scale: 1, duration: 1.6, ease: 'power2.out' },
      )
    })
  }, root.value)
})

onUnmounted(() => {
  mm?.revert()
  ctx?.revert()
})
</script>

<template>
  <header ref="root" class="dh" data-theme="dark">
    <div class="dh__photo">
      <NuxtImg
        class="dh__img"
        preset="photo"
        :src="image"
        :alt="imageAlt"
        width="1920"
        height="1200"
        sizes="xs:100vw lg:1920px"
        fetchpriority="high"
        preload
      />
    </div>

    <div class="dh__top">
      <UiBreadcrumb v-if="crumbs.length" :items="crumbs" class="dh__fade" />
    </div>

    <div v-if="sideLeft || sideRight" class="dh__sides t-mono" aria-hidden="true">
      <span class="dh__fade">{{ sideLeft }}</span>
      <span class="dh__fade">{{ sideRight }}</span>
    </div>

    <div class="dh__bottom">
      <div class="dh__lockup">
        <slot name="sur" />
        <h1 class="dh__title">
          <span class="visually-hidden">{{ title }}</span>
          <span class="dh__words" aria-hidden="true">
            <span v-for="(w, wi) in words" :key="wi" class="dh__word"
              ><span v-for="(ch, c) in w" :key="c" class="dh__letter">{{ ch }}</span></span
            >
          </span>
        </h1>
      </div>
      <div class="dh__aside dh__fade">
        <p v-if="lead" class="dh__lead t-mono">{{ lead }}</p>
        <div class="dh__actions"><slot name="actions" /></div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.dh {
  position: relative;
  isolation: isolate;
  height: 100vh;
  height: 100svh;
  min-height: 560px;
  overflow: hidden;
  background: var(--c-photo);
  color: var(--c-white);
}

.dh :deep(:focus-visible) {
  outline: var(--focus-ring-dark);
}

.dh__photo {
  position: absolute;
  inset: 0;
  z-index: -1;
}

.dh__photo::after {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--scrim-bottom), var(--scrim-top);
}

.dh__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.dh__top {
  position: absolute;
  inset: calc(var(--header-height) + 3vh) var(--gutter) auto;
}

.dh__top :deep(.breadcrumb) {
  margin: 0;
}

.dh__sides {
  position: absolute;
  inset: 50% var(--gutter) auto;
  display: flex;
  justify-content: space-between;
  transform: translateY(-50%);
}

.dh__bottom {
  position: absolute;
  inset: auto var(--gutter) calc(4vh + 8px);
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: var(--space-4);
}

.dh__lockup {
  display: grid;
  gap: 0.6em;
}

.dh__title {
  font-size: clamp(24px, 4vw, 64px);
  font-weight: var(--fw-semibold);
  line-height: 0.9;
  letter-spacing: 0;
}

.dh__words {
  display: flex;
  flex-wrap: wrap;
  column-gap: 0.3em;
}

.dh__word {
  display: inline-flex;
  overflow: hidden;
  padding-bottom: 0.06em;
}

.dh__letter {
  display: inline-block;
}

.dh__aside {
  display: grid;
  justify-items: end;
  gap: var(--space-1);
  max-width: 40ch;
  text-align: right;
}

.dh__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 0 var(--space-4);
}

@media (max-width: 880px) {
  .dh__sides {
    display: none;
  }
  .dh__bottom {
    flex-direction: column;
    align-items: flex-start;
  }
  .dh__aside {
    justify-items: start;
    text-align: left;
  }
  .dh__actions {
    justify-content: flex-start;
  }
}
</style>
