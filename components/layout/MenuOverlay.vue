<script setup>
// Full-screen dark menu: contact row / logo / close, page links, then the services as wide
// photo cards. Keyboard: Tab cycles inside, Escape closes, focus returns to the Menu button.
// Closes on route change.
const props = defineProps({
  open: { type: Boolean, default: false },
})
const emit = defineEmits(['close'])

const { site, services } = useContent()
const route = useRoute()
const panel = ref(null)

function focusables() {
  return panel.value ? [...panel.value.querySelectorAll('a[href], button:not([disabled])')] : []
}

function onKeydown(e) {
  if (!props.open) return
  if (e.key === 'Escape') {
    e.preventDefault()
    emit('close')
    return
  }
  if (e.key !== 'Tab') return
  const items = focusables()
  if (!items.length) return
  const first = items[0]
  const last = items[items.length - 1]
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault()
    last.focus()
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault()
    first.focus()
  }
}

watch(
  () => props.open,
  (isOpen) => {
    document.documentElement.style.overflow = isOpen ? 'hidden' : ''
    if (isOpen) nextTick(() => panel.value?.querySelector('.menu__close')?.focus())
  },
)

watch(
  () => route.fullPath,
  () => {
    if (props.open) emit('close', { restoreFocus: false })
  },
)

onMounted(() => document.addEventListener('keydown', onKeydown))
onUnmounted(() => {
  document.removeEventListener('keydown', onKeydown)
  document.documentElement.style.overflow = ''
})
</script>

<template>
  <div
    id="site-menu"
    ref="panel"
    class="menu is-dark"
    role="dialog"
    aria-modal="true"
    aria-label="Menu"
    :hidden="!open"
  >
    <div class="menu__top t-cta">
      <a :href="`tel:${site.phoneHref}`" class="menu__phone">
        <span class="roll"
          ><span class="roll__in"
            ><span>{{ site.phone }}</span
            ><span aria-hidden="true">{{ site.phone }}</span></span
          ></span
        >
      </a>
      <NuxtLink to="/" class="menu__logo">
        <img
          src="/images/logo-placeholder.svg"
          :alt="`${site.name} home`"
          width="240"
          height="40"
        />
      </NuxtLink>
      <button type="button" class="menu__close" aria-label="Close menu" @click="emit('close')">
        <svg viewBox="0 0 15 15" aria-hidden="true">
          <path d="M1 1l13 13M14 1L1 14" stroke="currentColor" stroke-width="1.4" />
        </svg>
      </button>
    </div>

    <div class="menu__col">
      <nav class="menu__links t-cta" aria-label="Pages">
        <NuxtLink v-for="item in site.nav" :key="item.to" :to="item.to" class="menu__link">
          <span aria-hidden="true" class="menu__arrow">↗</span>
          <span class="roll"
            ><span class="roll__in"
              ><span>{{ item.label }}</span
              ><span aria-hidden="true">{{ item.label }}</span></span
            ></span
          >
        </NuxtLink>
        <NuxtLink :to="site.cta.to" class="menu__link">
          <span aria-hidden="true" class="menu__arrow">↗</span>
          <span class="roll"
            ><span class="roll__in"
              ><span>{{ site.cta.label }}</span
              ><span aria-hidden="true">{{ site.cta.label }}</span></span
            ></span
          >
        </NuxtLink>
      </nav>

      <nav class="menu__cards" aria-label="Services">
        <NuxtLink
          v-for="s in services"
          :key="s.slug"
          :to="`/services/${s.slug}`"
          class="menu__card"
        >
          <NuxtImg
            preset="photo"
            :src="s.image"
            alt=""
            width="1140"
            height="268"
            sizes="xs:88vw lg:1140px"
            loading="lazy"
          />
          <span class="menu__card-name">{{ s.title }}</span>
        </NuxtLink>
      </nav>
    </div>
  </div>
</template>

<style scoped>
.menu {
  position: fixed;
  inset: 0;
  z-index: 150;
  display: flex;
  flex-direction: column;
}

.menu[hidden] {
  display: none;
}

.menu__top {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  padding: 18px var(--gutter) 0;
}

.menu__logo img {
  width: auto;
  height: 28px;
  filter: invert(1);
}

.menu__close {
  justify-self: end;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  margin: -14px -14px -14px 0;
  color: inherit;
}

.menu__close svg {
  width: 15px;
  height: 15px;
}

.menu__col {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  width: min(64.5vw, 1140px);
  margin: 0 auto;
}

.menu__links {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 14px 24px;
  padding: 46px 0 26px;
}

.menu__link {
  display: inline-flex;
  align-items: center;
  gap: 0.6em;
  min-height: 44px;
}

.menu__link.router-link-active {
  text-decoration: underline;
  text-underline-offset: 4px;
}

.menu__arrow {
  font-size: var(--fs-11);
}

.menu__cards {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding-bottom: 44px;
  overflow-y: auto;
  scrollbar-width: none;
}

.menu__cards::-webkit-scrollbar {
  display: none;
}

.menu__card {
  position: relative;
  flex: none;
  aspect-ratio: 4.25;
  overflow: hidden;
  background: var(--c-photo);
}

.menu__card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.78;
  transition:
    transform var(--dur-zoom) var(--ease-out),
    opacity var(--dur-zoom) var(--ease-out);
}

.menu__card:hover img,
.menu__card:focus-visible img {
  transform: scale(1.05);
  opacity: 0.9;
}

.menu__card-name {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 var(--space-2);
  font-family: var(--font-display);
  font-stretch: var(--stretch-ext);
  font-weight: var(--fw-medium);
  font-size: clamp(18px, 2.5vw, 38px);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  text-align: center;
  line-height: 1;
  color: var(--c-white);
}

.menu__card:focus-visible {
  outline-offset: -4px;
}

@media (max-width: 1100px) {
  .menu__col {
    width: 88vw;
  }
}

@media (max-width: 600px) {
  .menu__links {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
    padding-top: 32px;
  }
  .menu__card {
    aspect-ratio: 3;
  }
}
</style>
