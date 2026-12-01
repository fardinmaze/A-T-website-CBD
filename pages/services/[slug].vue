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
    <UiDetailHero
      :image="service.image"
      :image-alt="service.imageAlt"
      :title="service.title"
      :crumbs="crumbs"
      side-left="Service"
      :side-right="site.serviceAreas.join(' · ')"
      :lead="service.summary"
    >
      <template #actions>
        <UiBaseButton :to="site.cta.to">{{ site.cta.label }}</UiBaseButton>
        <UiBaseButton :href="`tel:${site.phoneHref}`" variant="secondary"
          >Call {{ site.phone }}</UiBaseButton
        >
      </template>
    </UiDetailHero>

    <section class="section" aria-label="About this service">
      <div class="container recit">
        <p class="recit__label t-mono">Overview</p>
        <div class="prose recit__body">
          <p v-for="(p, i) in service.body" :key="i">{{ p }}</p>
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
            <ul class="feature__list t-mono">
              <li v-for="item in group.items" :key="item">{{ item }}</li>
            </ul>
          </div>
        </div>
        <div v-if="service.styles?.length" class="styles">
          <h3 class="feature__title">Styles we design</h3>
          <ul class="styles__list">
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
      <div class="container recit">
        <div class="recit__label">
          <UiSectionHeading id="faq-title" eyebrow="Questions" title="Frequently asked questions" />
        </div>
        <UiFaqList :items="service.faqs" class="recit__body" />
      </div>
    </section>

    <section class="section section--blueprint" aria-labelledby="svc-cta-title">
      <div class="container svc-cta">
        <div>
          <h2 id="svc-cta-title">Book your free in-home consultation</h2>
          <p class="muted">
            We'll visit, measure up and talk through ideas, with no obligation and no hard sell.
          </p>
        </div>
        <div class="svc-cta__actions">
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
/* Narrative layout: narrow label column, reading column. */
.recit {
  display: grid;
  gap: var(--space-3) 2rem;
}

@media (min-width: 900px) {
  .recit {
    grid-template-columns: 13rem 1fr;
  }
  .recit__body {
    max-width: 68ch;
  }
}

.recit__label {
  color: var(--c-ink-soft);
}

.recit__label :deep(.section-heading) {
  margin-bottom: 0;
}

.features {
  display: grid;
  gap: var(--space-5) 20px;
  border-top: var(--border);
}

@media (min-width: 768px) {
  .features {
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  }
}

.feature {
  padding-top: var(--space-3);
}

.feature__title {
  margin-bottom: var(--space-2);
}

.feature__list {
  display: grid;
  gap: 0.4em;
  color: var(--c-ink-muted);
}

.feature__list li::before {
  content: '+ ';
  color: var(--c-ink-soft);
}

.styles {
  margin-top: var(--space-8);
}

.styles__list {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-1);
}

.svc-cta {
  display: grid;
  gap: var(--space-4);
  justify-items: center;
  text-align: center;
}

.svc-cta .muted {
  margin-top: var(--space-2);
  font-size: var(--fs-13);
}

.svc-cta__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0 var(--space-5);
}
</style>
