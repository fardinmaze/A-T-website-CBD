<script setup>
// Charcoal footer: consultation form block, contact/site columns, giant wordmark, legal line.
// On /contact the form is the page itself, so the footer drops its form block.
const { site, services } = useContent()
const route = useRoute()
const year = new Date().getFullYear()
const showForm = computed(() => route.path !== '/contact')
const wordmark = site.name.toUpperCase().split('')
</script>

<template>
  <footer id="site-footer" class="footer is-dark">
    <section v-if="showForm" class="footer__acq" aria-labelledby="footer-cta-title">
      <div class="footer__acq-left">
        <h2 id="footer-cta-title">{{ site.footerCta.title }}</h2>
        <p class="footer__lede">{{ site.footerCta.lead }}</p>
        <p class="footer__direct t-cta">
          <a :href="`tel:${site.phoneHref}`">
            <span class="roll"
              ><span class="roll__in"
                ><span>Call {{ site.phone }}</span
                ><span aria-hidden="true">Call {{ site.phone }}</span></span
              ></span
            >
          </a>
          <a :href="`mailto:${site.email}`">
            <span class="roll"
              ><span class="roll__in"
                ><span>{{ site.email }}</span
                ><span aria-hidden="true">{{ site.email }}</span></span
              ></span
            >
          </a>
        </p>
      </div>
      <FormsQuoteForm />
    </section>

    <div class="footer__cols">
      <div class="footer__col">
        <h2 class="footer__heading">{{ site.name }}</h2>
        <p>{{ site.description }}</p>
      </div>

      <nav class="footer__col" aria-label="Footer">
        <h2 class="footer__heading">Explore</h2>
        <ul>
          <li v-for="item in site.nav" :key="item.to">
            <NuxtLink :to="item.to">{{ item.label }}</NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="footer__col">
        <h2 class="footer__heading">Services</h2>
        <ul>
          <li v-for="s in services" :key="s.slug">
            <NuxtLink :to="`/services/${s.slug}`">{{ s.title }}</NuxtLink>
          </li>
        </ul>
      </div>

      <div class="footer__col">
        <h2 class="footer__heading">Contact</h2>
        <ul>
          <li>
            <a :href="`tel:${site.phoneHref}`">{{ site.phone }}</a>
          </li>
          <li>
            <a :href="`mailto:${site.email}`">{{ site.email }}</a>
          </li>
          <li>
            {{ site.address.street }}, {{ site.address.suburb }} {{ site.address.state }}
            {{ site.address.postcode }}
          </li>
          <li>{{ site.hours }}</li>
          <li>Servicing {{ site.serviceAreas.join(', ') }}</li>
        </ul>
        <ul class="footer__social">
          <li v-for="s in site.social" :key="s.label">
            <a :href="s.href" rel="noopener" target="_blank"
              >{{ s.label }}<span class="visually-hidden"> (opens in a new tab)</span></a
            >
          </li>
        </ul>
      </div>
    </div>

    <p class="footer__giant t-display" aria-hidden="true">
      <span v-for="(ch, i) in wordmark" :key="i" :class="{ footer__gap: ch === ' ' }">{{
        ch === ' ' ? '' : ch
      }}</span>
    </p>

    <div class="footer__legal">
      <p>&copy; {{ year }} {{ site.name }} · ABN {{ site.abn }} · {{ site.licence }}</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  display: flex;
  flex-direction: column;
  gap: clamp(3rem, 8vh, 6rem);
  padding-top: clamp(5.5rem, 13vh, 9rem);
}

/* Form block: heading + lede left, form right. */
.footer__acq {
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: clamp(2rem, 5vw, 5rem);
  align-items: start;
  padding: 0 var(--gutter);
}

.footer__acq-left {
  max-width: 30rem;
}

.footer__acq-left h2 {
  margin-bottom: 1.4rem;
}

.footer__lede {
  margin-bottom: 1.6rem;
  font-family: var(--font-sans);
  font-weight: var(--fw-black);
  font-size: clamp(14px, 1.2vw, 18px);
  line-height: 1.25;
  text-transform: uppercase;
}

.footer__direct {
  display: grid;
  justify-items: start;
  gap: var(--space-half);
  color: var(--c-on-dark-muted);
}

.footer__direct a {
  display: inline-flex;
  min-height: 32px;
  align-items: center;
}

.footer__direct a:hover {
  color: var(--c-cream);
}

/* Site columns */
.footer__cols {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr 1.4fr;
  gap: var(--space-4) clamp(1.5rem, 3vw, 3rem);
  padding: var(--space-5) var(--gutter) 0;
  border-top: var(--border-dark);
  font-size: var(--fs-12);
  color: var(--c-on-dark-muted);
}

.footer__col p {
  max-width: 40ch;
}

.footer__heading {
  margin-bottom: var(--space-2);
  font-family: var(--font-sans);
  font-stretch: 100%;
  font-size: var(--fs-12);
  font-weight: var(--fw-black);
  line-height: 1.45;
  letter-spacing: 0;
  color: var(--c-cream);
}

.footer__col ul {
  display: grid;
  gap: 0.35rem;
}

.footer__col a {
  display: inline-block;
  padding-block: 2px;
}

.footer__col a:hover {
  color: var(--c-cream);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.footer__social {
  display: flex !important;
  flex-wrap: wrap;
  gap: var(--space-2) !important;
  margin-top: var(--space-2);
}

/* Giant wordmark, letter by letter, pinned to the left edge. */
.footer__giant {
  display: flex;
  justify-content: flex-start;
  overflow: hidden;
  padding: 0 10px;
  margin-bottom: -0.015em;
  font-size: var(--fs-giant);
  line-height: 0.78;
  color: var(--c-cream);
}

.footer__giant span {
  display: inline-block;
}

.footer__gap {
  width: 0.3em;
}

.footer__legal {
  display: flex;
  justify-content: flex-end;
  gap: 20px;
  padding: 14px var(--gutter) 18px;
  margin-top: calc(clamp(3rem, 8vh, 6rem) * -1 + 14px);
  font-family: var(--font-sans);
  font-weight: var(--fw-medium);
  font-size: var(--fs-12);
  color: var(--c-on-dark-faint);
}

@media (max-width: 1024px) {
  .footer__cols {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 880px) {
  .footer__acq {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .footer__cols {
    grid-template-columns: 1fr;
  }
  .footer__legal {
    justify-content: flex-start;
  }
}
</style>
