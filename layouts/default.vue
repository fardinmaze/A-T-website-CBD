<script setup>
const { site } = useContent()
const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl.replace(/\/$/, '')

// LocalBusiness structured data (placeholder contact details until confirmed by the client).
const localBusiness = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  name: site.name,
  description: site.description,
  url: siteUrl + '/',
  telephone: site.phoneHref,
  email: site.email,
  image: `${siteUrl}/images/og-default.jpg`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.suburb,
    addressRegion: site.address.state,
    postalCode: site.address.postcode,
    addressCountry: site.address.country,
  },
  foundingDate: String(site.established),
  openingHours: 'Mo-Fr 07:00-15:00',
  sameAs: site.social.map((s) => s.href),
  areaServed: site.serviceAreas.map((name) => ({ '@type': 'Place', name })),
}

useHead({
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(localBusiness) }],
})

useSmoothScroll()
</script>

<template>
  <div class="site">
    <!-- Fixed layers live outside the smooth-scroll wrapper. -->
    <div class="page-bg" aria-hidden="true"></div>
    <div class="blueprint-grid" aria-hidden="true"></div>
    <a class="skip-link" href="#main">Skip to content</a>
    <LayoutScrollProgress />
    <LayoutSiteHeader />

    <div id="smooth-wrapper">
      <div id="smooth-content">
        <main id="main" tabindex="-1">
          <slot />
        </main>
        <LayoutSiteFooter />
      </div>
    </div>
  </div>
</template>

<style scoped>
#smooth-content {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  /* The header is fixed, so content starts below it. */
  padding-top: var(--header-height);
}

main {
  flex: 1;
}

main:focus {
  outline: none;
}

/* Soft blue/teal wash, fixed behind everything. */
.page-bg {
  position: fixed;
  inset: 0;
  z-index: -2;
  pointer-events: none;
  background: var(--grad-page);
}

/* Blueprint drafting grid over the wash. It fades towards the edges like a drawing sheet,
   and the page glides over it. */
.blueprint-grid {
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  -webkit-mask-image: var(--mask-sheet);
  mask-image: var(--mask-sheet);
  background-image:
    linear-gradient(var(--c-grid-major) 1px, transparent 1px),
    linear-gradient(90deg, var(--c-grid-major) 1px, transparent 1px),
    linear-gradient(var(--c-grid-minor) 1px, transparent 1px),
    linear-gradient(90deg, var(--c-grid-minor) 1px, transparent 1px);
  background-size:
    var(--grid-major) var(--grid-major),
    var(--grid-major) var(--grid-major),
    var(--grid-minor) var(--grid-minor),
    var(--grid-minor) var(--grid-minor);
  background-position: center top;
}
</style>
