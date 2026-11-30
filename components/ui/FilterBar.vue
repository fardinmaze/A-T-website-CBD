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

const isActive = (key, value) =>
  value === null ? !query.value[key] : query.value[key] === value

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
  gap: var(--space-3);
  padding-bottom: var(--space-4);
  margin-bottom: var(--space-4);
  border-bottom: var(--border);
}

.filter-bar__group {
  display: grid;
  gap: var(--space-1);
}

.filter-bar__label {
  font-size: var(--fs-14);
  font-weight: var(--fw-semibold);
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.filter-bar__options {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-1);
}

.chip {
  display: inline-flex;
  align-items: center;
  min-height: 40px;
  padding: 0 var(--space-2);
  font-size: var(--fs-14);
  color: var(--c-ink);
  text-decoration: none;
  background: var(--c-surface);
  border: var(--border);
  border-radius: var(--radius-sm);
  transition:
    background-color var(--dur-fast) var(--ease),
    border-color var(--dur-fast) var(--ease);
}

.chip:hover {
  background: var(--c-accent-soft);
}

.chip[aria-current='true'] {
  background: var(--c-accent);
  border-color: var(--c-accent);
  color: var(--c-on-accent);
  font-weight: var(--fw-semibold);
}

.filter-bar__status {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  font-size: var(--fs-14);
  color: var(--c-ink-muted);
}

@media (min-width: 768px) {
  .filter-bar {
    grid-template-columns: auto auto 1fr;
    align-items: end;
    column-gap: var(--space-5);
  }
  .filter-bar__status {
    justify-content: flex-end;
  }
}
</style>
