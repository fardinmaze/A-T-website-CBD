<script setup>
defineProps({
  items: { type: Array, required: true }, // [{ name, to }]
})
</script>

<template>
  <nav class="breadcrumb" aria-label="Breadcrumb">
    <ol>
      <li v-for="(item, i) in items" :key="item.to">
        <NuxtLink v-if="i < items.length - 1" :to="item.to">{{ item.name }}</NuxtLink>
        <span v-else aria-current="page">{{ item.name }}</span>
      </li>
    </ol>
  </nav>
</template>
