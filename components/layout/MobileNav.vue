<script setup>
// Mobile navigation panel. Keyboard: Tab cycles inside the panel, Escape closes,
// focus returns to the Menu button. Closes automatically on route change.
import { pauseSmoothScroll } from '~/composables/useSmoothScroll'
const props = defineProps({
  open: { type: Boolean, default: false },
})
const emit = defineEmits(['close'])

const { site } = useContent()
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
    pauseSmoothScroll(isOpen)
    if (isOpen) nextTick(() => focusables()[0]?.focus())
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
  pauseSmoothScroll(false)
})
</script>

<template>
  <div id="mobile-nav" ref="panel" class="mobile-nav" :hidden="!open">
    <nav aria-label="Mobile">
      <ul role="list" class="mobile-nav__list">
        <li v-for="item in site.nav" :key="item.to">
          <NuxtLink :to="item.to" class="mobile-nav__link">{{ item.label }}</NuxtLink>
        </li>
      </ul>
    </nav>
    <div class="mobile-nav__footer">
      <UiBaseButton :to="site.cta.to" block size="lg">{{ site.cta.label }}</UiBaseButton>
      <UiBaseButton :href="`tel:${site.phoneHref}`" variant="secondary" block size="lg">
        Call {{ site.phone }}
      </UiBaseButton>
      <button type="button" class="mobile-nav__close" @click="emit('close')">Close menu</button>
    </div>
  </div>
</template>

<style scoped>
.mobile-nav {
  position: fixed;
  inset: var(--header-height) 0 0 0;
  z-index: 49;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--space-4);
  padding: var(--space-3) var(--gutter) var(--space-4);
  background: var(--c-surface);
  overflow-y: auto;
}

.mobile-nav[hidden] {
  display: none;
}

.mobile-nav__list {
  display: grid;
}

.mobile-nav__link {
  display: block;
  padding: var(--space-2) 0;
  font-size: var(--fs-24);
  font-weight: var(--fw-semibold);
  color: var(--c-ink);
  text-decoration: none;
  border-bottom: var(--border);
}

.mobile-nav__link.router-link-active {
  color: var(--c-accent);
}

.mobile-nav__footer {
  display: grid;
  gap: var(--space-2);
}

.mobile-nav__close {
  min-height: 44px;
  background: none;
  border: none;
  color: var(--c-accent);
  font-weight: var(--fw-semibold);
  text-decoration: underline;
}

@media (min-width: 1024px) {
  .mobile-nav {
    display: none;
  }
}
</style>
