<script setup>
// The 5-step process from site.json. headingLevel keeps heading order correct per page.
defineProps({
  headingLevel: { type: Number, default: 3 },
})
const { site } = useContent()
const list = ref(null)
useReveal(list, { selector: '.step' })
</script>

<template>
  <ol ref="list" role="list" class="steps">
    <li v-for="(step, i) in site.processSteps" :key="step.title" class="step">
      <span class="step__num" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
      <component :is="`h${headingLevel}`" class="step__title">
        <span class="visually-hidden">Step {{ i + 1 }}: </span>{{ step.title }}
      </component>
      <p class="muted">{{ step.text }}</p>
    </li>
  </ol>
</template>

<style scoped>
.steps {
  display: grid;
  gap: var(--space-3);
  counter-reset: none;
}

.step {
  display: grid;
  gap: var(--space-1);
  align-content: start;
  padding-top: var(--space-2);
  border-top: 1px solid var(--c-accent);
}

.step__num {
  font-size: var(--fs-14);
  font-weight: var(--fw-semibold);
  color: var(--c-accent);
  letter-spacing: 0.08em;
}

.step__title {
  font-size: var(--fs-18);
}

@media (min-width: 768px) {
  .steps {
    grid-template-columns: repeat(2, 1fr);
    column-gap: var(--space-4);
  }
}

@media (min-width: 1024px) {
  .steps {
    grid-template-columns: repeat(5, 1fr);
    gap: var(--space-3);
  }
}
</style>
