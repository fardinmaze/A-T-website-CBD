<script setup>
// Eyebrow + heading + optional intro. `level` keeps heading order correct per page.
defineProps({
  eyebrow: { type: String, default: '' },
  index: { type: String, default: '' }, // blueprint sheet number, e.g. '01'
  title: { type: String, required: true },
  intro: { type: String, default: '' },
  level: { type: Number, default: 2 },
  id: { type: String, default: undefined },
  align: { type: String, default: 'start' }, // start | center
})

const el = ref(null)
useReveal(el)
</script>

<template>
  <header ref="el" :class="['section-heading', `section-heading--${align}`]">
    <p v-if="eyebrow" class="eyebrow">
      <span v-if="index" class="eyebrow__index">{{ index }}</span>
      <span v-if="index" aria-hidden="true">/</span>
      {{ eyebrow }}
    </p>
    <component :is="`h${level}`" :id="id" class="section-heading__title">{{ title }}</component>
    <p v-if="intro" class="lead">{{ intro }}</p>
    <div v-if="$slots.default" class="section-heading__extra"><slot /></div>
  </header>
</template>

<style scoped>
.section-heading {
  display: grid;
  gap: 12px;
  max-width: 760px;
  margin-bottom: var(--space-8);
}

.section-heading .lead {
  margin-top: var(--space-1);
}

/* Centred, generous block, like a chapter opener. */
.section-heading--center {
  min-height: 40vh;
  align-content: center;
  margin-inline: auto;
  text-align: center;
  justify-items: center;
}
</style>
