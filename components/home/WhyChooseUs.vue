<script setup>
const { site } = useContent()
const grid = ref(null)
useReveal(grid, { selector: '.reason' })
</script>

<template>
  <ul ref="grid" role="list" class="reasons">
    <li v-for="r in site.whyChooseUs" :key="r.title" class="reason">
      <h3 class="reason__title">{{ r.title }}</h3>
      <p class="muted">{{ r.text }}</p>
    </li>
  </ul>
</template>

<style scoped>
.reasons {
  display: grid;
  gap: var(--space-3);
}

.reason {
  display: grid;
  gap: var(--space-1);
  align-content: start;
  padding: var(--space-3);
  background: var(--c-surface);
  border: var(--border);
  border-radius: var(--radius);
}

.reason__title {
  font-size: var(--fs-18);
}

@media (min-width: 768px) {
  .reasons {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .reasons {
    grid-template-columns: repeat(4, 1fr);
    gap: var(--space-4);
  }
}
</style>
