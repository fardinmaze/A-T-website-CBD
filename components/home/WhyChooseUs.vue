<script setup>
const { site } = useContent()
const grid = ref(null)
useReveal(grid, { selector: '.reason' })
</script>

<template>
  <ul ref="grid" class="reasons">
    <li v-for="(r, i) in site.whyChooseUs" :key="r.title" class="reason">
      <span class="reason__num t-mono" aria-hidden="true">{{
        String(i + 1).padStart(2, '0')
      }}</span>
      <h3 class="reason__title">{{ r.title }}</h3>
      <p class="reason__text t-mono">{{ r.text }}</p>
    </li>
  </ul>
</template>

<style scoped>
.reasons {
  display: grid;
  gap: var(--space-5) 20px;
  border-top: var(--border);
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
  display: grid;
  align-content: start;
  gap: var(--space-1);
  padding-top: var(--space-3);
}

.reason__num {
  color: var(--c-ink-soft);
}

.reason__text {
  max-width: 40ch;
  color: var(--c-ink-muted);
}
</style>
