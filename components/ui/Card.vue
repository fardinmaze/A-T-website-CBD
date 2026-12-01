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
        sizes="xs:100vw md:50vw lg:480px"
      />
    </div>
    <div class="card__cap">
      <component :is="`h${headingLevel}`" class="card__title">
        <NuxtLink :to="to" class="card__link">{{ title }}</NuxtLink>
      </component>
      <p v-if="meta.length" class="card__meta t-mono">
        <template v-for="(m, i) in meta" :key="m"
          ><span v-if="i" aria-hidden="true"> · </span><span>{{ m }}</span></template
        >
        <span aria-hidden="true"> +</span>
      </p>
    </div>
    <p v-if="summary" class="card__summary t-mono">{{ summary }}</p>
    <p v-if="cta" class="card__cta t-cta" aria-hidden="true">
      <span class="roll"
        ><span class="roll__in"
          ><span>+ {{ cta }} +</span><span>+ {{ cta }} +</span></span
        ></span
      >
    </p>
  </article>
</template>

<style scoped>
.card {
  position: relative;
  display: grid;
  align-content: start;
  gap: 10px;
}

.card__media {
  overflow: hidden;
  background: var(--c-photo);
}

.card__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--dur-zoom) var(--ease-out);
}

.card:hover .card__media img,
.card:focus-within .card__media img {
  transform: scale(1.05);
}

.card__cap {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: var(--space-2);
}

.card__title {
  font-size: var(--fs-12);
}

/* The whole card is clickable through the title link. */
.card__link::after {
  content: '';
  position: absolute;
  inset: 0;
}

.card__link:focus-visible {
  outline: none;
}

.card:focus-within {
  outline: var(--focus-ring);
  outline-offset: 6px;
}

.card__meta {
  flex: none;
  color: var(--c-ink-soft);
  white-space: nowrap;
}

.card__summary {
  max-width: 52ch;
  color: var(--c-ink-muted);
}

.card:hover .card__cta .roll__in {
  transform: translateY(-50%);
}
</style>
