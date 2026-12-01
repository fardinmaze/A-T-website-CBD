<script setup>
// First-visit loader: the logo fills bottom-to-top while a counter runs to 100%, then a small
// frame of the kitchen grows from the centre to fill the screen and the page is revealed.
//
// Shown once per browser session. A head script (nuxt.config.js) adds `html.intro` before
// first paint when it should run, so it never flashes on later visits. Without JS, or with
// reduced motion, the class is never added and the loader stays display:none.
const { site, kitchenHero } = useContent()
const root = ref(null)
const pct = ref(0)
let tl

const poster = `${kitchenHero.frames.base}${kitchenHero.frames.desktop.folder}/frame-000.webp`

function finish() {
  document.documentElement.classList.remove('intro')
  try {
    sessionStorage.setItem('at-intro', '1')
  } catch {
    /* private mode: show again next time, harmless */
  }
  window.dispatchEvent(new CustomEvent('intro:done'))
}

onMounted(() => {
  const html = document.documentElement
  const { $gsap: gsap } = useNuxtApp()
  if (!html.classList.contains('intro')) return
  if (!gsap || !root.value) return finish()

  const count = { v: 0 }
  const fill = root.value.querySelector('.loader__fill')
  tl = gsap
    .timeline({ onComplete: finish })
    .to(count, {
      v: 100,
      duration: 2.4,
      ease: 'power2.inOut',
      onUpdate() {
        pct.value = Math.round(count.v)
        gsap.set(fill, { clipPath: `inset(${100 - count.v}% 0 0 0)` })
      },
    })
    .to('.loader__pct', { opacity: 0, duration: 0.25 }, '+=.15')
    .to('.loader__wrap', { y: -28, duration: 0.45, ease: 'power3.inOut' }, '<')
    .fromTo(
      '.loader__thumb',
      { xPercent: -50, yPercent: -50, scale: 0.09, opacity: 1, visibility: 'visible' },
      {
        xPercent: -50,
        yPercent: -50,
        scale: 1,
        duration: 0.55,
        ease: 'power4.inOut',
        immediateRender: false,
      },
      '-=.1',
    )
    .to('.loader__wrap', { opacity: 0, duration: 0.2 }, '-=.25')
    .to(root.value, { opacity: 0, duration: 0.35, ease: 'power1.out' })
})

onUnmounted(() => tl?.kill())
</script>

<template>
  <div ref="root" class="loader is-dark" aria-hidden="true">
    <div class="loader__thumb">
      <img :src="poster" alt="" width="1920" height="1080" />
    </div>
    <div class="loader__wrap">
      <div class="loader__logo">
        <img
          class="loader__base"
          src="/images/logo-placeholder.svg"
          alt=""
          width="240"
          height="40"
        />
        <img
          class="loader__fill"
          src="/images/logo-placeholder.svg"
          alt=""
          width="240"
          height="40"
        />
      </div>
      <p class="loader__pct t-mono">{{ pct }}%</p>
      <p class="visually-hidden">Loading {{ site.name }}</p>
    </div>
  </div>
</template>

<style scoped>
.loader {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: none;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}

.loader__wrap {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.loader__logo {
  position: relative;
  width: 264px;
  height: 44px;
}

.loader__logo img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  filter: invert(1);
}

.loader__base {
  opacity: 0.18;
}

.loader__fill {
  clip-path: inset(100% 0 0 0);
}

.loader__pct {
  color: var(--c-cream);
}

.loader__thumb {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background: var(--c-photo);
  opacity: 0;
  visibility: hidden;
  transform: translate(-50%, -50%) scale(0);
}

.loader__thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>

<!-- Unscoped on purpose: `:global(html.intro) .loader` inside a scoped block compiles to just
     `html.intro`, which turned <html> into a flex container and stretched the page to 4780px. -->
<style>
html.intro .loader {
  display: flex;
  pointer-events: auto;
}

html.intro {
  overflow: hidden;
}
</style>
