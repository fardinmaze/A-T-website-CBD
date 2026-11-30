<script setup>
const route = useRoute()
const { site, getService, projectsForService } = useContent()

const service = getService(route.params.slug)
if (!service) {
  throw createError({ statusCode: 404, statusMessage: 'Service not found', fatal: true })
}

const related = projectsForService(service.slug).slice(0, 3)

useSeoMeta({
  title: service.seoTitle,
  ogTitle: service.seoTitle,
  description: service.seoDescription,
  ogDescription: service.seoDescription,
})

const crumbs = useBreadcrumbs([
  { name: 'Home', to: '/' },
  { name: 'Services', to: '/services' },
  { name: service.title, to: `/services/${service.slug}` },
])
</script>

<template>
  <div>
    <header class="page-header">
      <div class="container">
        <UiBreadcrumb :items="crumbs" />
        <h1>{{ service.title }}</h1>
        <p class="lead">{{ service.summary }}</p>
      </div>
    </header>

    <section class="section" aria-label="About this service">
      <div class="container detail">
        <div class="detail__media">
          <NuxtImg
            :src="service.image"
            :alt="`Placeholder image for ${service.title.toLowerCase()}`"
            width="1200"
            height="900"
            sizes="xs:100vw lg:600px"
          />
        </div>
        <div class="detail__body">
          <div class="prose">
            <p v-for="(p, i) in service.body" :key="i">{{ p }}</p>
          </div>
          <div class="detail__actions">
            <UiBaseButton :to="site.cta.to">{{ site.cta.label }}</UiBaseButton>
            <UiBaseButton :href="`tel:${site.phoneHref}`" variant="secondary"
              >Call {{ site.phone }}</UiBaseButton
            >
          </div>
        </div>
      </div>
    </section>

    <section v-if="related.length" class="section section--warm" aria-labelledby="related-title">
      <div class="container">
        <UiSectionHeading
          id="related-title"
          eyebrow="Examples"
          :title="`Recent ${service.title.toLowerCase()} projects`"
        />
        <HomeFeaturedProjects :projects="related" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.detail {
  display: grid;
  gap: var(--space-5);
}

.detail__media {
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border: var(--border);
  border-radius: var(--radius);
}

.detail__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.detail__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-top: var(--space-4);
}

@media (min-width: 1024px) {
  .detail {
    grid-template-columns: 1fr 1fr;
    gap: var(--space-8);
    align-items: start;
  }
}
</style>
