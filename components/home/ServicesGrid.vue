<script setup>
const props = defineProps({
  headingLevel: { type: Number, default: 3 },
  limit: { type: Number, default: 0 },
})
const { services } = useContent()
const items = computed(() => (props.limit ? services.slice(0, props.limit) : services))
const grid = ref(null)
useReveal(grid, { selector: '.card' })
</script>

<template>
  <ul ref="grid" role="list" class="grid grid--3">
    <li v-for="s in items" :key="s.slug">
      <UiCard
        :to="`/services/${s.slug}`"
        :title="s.title"
        :summary="s.summary"
        :image="s.image"
        :image-alt="`Placeholder image for ${s.title.toLowerCase()}`"
        :image-width="1200"
        :image-height="900"
        :heading-level="headingLevel"
        cta="Learn more"
      />
    </li>
  </ul>
</template>
