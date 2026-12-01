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

useFooterCurtain()
</script>

<template>
  <div class="site">
    <a class="skip-link" href="#main">Skip to content</a>
    <LayoutIntroLoader />
    <LayoutSiteHeader />

    <main id="main" tabindex="-1">
      <slot />
    </main>
    <LayoutSiteFooter />
  </div>
</template>

<style scoped>
main {
  position: relative;
  z-index: 1;
  display: block;
  background: var(--c-surface);
}

main:focus {
  outline: none;
}
</style>

<!-- Unscoped on purpose: `:global(html.has-curtain) main` inside a scoped block compiles to just
     `html.has-curtain`, which would fix the whole <html> element. -->
<style>
/* Curtain reveal: the page slides up off a fixed footer (only when the footer fits the screen;
   see composables/useFooterCurtain.js). */
html.has-curtain main {
  margin-bottom: var(--footer-h, 100vh);
}

html.has-curtain #site-footer {
  position: fixed;
  inset: auto 0 0;
  z-index: 0;
}
</style>
