<script setup>
// A&T Cabinet Maker teaser: a text card and a photo card that overlap by 42% of a card's width
// (the photo card sits on top; the text keeps clear of the overlap). Stacks on small screens.
const el = ref(null)
useReveal(el)
</script>

<template>
  <div ref="el" class="teaser">
    <div class="teaser__text">
      <div class="teaser__copy">
        <p class="eyebrow">A&amp;T Cabinet Maker</p>
        <h2 class="teaser__title">Try colours and finishes before you book</h2>
        <p class="muted">
          Swap cabinet colours, benchtops, splashbacks and handles on a sample island kitchen, then
          send your favourite combination with your consultation request.
        </p>
        <UiBaseButton to="/design-studio" variant="secondary"
          >Open the A&amp;T Cabinet Maker</UiBaseButton
        >
      </div>
    </div>
    <div class="teaser__media parallax-frame">
      <NuxtImg
        data-speed="auto"
        preset="photo"
        src="/images/photos/kitchen-black-white-island.jpg"
        alt="Island kitchen with black overheads, a white island and timber stools, the kind of layout you can try in the A&T Cabinet Maker"
        width="1200"
        height="900"
        loading="lazy"
        sizes="xs:100vw lg:760px"
      />
    </div>
  </div>
</template>

<style scoped>
.teaser {
  display: grid;
  gap: var(--space-2);
}

.teaser__text {
  padding: var(--space-4) var(--space-3);
  background: var(--c-surface);
  border: var(--border);
  border-radius: var(--radius);
}

.teaser__copy {
  display: grid;
  gap: var(--space-2);
  align-content: center;
  justify-items: start;
}

.teaser__title {
  font-size: var(--fs-heading);
}

.teaser__media {
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: var(--radius-sm);
  background: var(--c-surface-warm);
  border: var(--border);
}

.teaser__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Two cards of 63.3% width overlap by 42% of a card (0.42 × 63.3% = 26.6% of the row). */
@media (min-width: 768px) {
  .teaser {
    display: flex;
    align-items: center;
    gap: 0;
  }

  .teaser__text {
    position: relative;
    z-index: 1;
    flex: 0 0 63.3%;
    padding: var(--space-6) calc(26.6% + var(--space-4)) var(--space-6) var(--space-5);
  }

  .teaser__media {
    position: relative;
    z-index: 2;
    flex: 0 0 63.3%;
    margin-left: -26.6%;
    box-shadow: 0 24px 60px rgb(36 36 36 / 0.18);
  }
}
</style>
