<script setup>
// Eyebrow + heading + optional intro. `level` keeps heading order correct per page.
defineProps({
  eyebrow: { type: String, default: '' },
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
    <p v-if="eyebrow" class="eyebrow">{{ eyebrow }}</p>
    <component :is="`h${level}`" :id="id" class="section-heading__title">{{ title }}</component>
    <p v-if="intro" class="lead">{{ intro }}</p>
    <div v-if="$slots.default" class="section-heading__extra"><slot /></div>
  </header>
</template>

<style scoped>
.section-heading {
  display: grid;
  gap: var(--space-2);
  max-width: 720px;
  margin-bottom: var(--space-6);
}

.section-heading--center {
  margin-inline: auto;
  text-align: center;
  justify-items: center;
}
</style>
