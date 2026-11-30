<script setup>
import { PROJECT_TYPES, PROJECT_STYLES } from '~/composables/useContent'

const { projects } = useContent()
const query = useHydratedQuery()

useSeoMeta({
  title: 'Projects',
  ogTitle: 'Kitchen and cabinetry projects | A&T Cabinet Makers',
  description:
    'Browse recent kitchens, vanities, laundries and custom cabinetry by A&T Cabinet Makers across Logan, Brisbane Southside and the Redlands. Filter by room and style.',
  ogDescription:
    'Recent kitchens, vanities, laundries and custom cabinetry from across Logan and Brisbane Southside.',
})

const groups = [
  { key: 'type', label: 'Room', options: PROJECT_TYPES },
  { key: 'style', label: 'Style', options: PROJECT_STYLES },
]

const filtered = computed(() => {
  const { type, style } = query.value
  return projects.filter((p) => (!type || p.type === type) && (!style || p.style === style))
})
</script>

<template>
  <div>
    <header class="page-header">
      <div class="container">
        <p class="eyebrow">Projects</p>
        <h1>Our work</h1>
        <p class="lead">
          Kitchens, bathrooms, laundries and custom cabinetry we've designed and built for homes
          around Brisbane, Logan and the Redlands.
        </p>
        <p class="tag projects-note">
          Photos of our completed work. Full case studies with locations are coming soon.
        </p>
      </div>
    </header>

    <section class="section" aria-label="Project list">
      <div class="container">
        <UiFilterBar :groups="groups" :result-count="filtered.length" />

        <HomeFeaturedProjects
          v-if="filtered.length"
          :key="JSON.stringify(query)"
          :projects="filtered"
          :heading-level="2"
        />

        <div v-else class="empty">
          <h2 class="h3">No projects match those filters yet</h2>
          <p class="muted">
            Try a different room or style, or clear the filters to see everything.
          </p>
          <UiBaseButton to="/projects" variant="secondary">Clear filters</UiBaseButton>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.projects-note {
  margin-top: var(--space-2);
}

.empty {
  display: grid;
  gap: var(--space-2);
  justify-items: start;
  padding: var(--space-6) var(--space-4);
  background: var(--c-surface-warm);
  border: var(--border);
  border-radius: var(--radius);
}
</style>
