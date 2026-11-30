<script setup>
// Global SEO: title template, canonical, Open Graph defaults and the staging noindex switch.
const route = useRoute()
const config = useRuntimeConfig()
const { site } = useContent()

const siteUrl = config.public.siteUrl.replace(/\/$/, '')
const canonical = computed(
  () => siteUrl + (route.path === '/' ? '/' : route.path.replace(/\/$/, '')),
)
const noindex = String(config.public.noindex) !== 'false'

useHead({
  titleTemplate: (title) => (title ? `${title} | ${site.name}` : site.name),
  link: [{ rel: 'canonical', href: canonical }],
  meta: noindex ? [{ name: 'robots', content: 'noindex, nofollow' }] : [],
})

useSeoMeta({
  ogSiteName: site.name,
  ogType: 'website',
  ogLocale: 'en_AU',
  ogUrl: canonical,
  ogImage: `${siteUrl}/images/og-default.jpg`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  twitterCard: 'summary_large_image',
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
