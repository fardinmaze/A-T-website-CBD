<script setup>
const { site } = useContent()

useSeoMeta({
  title: 'Custom kitchens and cabinetry in Brisbane, Logan and Redlands',
  ogTitle: 'A&T Cabinet Makers | Custom kitchens and cabinetry since 1985',
  description:
    'Family-owned cabinet makers since 1985. Custom kitchens, vanities, laundries, built-ins and outdoor kitchens made in our Loganholme workshop. Book a free in-home consultation.',
  ogDescription:
    'Custom kitchens and cabinetry designed with you and built in our Loganholme workshop. Serving Brisbane, Logan and the Redlands since 1985.',
})
</script>

<template>
  <div>
    <HomeKitchenHero />

    <section class="section section--warm" aria-labelledby="services-title">
      <div class="container">
        <UiSectionHeading
          id="services-title"
          index="01"
          eyebrow="What we do"
          title="Cabinetry for every room"
          intro="From full kitchen renovations to a single built-in wardrobe, everything is designed for your home and made to measure in our own workshop."
        />
        <HomeServicesGrid />
      </div>
    </section>

    <section class="section" aria-labelledby="why-title">
      <div class="container">
        <UiSectionHeading
          id="why-title"
          index="02"
          eyebrow="Why A&T"
          title="Kitchen renovators who put you first"
          intro="No high-pressure sales and no cookie-cutter designs. Just honest advice and cabinetry built for the way your family lives."
        />
        <HomeWhyChooseUs />
      </div>
    </section>

    <section class="section section--warm" aria-labelledby="projects-title">
      <div class="container">
        <div class="section-split">
          <UiSectionHeading
            id="projects-title"
            index="03"
            eyebrow="Recent work"
            title="Featured projects"
            intro="A selection of kitchens and custom cabinetry from around Brisbane, Logan and the Redlands."
          />
          <UiBaseButton to="/projects" variant="secondary" class="section-split__link"
            >View all projects</UiBaseButton
          >
        </div>
        <HomeFeaturedProjects />
      </div>
    </section>

    <section class="section" aria-labelledby="process-title">
      <div class="container">
        <UiSectionHeading
          id="process-title"
          index="04"
          eyebrow="How it works"
          title="From design to completion: one team, one point of contact"
        />
        <HomeProcessSteps />
      </div>
    </section>

    <section class="section section--warm" aria-labelledby="testimonials-title">
      <div class="container">
        <UiSectionHeading
          id="testimonials-title"
          index="05"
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

    <section class="section section--blueprint" aria-labelledby="cta-title">
      <div class="container cta">
        <h2 id="cta-title">Ready to start your renovation?</h2>
        <p class="lead">
          Trusted by families across Brisbane, Logan and the Redlands for over 40 years. Book a
          free, no-obligation in-home consultation and we'll visit, measure up and talk through
          ideas.
        </p>
        <div class="cta__actions">
          <UiBaseButton variant="inverse" :to="site.cta.to" size="lg">{{
            site.cta.label
          }}</UiBaseButton>
          <UiBaseButton :href="`tel:${site.phoneHref}`" variant="inverse-outline" size="lg"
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
