<script setup>
const { site } = useContent()
const grid = ref(null)
useReveal(grid, { selector: '.reason' })

// Subtle line icons shown large behind each card's text (same order as site.whyChooseUs).
const icons = [
  // clock: established
  [
    'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z',
    'M12 7v5l3 2',
  ],
  // people: one-to-one service
  [
    'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2',
    'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
    'M22 21v-2a4 4 0 0 0-3-3.87',
    'M16 3.13a4 4 0 0 1 0 7.75',
  ],
  // shield with tick: honest advice
  ['M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z', 'm9 12 2 2 4-4'],
  // hammer: made in-house
  [
    'm15 12-8.373 8.373a1 1 0 1 1-3-3L12 9',
    'm18 15 4-4',
    'm21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172V7l-2.26-2.26a6 6 0 0 0-4.202-1.756L9 2.96l.92.82A6.18 6.18 0 0 1 12 8.4V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5',
  ],
]
</script>

<template>
  <ul ref="grid" class="reasons">
    <li v-for="(r, i) in site.whyChooseUs" :key="r.title" class="reason">
      <svg
        class="reason__icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="0.9"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        <path v-for="d in icons[i % icons.length]" :key="d" :d="d" />
      </svg>
      <span class="reason__num t-mono" aria-hidden="true">{{
        String(i + 1).padStart(2, '0')
      }}</span>
      <h3 class="reason__title">{{ r.title }}</h3>
      <p class="reason__text">{{ r.text }}</p>
    </li>
  </ul>
</template>

<style scoped>
.reasons {
  display: grid;
  gap: 20px;
}

@media (min-width: 640px) {
  .reasons {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1100px) {
  .reasons {
    grid-template-columns: repeat(4, 1fr);
  }
}

.reason {
  position: relative;
  isolation: isolate;
  display: grid;
  align-content: start;
  gap: var(--space-1);
  min-height: 280px;
  padding: var(--space-4) var(--space-3);
  overflow: hidden;
  background: var(--c-cream-deep);
  border: var(--border);
}

/* Large, low-contrast icon sitting behind the text. */
.reason__icon {
  position: absolute;
  right: -18px;
  bottom: -22px;
  z-index: -1;
  width: 190px;
  height: 190px;
  color: var(--c-ink);
  opacity: 0.075;
  pointer-events: none;
}

.reason__num {
  color: var(--c-ink-soft);
}

.reason__title {
  font-size: var(--fs-18);
}

.reason__text {
  max-width: 40ch;
  font-size: var(--fs-16);
  line-height: 1.55;
  color: var(--c-ink);
}
</style>
