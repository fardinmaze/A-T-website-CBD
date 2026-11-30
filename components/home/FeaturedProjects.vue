<script setup>
// Project card grid. Defaults to the 3 featured projects; pass `projects` to show any list.
const props = defineProps({
  projects: { type: Array, default: null },
  headingLevel: { type: Number, default: 3 },
})
const { featuredProjects } = useContent()
const items = computed(() => props.projects || featuredProjects(3))
const label = (s) => s.charAt(0).toUpperCase() + s.slice(1)
const grid = ref(null)
useReveal(grid, { selector: '.card' })
</script>

<template>
  <ul ref="grid" role="list" class="grid grid--3">
    <li v-for="p in items" :key="p.slug">
      <UiCard
        :to="`/projects/${p.slug}`"
        :title="p.title"
        :summary="p.summary"
        :image="p.images[0]"
        :image-alt="`Placeholder photo of the ${p.title}`"
        :image-width="1200"
        :image-height="800"
        :meta="[label(p.type), label(p.style), p.suburb]"
        :heading-level="headingLevel"
      />
    </li>
  </ul>
</template>
