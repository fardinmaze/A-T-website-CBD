<script setup>
useSeoMeta({
  title: 'Custom kitchens and cabinetry in Brisbane, Logan and Redlands',
  ogTitle: 'A&T Cabinet Makers | Custom kitchens and cabinetry since 1985',
  description:
    'Family-owned cabinet makers since 1985. Custom kitchens, vanities, laundries, built-ins and outdoor kitchens made in our Loganholme workshop. Book a free in-home consultation.',
  ogDescription:
    'Custom kitchens and cabinetry designed with you and built in our Loganholme workshop. Serving Brisbane, Logan and the Redlands since 1985.',
})
// The closing "Ready to start your renovation?" block lives in the footer (site.footerCta).

// Every section has created its ScrollTriggers by now (children mount first): order them by
// position and measure once more, so each pin accounts for the pin spacers above it.
onMounted(() => {
  const { $ScrollTrigger: ScrollTrigger } = useNuxtApp()
  if (!ScrollTrigger) return
  ScrollTrigger.sort()
  ScrollTrigger.refresh()
})
</script>

<template>
  <div class="home">
    <HomeKitchenHero />

    <!-- 01 What we do: quote panel that turns into the section heading, then stacked cards -->
    <HomeQuoteStage />
    <HomeServiceCards />

    <section class="section" aria-labelledby="why-title">
      <div class="container">
        <UiSectionHeading
          id="why-title"
          index="02"
          eyebrow="Why A&T"
          title="Kitchen renovators who put you first"
          intro="No high-pressure sales and no cookie-cutter designs. Just honest advice and cabinetry built for the way your family lives."
          align="center"
        />
        <HomeWhyChooseUs />
      </div>
    </section>

    <!-- 03 projects + 04 process share one background that turns cream → charcoal -->
    <div class="darkzone">
      <HomeProjectsGallery />
      <HomeProcessStory />
    </div>

    <section class="section rise" aria-labelledby="testimonials-title">
      <div class="container">
        <UiSectionHeading
          id="testimonials-title"
          index="05"
          eyebrow="Kind words"
          title="What our clients say"
          align="center"
        />
        <HomeTestimonials />
      </div>
    </section>

    <section aria-label="Design Studio">
      <HomeStudioTeaser />
    </section>
  </div>
</template>

<style scoped>
.darkzone {
  background: var(--c-surface);
}

.darkzone :deep(.pg) {
  background: transparent;
}

/* Rises over the end of the process pin (its cream wipe). JS + motion only: without the pin,
   a negative margin would overlap the static process list. */
@media (prefers-reduced-motion: no-preference) {
  :global(html.js) .rise {
    position: relative;
    z-index: 2;
    margin-top: -100vh;
    background: var(--c-surface);
  }
}
</style>
