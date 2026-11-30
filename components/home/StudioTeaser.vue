<script setup>
const el = ref(null)
useReveal(el)
</script>

<template>
  <div ref="el" class="teaser">
    <div class="teaser__text">
      <p class="eyebrow">Design Studio</p>
      <h2 class="teaser__title">Try colours and finishes before you book</h2>
      <p class="muted">
        Swap cabinet colours, benchtops, splashbacks and handles on a sample island kitchen, then
        send your favourite combination with your consultation request.
      </p>
      <UiBaseButton to="/design-studio" variant="secondary">Open the Design Studio</UiBaseButton>
    </div>
    <div class="bp-corners">
      <div class="teaser__media parallax-frame">
        <NuxtImg
          data-speed="auto"
          preset="photo"
          src="/images/photos/kitchen-black-white-island.jpg"
          alt="Island kitchen with black overheads, a white island and timber stools, the kind of layout you can try in the Design Studio"
          width="1200"
          height="900"
          loading="lazy"
          sizes="xs:100vw lg:600px"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.teaser {
  display: grid;
  gap: var(--space-4);
  padding: var(--space-3);
  background: var(--c-surface);
  border: var(--border);
  border-radius: var(--radius);
}

.teaser__text {
  display: grid;
  gap: var(--space-2);
  align-content: center;
  justify-items: start;
}

.teaser__title {
  font-size: var(--fs-32);
}

.teaser__media {
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: var(--radius-sm);
  background: var(--c-surface-warm);
}

.teaser__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

@media (min-width: 768px) {
  .teaser {
    grid-template-columns: 1fr 1fr;
    padding: var(--space-5);
    gap: var(--space-6);
  }
}
</style>
