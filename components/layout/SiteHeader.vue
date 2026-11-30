<script setup>
const { site } = useContent()
const menuOpen = ref(false)
const toggle = ref(null)

function closeMenu({ restoreFocus = true } = {}) {
  menuOpen.value = false
  if (restoreFocus) nextTick(() => toggle.value?.focus())
}
</script>

<template>
  <header class="header">
    <div class="container header__inner">
      <!-- TODO: swap logo-placeholder.svg for the client's original vector logo. Do not redesign or recolour it. -->
      <NuxtLink to="/" class="header__logo">
        <img
          src="/images/logo-placeholder.svg"
          :alt="`${site.name} home`"
          width="160"
          height="48"
        />
      </NuxtLink>

      <nav class="header__nav" aria-label="Main">
        <ul role="list">
          <li v-for="item in site.nav" :key="item.to">
            <NuxtLink :to="item.to" class="header__link">{{ item.label }}</NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="header__actions">
        <a :href="`tel:${site.phoneHref}`" class="header__phone">{{ site.phone }}</a>
        <UiBaseButton :to="site.cta.to" class="header__cta">{{ site.cta.label }}</UiBaseButton>
        <button
          ref="toggle"
          type="button"
          class="header__toggle"
          aria-controls="mobile-nav"
          :aria-expanded="menuOpen ? 'true' : 'false'"
          @click="menuOpen = !menuOpen"
        >
          <span class="header__toggle-bars" aria-hidden="true"></span>
          <span>{{ menuOpen ? 'Close' : 'Menu' }}</span>
        </button>
      </div>
    </div>

    <LayoutMobileNav :open="menuOpen" @close="closeMenu" />
  </header>
</template>

<style scoped>
.header {
  /* Fixed (not sticky) so it stays put outside the ScrollSmoother wrapper. */
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 50;
  border-bottom: var(--border);
}

/* Frosted background on a pseudo-layer: backdrop-filter on .header itself would make it the
   containing block for the fixed mobile menu panel and squash it to the header's height. */
.header::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: var(--c-header);
  backdrop-filter: blur(8px);
}

.header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  min-height: var(--header-height);
}

/* Clear space around the logo: at least a quarter of its height on every side. */
.header__logo {
  display: block;
  flex-shrink: 0;
  padding: var(--space-1) 0;
}

.header__logo img {
  width: 128px;
  height: auto;
}

.header__nav {
  display: none;
}

.header__nav ul {
  display: flex;
  gap: var(--space-half);
}

.header__link {
  display: block;
  padding: var(--space-1) var(--space-2);
  color: var(--c-ink);
  text-decoration: none;
  border-radius: var(--radius-sm);
}

.header__link:hover {
  background: var(--c-accent-soft);
}

.header__link.router-link-active {
  color: var(--c-accent);
  font-weight: var(--fw-semibold);
  background: var(--c-accent-soft);
}

.header__actions {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.header__phone,
.header__cta {
  display: none;
}

.header__phone {
  color: var(--c-ink);
  font-weight: var(--fw-semibold);
  text-decoration: none;
  white-space: nowrap;
}

.header__toggle {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  min-height: 44px;
  padding: 0 var(--space-2);
  background: var(--c-surface);
  border: var(--border);
  border-radius: var(--radius-sm);
  font-weight: var(--fw-semibold);
}

.header__toggle:hover {
  background: var(--c-accent-soft);
}

.header__toggle-bars,
.header__toggle-bars::before,
.header__toggle-bars::after {
  display: block;
  width: 18px;
  height: 2px;
  background: currentColor;
}

.header__toggle-bars {
  position: relative;
}

.header__toggle-bars::before,
.header__toggle-bars::after {
  content: '';
  position: absolute;
  left: 0;
}

.header__toggle-bars::before {
  top: -6px;
}

.header__toggle-bars::after {
  top: 6px;
}

@media (min-width: 768px) {
  .header__logo img {
    width: 160px;
  }
  .header__cta {
    display: inline-flex;
  }
}

@media (min-width: 1024px) {
  .header__nav {
    display: block;
  }
  .header__toggle {
    display: none;
  }
}

@media (min-width: 1280px) {
  .header__phone {
    display: inline;
  }
}
</style>
