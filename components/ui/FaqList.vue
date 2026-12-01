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
  gap: var(--space-3);
  min-height: 56px;
  padding: var(--space-2) 0;
  cursor: pointer;
  list-style: none;
  font-family: var(--font-sans);
  font-weight: var(--fw-black);
  font-size: var(--fs-13);
  text-transform: uppercase;
}

.faq__q::-webkit-details-marker {
  display: none;
}

.faq__q::after {
  content: '+';
  flex: none;
  font-family: var(--font-mono);
  font-weight: var(--fw-regular);
  font-size: var(--fs-16);
  transition: transform var(--dur-roll) var(--ease);
}

.faq__item[open] .faq__q::after {
  transform: rotate(45deg);
}

.faq__q:hover {
  opacity: 0.75;
}

.faq__a {
  max-width: 68ch;
  padding-bottom: var(--space-3);
  font-family: var(--font-mono);
  line-height: 1.8;
}
</style>
