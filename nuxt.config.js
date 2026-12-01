import services from './content/services.json'
import projects from './content/projects.json'

const siteUrl = process.env.NUXT_PUBLIC_SITE_URL || 'https://staging.atcabinetmakers.com.au'
// Staging default: noindex unless explicitly set to "false".
const noindex = process.env.NUXT_PUBLIC_NOINDEX !== 'false'

const staticRoutes = ['/', '/about', '/services', '/projects', '/design-studio', '/contact']

const dynamicRoutes = [
  ...services.map((s) => `/services/${s.slug}`),
  ...projects.map((p) => `/projects/${p.slug}`),
]

// 301s from the old Duda site URLs (see source-data/CONTENT.md §3). On a static host these
// pre-render as redirect pages; mirror them as real 301s in the host config at launch.
const legacyRedirects = {
  '/new-cabinet-quotes': '/contact',
  ...Object.fromEntries(services.map((s) => [s.legacyPath, `/services/${s.slug}`])),
}

export default defineNuxtConfig({
  routeRules: Object.fromEntries(
    Object.entries(legacyRedirects).map(([from, to]) => [
      from,
      { redirect: { to, statusCode: 301 } },
    ]),
  ),

  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

  modules: ['@nuxt/image', '@nuxtjs/sitemap'],

  css: ['~/assets/css/tokens.css', '~/assets/css/base.css'],

  app: {
    head: {
      htmlAttrs: { lang: 'en-AU' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        {
          rel: 'preload',
          href: '/fonts/archivo-latin-wdth-normal.woff2',
          as: 'font',
          type: 'font/woff2',
          crossorigin: '',
        },
        {
          rel: 'preload',
          href: '/fonts/geist-mono-latin-400-normal.woff2',
          as: 'font',
          type: 'font/woff2',
          crossorigin: '',
        },
      ],
      meta: [{ name: 'theme-color', content: '#FAF7F2' }],
      script: [
        {
          // Runs before first paint: decide whether the first-visit loader plays
          // (components/layout/IntroLoader.vue). No JS = no loader.
          innerHTML:
            "try{var d=document.documentElement;d.classList.add('js');if(!sessionStorage.getItem('at-intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('intro')}catch(e){}",
          tagPosition: 'head',
        },
      ],
    },
  },

  runtimeConfig: {
    public: {
      siteUrl,
      noindex,
    },
  },

  site: {
    url: siteUrl,
    name: 'A&T Cabinet Makers',
  },

  sitemap: {
    // Listed explicitly: the module skips pre-rendered pages that carry the staging
    // noindex meta, so it would otherwise drop the static pages.
    urls: [...staticRoutes, ...dynamicRoutes],
  },

  image: {
    // Client photos (public/images/photos) are resized and converted to WebP by IPX at
    // generate time via the `photo` preset. SVG placeholders are served as-is.
    presets: {
      photo: { modifiers: { format: 'webp', quality: 78 } },
    },
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/sitemap.xml', ...dynamicRoutes, ...Object.keys(legacyRedirects)],
      // Filter links (/projects?type=kitchen) are the same page filtered on the client;
      // don't pre-render each query string as a separate copy.
      ignore: [(route) => route.includes('?')],
    },
  },
})
