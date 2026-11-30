<script setup>
// Testimonials marked `placeholder: true` show a visible "Placeholder" tag so they are
// never mistaken for real reviews. Replace with genuine client quotes before launch.
const { testimonials } = useContent()
const grid = ref(null)
useReveal(grid, { selector: '.quote' })
</script>

<template>
  <ul ref="grid" role="list" class="grid grid--3">
    <li v-for="t in testimonials" :key="t.id">
      <figure class="quote">
        <span v-if="t.placeholder" class="tag">Placeholder</span>
        <blockquote>
          <p>{{ t.quote }}</p>
        </blockquote>
        <figcaption>
          <strong>{{ t.name }}</strong>
          <span class="muted">{{ t.suburb }}</span>
        </figcaption>
      </figure>
    </li>
  </ul>
</template>

<style scoped>
.quote {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-2);
  height: 100%;
  padding: var(--space-4) var(--space-3);
  background: var(--c-surface);
  border: var(--border);
  border-radius: var(--radius);
}

blockquote {
  font-size: var(--fs-18);
  flex: 1;
}

figcaption {
  display: grid;
  font-size: var(--fs-14);
  padding-top: var(--space-2);
  border-top: var(--border);
  width: 100%;
}
</style>
