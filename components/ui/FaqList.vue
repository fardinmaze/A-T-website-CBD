<script setup>
// Native <details>/<summary>: keyboard accessible and fully readable without JS.
defineProps({
  items: { type: Array, required: true }, // [{ question, answer }]
})
</script>

<template>
  <div class="faq">
    <details v-for="item in items" :key="item.question" class="faq__item">
      <summary class="faq__q">{{ item.question }}</summary>
      <p class="faq__a muted">{{ item.answer }}</p>
    </details>
  </div>
</template>

<style scoped>
.faq {
  border-top: var(--border);
}

.faq__item {
  border-bottom: var(--border);
}

.faq__q {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-2);
  min-height: 56px;
  padding: var(--space-2) 0;
  font-weight: var(--fw-semibold);
  font-size: var(--fs-18);
  cursor: pointer;
  list-style: none;
}

.faq__q::-webkit-details-marker {
  display: none;
}

.faq__q::after {
  content: '+';
  flex-shrink: 0;
  font-size: var(--fs-24);
  font-weight: var(--fw-regular);
  color: var(--c-accent);
  line-height: 1;
}

.faq__item[open] .faq__q::after {
  content: '\2212';
}

.faq__q:hover {
  color: var(--c-accent);
}

.faq__a {
  padding-bottom: var(--space-3);
  max-width: 68ch;
}
</style>
