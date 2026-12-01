<script setup>
// Filter groups rendered as links that set query params (?type=kitchen&style=modern),
// so filters are shareable, work with back/forward, and degrade to plain links.
const props = defineProps({
  // [{ key: 'type', label: 'Type', options: ['kitchen', ...] }]
  groups: { type: Array, required: true },
  resultCount: { type: Number, default: null },
})

const route = useRoute()
const query = useHydratedQuery()

function linkFor(key, value) {
  const next = { ...query.value }
  if (value === null || next[key] === value) delete next[key]
  else next[key] = value
  return { path: route.path, query: next }
}

const isActive = (key, value) => (value === null ? !query.value[key] : query.value[key] === value)

const hasFilters = computed(() => props.groups.some((g) => query.value[g.key]))

const label = (s) => s.charAt(0).toUpperCase() + s.slice(1)
</script>

<template>
  <div class="filter-bar">
    <div v-for="group in groups" :key="group.key" class="filter-bar__group">
      <p :id="`filter-${group.key}`" class="filter-bar__label">{{ group.label }}</p>
      <ul role="list" class="filter-bar__options" :aria-labelledby="`filter-${group.key}`">
        <li>
          <NuxtLink
            :to="linkFor(group.key, null)"
            class="chip"
            :aria-current="isActive(group.key, null) ? 'true' : undefined"
            >All</NuxtLink
          >
        </li>
        <li v-for="opt in group.options" :key="opt">
          <NuxtLink
            :to="linkFor(group.key, opt)"
            class="chip"
            :aria-current="isActive(group.key, opt) ? 'true' : undefined"
            >{{ label(opt) }}</NuxtLink
          >
        </li>
      </ul>
    </div>

    <div class="filter-bar__status">
      <p v-if="resultCount !== null" aria-live="polite">
        Showing {{ resultCount }} {{ resultCount === 1 ? 'project' : 'projects' }}
      </p>
      <NuxtLink v-if="hasFilters" :to="{ path: route.path }" class="filter-bar__clear"
        >Clear filters</NuxtLink
      >
    </div>
  </div>
</template>

<style scoped>
.filter-bar {
  display: grid;
  gap: var(--space-2);
  padding: var(--space-3) 0;
  margin-bottom: var(--space-6);
  border-top: var(--border);
  border-bottom: var(--border);
}

.filter-bar__group {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--space-1) var(--space-3);
}

.filter-bar__label {
  width: 6rem;
  font-family: var(--font-mono);
  font-size: var(--fs-12);
  color: var(--c-ink-soft);
}

.filter-bar__options {
  display: flex;
  flex-wrap: wrap;
  gap: 0 var(--space-3);
}

.chip {
  display: inline-flex;
  align-items: center;
  min-height: 32px;
  font-family: var(--font-sans);
  font-weight: var(--fw-black);
  font-size: var(--fs-12);
  text-transform: uppercase;
  opacity: 0.45;
  transition: opacity var(--dur-fast);
}

.chip:hover {
  opacity: 0.8;
}

.chip[aria-current='true'] {
  opacity: 1;
  text-decoration: underline;
  text-underline-offset: 4px;
}

.filter-bar__status {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-2);
  font-family: var(--font-mono);
  font-size: var(--fs-12);
  color: var(--c-ink-soft);
}

.filter-bar__clear {
  text-decoration: underline;
  text-underline-offset: 3px;
}
</style>
