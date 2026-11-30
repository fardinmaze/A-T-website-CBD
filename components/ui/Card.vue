<script setup>
// Linked content card. The whole card is clickable via the title link's ::after.
defineProps({
  to: { type: String, required: true },
  title: { type: String, required: true },
  summary: { type: String, default: '' },
  image: { type: String, default: '' },
  imageAlt: { type: String, default: '' },
  imageWidth: { type: Number, default: 1200 },
  imageHeight: { type: Number, default: 900 },
  meta: { type: Array, default: () => [] },
  headingLevel: { type: Number, default: 3 },
  cta: { type: String, default: '' },
})
</script>

<template>
  <article class="card">
    <div
      v-if="image"
      class="card__media"
      :style="{ aspectRatio: `${imageWidth} / ${imageHeight}` }"
    >
      <NuxtImg
        preset="photo"
        :src="image"
        :alt="imageAlt"
        :width="imageWidth"
        :height="imageHeight"
        loading="lazy"
        sizes="xs:100vw md:50vw lg:400px"
      />
    </div>
    <div class="card__body">
      <ul v-if="meta.length" class="card__meta" role="list">
        <li v-for="m in meta" :key="m" class="tag">{{ m }}</li>
      </ul>
      <component :is="`h${headingLevel}`" class="card__title">
        <NuxtLink :to="to" class="card__link">{{ title }}</NuxtLink>
      </component>
      <p v-if="summary" class="card__summary">{{ summary }}</p>
      <p v-if="cta" class="card__cta" aria-hidden="true">{{ cta }} &rarr;</p>
    </div>
  </article>
</template>

<style scoped>
.card {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--c-surface);
  border: var(--border);
  border-radius: var(--radius);
  overflow: hidden;
  transition: border-color var(--dur-fast) var(--ease);
}

.card:hover,
.card:focus-within {
  border-color: var(--c-accent);
}

.card__media {
  background: var(--c-surface-warm);
  border-bottom: var(--border);
}

.card__media {
  overflow: hidden;
}

.card__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 700ms var(--ease);
}

@media (prefers-reduced-motion: no-preference) {
  .card:hover .card__media img,
  .card:focus-within .card__media img {
    transform: scale(1.04);
  }
}

.card__body {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  padding: var(--space-3);
  flex: 1;
}

.card__meta {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-1);
  margin-bottom: var(--space-1);
}

.card__title {
  font-size: var(--fs-24);
}

.card__link {
  color: var(--c-ink);
  text-decoration: none;
}

.card__link::after {
  content: '';
  position: absolute;
  inset: 0;
}

.card__link:focus-visible {
  outline: none;
}

.card:has(.card__link:focus-visible) {
  outline: var(--focus-ring);
  outline-offset: var(--focus-offset);
}

.card__summary {
  color: var(--c-ink-muted);
}

.card__cta {
  margin-top: auto;
  padding-top: var(--space-2);
  font-weight: var(--fw-semibold);
  color: var(--c-accent);
}
</style>
