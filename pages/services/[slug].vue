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
        <div class="bp-corners detail__frame">
          <div class="detail__media parallax-frame">
            <NuxtImg
              data-speed="auto"
              preset="photo"
              :src="service.image"
              :alt="service.imageAlt"
              width="1200"
              height="900"
              sizes="xs:100vw lg:600px"
            />
          </div>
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

    <section
      v-if="service.features?.length"
      class="section section--warm"
      aria-labelledby="features-title"
    >
      <div class="container">
        <UiSectionHeading
          id="features-title"
          eyebrow="What's included"
          title="Made for your home"
        />
        <div class="features">
          <div v-for="group in service.features" :key="group.title" class="feature">
            <h3 class="feature__title">{{ group.title }}</h3>
            <ul class="feature__list">
              <li v-for="item in group.items" :key="item">{{ item }}</li>
            </ul>
          </div>
        </div>
        <div v-if="service.styles?.length" class="styles">
          <h3 class="feature__title">Styles we design</h3>
          <ul role="list" class="styles__list">
            <li v-for="s in service.styles" :key="s" class="tag">{{ s }}</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="process-title">
      <div class="container">
        <UiSectionHeading
          id="process-title"
          eyebrow="How it works"
          title="Our process"
          intro="One team and one point of contact, from the first visit to the final handle."
        />
        <HomeProcessSteps />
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

    <section v-if="service.faqs?.length" class="section" aria-labelledby="faq-title">
      <div class="container faq-wrap">
        <UiSectionHeading id="faq-title" eyebrow="Questions" title="Frequently asked questions" />
        <UiFaqList :items="service.faqs" />
      </div>
    </section>

    <section class="section section--blueprint" aria-labelledby="svc-cta-title">
      <div class="container svc-cta">
        <div>
          <h2 id="svc-cta-title" class="h3">Book your free in-home consultation</h2>
          <p class="muted">
            We'll visit, measure up and talk through ideas, with no obligation and no hard sell.
          </p>
        </div>
        <div class="detail__actions">
          <UiBaseButton variant="inverse" :to="site.cta.to">{{ site.cta.label }}</UiBaseButton>
          <UiBaseButton :href="`tel:${site.phoneHref}`" variant="inverse-outline"
            >Call {{ site.phone }}</UiBaseButton
          >
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.features {
  display: grid;
  gap: var(--space-3);
}

.feature {
  padding: var(--space-3);
  background: var(--c-surface);
  border: var(--border);
  border-radius: var(--radius);
}

.feature__title {
  font-size: var(--fs-18);
  margin-bottom: var(--space-2);
}

.feature__list {
  display: grid;
  gap: var(--space-1);
  padding-left: var(--space-3);
  color: var(--c-ink-muted);
}

.feature__list li::marker {
  color: var(--c-accent);
}

.styles {
  margin-top: var(--space-5);
}

.styles__list {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-1);
}

.faq-wrap {
  max-width: calc(880px + var(--gutter) * 2);
}

.svc-cta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}

.svc-cta h2 {
  margin-bottom: var(--space-1);
}

@media (min-width: 768px) {
  .features {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .features {
    grid-template-columns: repeat(3, 1fr);
    gap: var(--space-4);
  }
}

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
