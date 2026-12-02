<script setup>
// "Your design" list and the hand-off actions: quote request, copy link, reset.
const props = defineProps({
  rows: { type: Array, required: true }, // [{ id, label, material }]
  design: { type: String, required: true },
  isDefault: { type: Boolean, default: true },
  focus: { type: String, default: '' }, // highlighted surface; other rows fade
})
const emit = defineEmits(['reset', 'copy'])

const { site } = useContent()
const quoteTo = computed(() => ({ path: site.cta.to, query: { design: props.design } }))
</script>

<template>
  <section class="summary" aria-labelledby="summary-title">
    <h2 id="summary-title" class="summary__title t-cta">Your design</h2>
    <dl class="summary__list">
      <div
        v-for="r in rows"
        :key="r.id"
        class="summary__row"
        :class="{ 'is-dim': focus && focus !== r.id, 'is-focus': focus === r.id }"
      >
        <dt>
          <span
            class="summary__chip"
            :style="{ backgroundColor: r.material?.hex }"
            aria-hidden="true"
          ></span>
          {{ r.label }}
        </dt>
        <dd>{{ r.material?.name }}</dd>
      </div>
    </dl>

    <div class="summary__actions">
      <UiBaseButton :to="quoteTo" variant="solid" block
        >Request a quote with this design</UiBaseButton
      >
      <div class="summary__secondary">
        <button type="button" class="summary__link t-cta" @click="emit('copy')">Copy link</button>
        <button
          type="button"
          class="summary__link t-cta"
          :disabled="isDefault"
          @click="emit('reset')"
        >
          Reset
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.summary {
  display: grid;
  gap: var(--space-2);
  padding: var(--space-3);
  border: var(--border);
}

.summary__title {
  font-size: var(--fs-12);
  letter-spacing: 0.08em;
}

.summary__row {
  display: flex;
  justify-content: space-between;
  gap: var(--space-2);
  padding: var(--space-1) 0;
  font-size: var(--fs-13);
  border-bottom: var(--border);
}

.summary__row {
  transition: opacity 260ms var(--ease-out);
}

.summary__row.is-dim {
  opacity: 0.35;
}

.summary__row.is-focus dd {
  color: var(--c-ink);
  font-weight: var(--fw-medium);
}

@media (prefers-reduced-motion: reduce) {
  .summary__row {
    transition: none;
  }
}

.summary__row dt {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  font-weight: var(--fw-medium);
}

.summary__row dd {
  margin: 0;
  text-align: right;
  color: var(--c-ink-muted);
}

.summary__chip {
  width: 16px;
  height: 16px;
  border: var(--border);
}

.summary__actions {
  display: grid;
  gap: var(--space-1);
  margin-top: var(--space-1);
}

.summary__secondary {
  display: flex;
  justify-content: space-between;
}

.summary__link {
  min-height: 44px;
  padding: 0 var(--space-1);
  text-decoration: underline;
  text-underline-offset: 4px;
}

.summary__link:disabled {
  cursor: default;
  text-decoration: none;
  opacity: 0.4;
}

.summary__link:focus-visible {
  outline: var(--focus-ring);
  outline-offset: var(--focus-offset);
}
</style>
