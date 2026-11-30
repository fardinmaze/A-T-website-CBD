<script setup>
const { site } = useContent()

useSeoMeta({
  title: 'Custom kitchens and cabinetry in Logan and Brisbane',
  ogTitle: 'A&T Cabinet Makers | Custom kitchens and cabinetry in Logan and Brisbane',
  description:
    'A&T Cabinet Makers design, build and install custom kitchens, vanities, laundries and joinery across Logan, Brisbane Southside and the Redlands. Book a free consultation.',
  ogDescription:
    'Custom kitchens and cabinetry designed with you and built in our Logan workshop. Servicing Logan, Brisbane Southside and the Redlands.',
})
</script>

<template>
  <div>
    <HomeHeroReveal />

    <section class="section section--warm" aria-labelledby="services-title">
      <div class="container">
        <UiSectionHeading
          id="services-title"
          eyebrow="What we do"
          title="Cabinetry for every room"
          intro="From full kitchen renovations to a single built-in wardrobe, everything is made to measure in our workshop."
        />
        <HomeServicesGrid />
      </div>
    </section>

    <section class="section" aria-labelledby="projects-title">
      <div class="container">
        <div class="section-split">
          <UiSectionHeading
            id="projects-title"
            eyebrow="Recent work"
            title="Featured projects"
            intro="A few recent kitchens and builds from around Logan, Brisbane Southside and the Redlands."
          />
          <UiBaseButton to="/projects" variant="secondary" class="section-split__link"
            >View all projects</UiBaseButton
          >
        </div>
        <HomeFeaturedProjects />
      </div>
    </section>

    <section class="section section--warm" aria-labelledby="testimonials-title">
      <div class="container">
        <UiSectionHeading
          id="testimonials-title"
          eyebrow="Kind words"
          title="What our clients say"
        />
        <HomeTestimonials />
      </div>
    </section>

    <section class="section" aria-label="Design Studio">
      <div class="container">
        <HomeStudioTeaser />
      </div>
    </section>

    <section class="section section--warm section--bordered" aria-labelledby="cta-title">
      <div class="container cta">
        <h2 id="cta-title">Let's talk about your kitchen</h2>
        <p class="lead">
          Book a free, no-obligation consultation. We'll visit, measure up and talk through ideas,
          budget and timing.
        </p>
        <div class="cta__actions">
          <UiBaseButton :to="site.cta.to" size="lg">{{ site.cta.label }}</UiBaseButton>
          <UiBaseButton :href="`tel:${site.phoneHref}`" variant="secondary" size="lg"
            >Call {{ site.phone }}</UiBaseButton
          >
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.section-split {
  display: grid;
  gap: var(--space-2);
  margin-bottom: var(--space-6);
}

.section-split :deep(.section-heading) {
  margin-bottom: 0;
}

.section-split__link {
  justify-self: start;
}

@media (min-width: 768px) {
  .section-split {
    grid-template-columns: 1fr auto;
    align-items: end;
  }
}

.cta {
  display: grid;
  gap: var(--space-3);
  justify-items: center;
  text-align: center;
}

.cta .lead {
  max-width: 56ch;
}

.cta__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-2);
}
</style>
