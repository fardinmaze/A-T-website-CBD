<script setup>
// Testimonials marked `placeholder: true` show a visible "Placeholder" tag so they are
// never mistaken for real reviews. Replace with genuine client quotes before launch.
const { testimonials } = useContent()
const grid = ref(null)
useReveal(grid, { selector: '.quote' })
</script>

<template>
  <ul ref="grid" class="quotes">
    <li v-for="t in testimonials" :key="t.id">
      <figure class="quote">
        <span v-if="t.placeholder" class="tag">Placeholder</span>
        <blockquote>
          <p>“ {{ t.quote }} ”</p>
        </blockquote>
        <figcaption class="t-mono">
          <span>{{ t.name }}</span>
          <span>{{ t.suburb }}</span>
        </figcaption>
      </figure>
    </li>
  </ul>
</template>

<style scoped>
.quotes {
  display: grid;
  gap: var(--space-8) 20px;
}

@media (min-width: 900px) {
  .quotes {
    grid-template-columns: repeat(3, 1fr);
  }
}

.quote {
  display: grid;
  justify-items: center;
  gap: var(--space-3);
  text-align: center;
}

.quote blockquote {
  font-family: var(--font-display);
  font-stretch: var(--stretch-ext);
  font-weight: var(--fw-semibold);
  font-size: clamp(16px, 1.35vw, 20px);
  line-height: 1.12;
  text-transform: uppercase;
  text-wrap: balance;
}

.quote figcaption {
  display: grid;
  gap: 3px;
  color: var(--c-ink-soft);
}
</style>
