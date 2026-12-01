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
  gap: var(--space-5) 20px;
  border-top: var(--border);
  counter-reset: none;
}

@media (min-width: 640px) {
  .steps {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1100px) {
  .steps {
    grid-template-columns: repeat(5, 1fr);
  }
}

.step {
  display: grid;
  align-content: start;
  gap: var(--space-1);
  padding-top: var(--space-3);
}

.step__num {
  font-family: var(--font-mono);
  font-size: var(--fs-12);
  color: var(--c-ink-soft);
}

.step .muted {
  font-family: var(--font-mono);
  font-size: var(--fs-12);
}

.section--blueprint .steps,
.is-dark .steps {
  border-top: var(--border-dark);
}

.section--blueprint .step__num,
.is-dark .step__num {
  color: var(--c-on-dark-muted);
}
</style>
