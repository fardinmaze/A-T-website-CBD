// Adds BreadcrumbList JSON-LD for the current page and returns the items for the
// visible breadcrumb. `items` = [{ name, to }], last item is the current page.
export function useBreadcrumbs(items) {
  const config = useRuntimeConfig()
  const siteUrl = config.public.siteUrl.replace(/\/$/, '')

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: siteUrl + (item.to === '/' ? '/' : item.to),
    })),
  }

  useHead({
    script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(jsonLd) }],
  })

  return items
}
