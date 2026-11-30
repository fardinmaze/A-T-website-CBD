<script setup>
const route = useRoute()
const { site, getProject, getService, getMaterials } = useContent()

const project = getProject(route.params.slug)
if (!project) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found', fatal: true })
}

const service = getService(project.relatedService)
const materials = getMaterials(project.materials)
const label = (s) => s.charAt(0).toUpperCase() + s.slice(1)

const description = `${project.summary} A ${project.type} project in ${project.suburb} by A&T Cabinet Makers.`
useSeoMeta({
  title: `${project.title}, ${project.suburb}`,
  ogTitle: `${project.title} | A&T Cabinet Makers`,
  description,
  ogDescription: project.summary,
})

const crumbs = useBreadcrumbs([
  { name: 'Home', to: '/' },
  { name: 'Projects', to: '/projects' },
  { name: project.title, to: `/projects/${project.slug}` },
])

const materialsGrid = ref(null)
useReveal(materialsGrid, { selector: '.material' })
</script>

<template>
  <div>
    <header class="page-header">
      <div class="container">
        <UiBreadcrumb :items="crumbs" />
        <h1>{{ project.title }}</h1>
        <p class="lead">{{ project.summary }}</p>
        <ul role="list" class="project-meta">
          <li class="tag">{{ label(project.type) }}</li>
          <li class="tag">{{ label(project.style) }}</li>
          <li class="tag">{{ project.suburb }}</li>
        </ul>
      </div>
    </header>

    <section class="section" aria-labelledby="gallery-title">
      <div class="container">
        <h2 id="gallery-title" class="visually-hidden">Gallery</h2>
        <ul role="list" class="gallery">
          <li v-for="(img, i) in project.images" :key="img" class="gallery__item">
            <NuxtImg
              :src="img"
              :alt="`Placeholder photo ${i + 1} of the ${project.title}`"
              width="1200"
              height="800"
              :loading="i === 0 ? 'eager' : 'lazy'"
              sizes="xs:100vw lg:1200px"
            />
          </li>
        </ul>
      </div>
    </section>

    <section class="section section--warm" aria-labelledby="ba-title">
      <div class="container narrow">
        <UiSectionHeading id="ba-title" eyebrow="Transformation" title="Before and after" />
        <UiBeforeAfter
          :before="project.beforeImage"
          :after="project.afterImage"
          :before-alt="`Placeholder: the ${project.title} before renovation`"
          :after-alt="`Placeholder: the ${project.title} after renovation`"
          :label="`Compare the ${project.title} before and after`"
        />
      </div>
    </section>

    <section class="section" aria-labelledby="materials-title">
      <div class="container">
        <UiSectionHeading
          id="materials-title"
          eyebrow="Specification"
          title="Materials used"
          intro="Colours are indicative only. We'll show you physical samples during your consultation."
        />
        <ul ref="materialsGrid" role="list" class="materials">
          <li v-for="m in materials" :key="m.id" class="material">
            <span
              class="material__swatch"
              :style="{ backgroundColor: m.hex }"
              aria-hidden="true"
            ></span>
            <span>
              <strong class="material__name">{{ m.name }}</strong>
              <span class="material__cat muted">{{ label(m.category) }}</span>
            </span>
          </li>
        </ul>
      </div>
    </section>

    <section class="section section--warm section--bordered" aria-labelledby="next-title">
      <div class="container next">
        <div>
          <h2 id="next-title" class="h3">Planning something similar?</h2>
          <p v-if="service" class="muted">
            Read more about our
            <NuxtLink :to="`/services/${service.slug}`">{{ service.title.toLowerCase() }}</NuxtLink>
            service.
          </p>
        </div>
        <div class="next__actions">
          <UiBaseButton :to="site.cta.to">{{ site.cta.label }}</UiBaseButton>
          <UiBaseButton to="/projects" variant="secondary">All projects</UiBaseButton>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.project-meta {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-1);
  margin-top: var(--space-3);
}

.gallery {
  display: grid;
  gap: var(--space-2);
}

.gallery__item {
  aspect-ratio: 3 / 2;
  overflow: hidden;
  border: var(--border);
  border-radius: var(--radius);
  background: var(--c-surface-warm);
}

.gallery__item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

@media (min-width: 768px) {
  .gallery {
    grid-template-columns: 1fr 1fr;
    gap: var(--space-3);
  }
  .gallery__item:first-child {
    grid-column: 1 / -1;
  }
}

.narrow {
  max-width: calc(960px + var(--gutter) * 2);
}

.materials {
  display: grid;
  gap: var(--space-2);
}

@media (min-width: 768px) {
  .materials {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .materials {
    grid-template-columns: repeat(3, 1fr);
  }
}

.material {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2);
  border: var(--border);
  border-radius: var(--radius);
}

.material__swatch {
  flex-shrink: 0;
  width: 48px;
  height: 48px;
  border: var(--border);
  border-radius: var(--radius-sm);
}

.material__name,
.material__cat {
  display: block;
}

.material__cat {
  font-size: var(--fs-14);
}

.next {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}

.next h2 {
  margin-bottom: var(--space-1);
}

.next__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}
</style>
