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

export default defineNuxtConfig({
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
          href: '/fonts/inter-latin-400-normal.woff2',
          as: 'font',
          type: 'font/woff2',
          crossorigin: '',
        },
      ],
      meta: [{ name: 'theme-color', content: '#FFFFFF' }],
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
    // Local SVG placeholders are served as-is; real photography will go through IPX.
    format: ['webp'],
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/sitemap.xml', ...dynamicRoutes],
      // Filter links (/projects?type=kitchen) are the same page filtered on the client;
      // don't pre-render each query string as a separate copy.
      ignore: [(route) => route.includes('?')],
    },
  },
})
