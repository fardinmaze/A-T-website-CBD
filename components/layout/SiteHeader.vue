<script setup>
// Fixed, transparent header: nav left / logo centre / CTA + Menu right.
// Text colour follows what is under it (see isDarkAt), so it reads over cream, charcoal and photos.
const { site } = useContent()
const menuOpen = ref(false)
const toggle = ref(null)

function closeMenu({ restoreFocus = true } = {}) {
  menuOpen.value = false
  if (restoreFocus) nextTick(() => toggle.value?.focus())
}

// Light or dark text, depending on what is under the header: photos and dark backgrounds get
// white text, cream gets ink. Reads the live background colour, so scrubbed colour changes
// (cream → charcoal) are followed too.
const onDark = ref(false)
const header = ref(null)
let raf

function isDarkAt(x, y) {
  const stack = document.elementsFromPoint(x, y)
  for (const el of stack) {
    if (header.value?.contains(el)) continue
    let node = el
    while (node && node !== document.documentElement) {
      if (node.dataset?.theme) return node.dataset.theme === 'dark'
      const tag = node.tagName
      if (tag === 'IMG' || tag === 'CANVAS' || tag === 'VIDEO' || tag === 'PICTURE') return true
      const bg = getComputedStyle(node).backgroundColor
      const m = bg.match(/rgba?\(([^)]+)\)/)
      if (m) {
        const [r, g, b, a = 1] = m[1]
          .split(/[ ,/]+/)
          .filter(Boolean)
          .map(Number)
        if (a > 0.5) return 0.2126 * r + 0.7152 * g + 0.0722 * b < 140
      }
      node = node.parentElement
    }
  }
  return false
}

function update() {
  cancelAnimationFrame(raf)
  raf = requestAnimationFrame(() => {
    onDark.value = isDarkAt(window.innerWidth / 2, 30)
  })
}

onMounted(() => {
  update()
  window.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', update)
  useNuxtApp().hook('page:finish', () => setTimeout(update, 60))
})

onUnmounted(() => {
  cancelAnimationFrame(raf)
  window.removeEventListener('scroll', update)
  window.removeEventListener('resize', update)
})
</script>

<template>
  <header ref="header" class="header t-cta" :class="{ 'is-on-dark': onDark }">
    <nav class="header__left" aria-label="Main">
      <ul class="header__nav">
        <li v-for="item in site.nav" :key="item.to">
          <NuxtLink :to="item.to" class="header__link">
            <span class="roll"
              ><span class="roll__in"
                ><span>{{ item.label }}</span
                ><span aria-hidden="true">{{ item.label }}</span></span
              ></span
            >
          </NuxtLink>
        </li>
      </ul>
      <a :href="`tel:${site.phoneHref}`" class="header__phone">
        <span class="roll"
          ><span class="roll__in"
            ><span>{{ site.phone }}</span
            ><span aria-hidden="true">{{ site.phone }}</span></span
          ></span
        >
      </a>
    </nav>

    <!-- TODO: swap logo-placeholder.svg for the client's original vector logo. Do not redesign or recolour it. -->
    <NuxtLink to="/" class="header__logo">
      <img src="/images/logo-placeholder.svg" :alt="`${site.name} home`" width="240" height="40" />
    </NuxtLink>

    <div class="header__right">
      <NuxtLink :to="site.cta.to" class="header__cta">
        <span class="roll"
          ><span class="roll__in"
            ><span>{{ site.cta.label }}</span
            ><span aria-hidden="true">{{ site.cta.label }}</span></span
          ></span
        >
      </NuxtLink>
      <button
        ref="toggle"
        type="button"
        class="header__toggle"
        aria-haspopup="dialog"
        aria-controls="site-menu"
        :aria-expanded="menuOpen ? 'true' : 'false'"
        @click="menuOpen = true"
      >
        <span class="roll"
          ><span class="roll__in"><span>Menu</span><span aria-hidden="true">Menu</span></span></span
        >
      </button>
    </div>
  </header>

  <LayoutMenuOverlay :open="menuOpen" @close="closeMenu" />
</template>

<style scoped>
.header {
  position: fixed;
  inset: 0 0 auto;
  z-index: 100;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  padding: 18px var(--gutter) 0;
  color: var(--c-ink);
  transition: color var(--dur-fast);
}

.header.is-on-dark {
  color: var(--c-white);
}

.header a,
.header button {
  color: inherit;
}

.header.is-on-dark :focus-visible {
  outline: var(--focus-ring-dark);
}

.header__left {
  display: flex;
  align-items: center;
}

.header__nav {
  display: flex;
  gap: 18px;
}

.header__phone {
  display: none;
}

.header__logo img {
  width: auto;
  height: 28px;
  transition: filter var(--dur-fast);
}

.is-on-dark .header__logo img {
  filter: invert(1);
}

.header__right {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 28px;
}

.header__link.router-link-active {
  text-decoration: underline;
  text-underline-offset: 4px;
  text-decoration-thickness: 1px;
}

@media (max-width: 1100px) {
  .header__nav {
    display: none;
  }
  .header__phone {
    display: inline-block;
  }
}

@media (max-width: 640px) {
  .header__phone,
  .header__cta {
    display: none;
  }
  .header__logo img {
    height: 24px;
  }
}
</style>
