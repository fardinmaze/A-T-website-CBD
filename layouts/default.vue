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
  image: `${siteUrl}/images/placeholder/og-default.svg`,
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
</script>

<template>
  <div class="site">
    <a class="skip-link" href="#main">Skip to content</a>
    <LayoutSiteHeader />
    <main id="main" tabindex="-1">
      <slot />
    </main>
    <LayoutSiteFooter />
  </div>
</template>

<style scoped>
.site {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

main {
  flex: 1;
}

main:focus {
  outline: none;
}
</style>
