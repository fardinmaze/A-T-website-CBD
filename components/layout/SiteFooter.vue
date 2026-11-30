<script setup>
const { site, services } = useContent()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="container footer__grid">
      <div class="footer__brand">
        <!-- TODO: swap logo-placeholder.svg for the client's original vector logo. Do not redesign or recolour it. -->
        <img src="/images/logo-placeholder.svg" :alt="site.name" width="160" height="48" />
        <p class="muted">{{ site.description }}</p>
      </div>

      <nav aria-label="Footer">
        <h2 class="footer__heading">Explore</h2>
        <ul role="list" class="footer__list">
          <li v-for="item in site.nav" :key="item.to">
            <NuxtLink :to="item.to">{{ item.label }}</NuxtLink>
          </li>
        </ul>
      </nav>

      <div>
        <h2 class="footer__heading">Services</h2>
        <ul role="list" class="footer__list">
          <li v-for="s in services" :key="s.slug">
            <NuxtLink :to="`/services/${s.slug}`">{{ s.title }}</NuxtLink>
          </li>
        </ul>
      </div>

      <div>
        <h2 class="footer__heading">Contact</h2>
        <ul role="list" class="footer__list">
          <li>
            <a :href="`tel:${site.phoneHref}`">{{ site.phone }}</a>
          </li>
          <li>
            <a :href="`mailto:${site.email}`">{{ site.email }}</a>
          </li>
          <li class="muted">
            {{ site.address.street }}, {{ site.address.suburb }} {{ site.address.state }}
            {{ site.address.postcode }}
          </li>
          <li class="muted">{{ site.hours }}</li>
          <li class="muted">Servicing {{ site.serviceAreas.join(', ') }}</li>
        </ul>
        <ul role="list" class="footer__social">
          <li v-for="s in site.social" :key="s.label">
            <a :href="s.href" rel="noopener" target="_blank"
              >{{ s.label }}<span class="visually-hidden"> (opens in a new tab)</span></a
            >
          </li>
        </ul>
      </div>
    </div>

    <div class="container footer__base">
      <p>&copy; {{ year }} {{ site.name }} · ABN {{ site.abn }} · {{ site.licence }}</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--c-surface-warm);
  border-top: var(--border);
  padding-top: var(--space-8);
}

.footer__grid {
  display: grid;
  gap: var(--space-5);
}

.footer__brand {
  display: grid;
  gap: var(--space-2);
  max-width: 360px;
}

.footer__brand img {
  width: 160px;
  height: auto;
}

.footer__heading {
  font-size: var(--fs-14);
  font-weight: var(--fw-semibold);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: var(--space-2);
}

.footer__list {
  display: grid;
  gap: var(--space-1);
}

.footer__list a {
  color: var(--c-ink);
  text-decoration: none;
}

.footer__list a:hover {
  color: var(--c-accent);
  text-decoration: underline;
}

.footer__social {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-top: var(--space-2);
  font-size: var(--fs-14);
  font-weight: var(--fw-semibold);
}

.footer__base {
  margin-top: var(--space-8);
  padding-block: var(--space-3);
  border-top: var(--border);
  font-size: var(--fs-14);
  color: var(--c-ink-muted);
}

@media (min-width: 768px) {
  .footer__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .footer__grid {
    grid-template-columns: 2fr 1fr 1fr 1.5fr;
  }
}
</style>
