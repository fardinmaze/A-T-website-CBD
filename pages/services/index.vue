<script setup>
const { site } = useContent()

useSeoMeta({
  title: 'Services',
  ogTitle: 'Cabinetry services | A&T Cabinet Makers',
  description:
    'Kitchen renovations, bathroom vanities, laundries, custom cabinetry and outdoor kitchens, made to measure by A&T Cabinet Makers in Logan.',
  ogDescription:
    'Kitchens, vanities, laundries, built-ins and outdoor kitchens, made to measure in Logan.',
})
</script>

<template>
  <div>
    <header class="page-header">
      <div class="container">
        <p class="eyebrow">Services</p>
        <h1>What we make</h1>
        <p class="lead">
          Every job is designed for your space and built in our workshop. Choose a service to see
          how we approach it.
        </p>
      </div>
    </header>

    <section class="section" aria-label="All services">
      <div class="container">
        <HomeServicesGrid :heading-level="2" />
      </div>
    </section>

    <section class="section section--blueprint" aria-labelledby="areas-title">
      <div class="container areas">
        <div>
          <h2 id="areas-title" class="h3">Where we work</h2>
          <p class="muted">We service {{ site.serviceAreas.join(', ') }} and nearby suburbs.</p>
        </div>
        <UiBaseButton variant="inverse" :to="site.cta.to">{{ site.cta.label }}</UiBaseButton>
      </div>
    </section>
  </div>
</template>

<style scoped>
.areas {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}

.areas h2 {
  margin-bottom: var(--space-1);
}
</style>
