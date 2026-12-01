<script setup>
const { site } = useContent()
const query = useHydratedQuery()
const design = computed(() => (typeof query.value.design === 'string' ? query.value.design : ''))

useSeoMeta({
  title: 'Contact and book a consultation',
  ogTitle: 'Book a consultation | A&T Cabinet Makers',
  description:
    'Book a free kitchen or cabinetry consultation with A&T Cabinet Makers. Call or send your project details and we will be in touch within one business day.',
  ogDescription: 'Book a free kitchen or cabinetry consultation with A&T Cabinet Makers.',
})
</script>

<template>
  <div>
    <header class="page-header">
      <div class="container">
        <p class="eyebrow">Contact</p>
        <h1>Book a consultation</h1>
        <p class="lead">
          Tell us a little about your project and we'll arrange a time to visit, measure up and talk
          through ideas.
        </p>
      </div>
    </header>

    <section class="section">
      <div class="container contact">
        <aside class="contact__details" aria-labelledby="details-title">
          <h2 id="details-title" class="h3">Talk to us</h2>
          <a :href="`tel:${site.phoneHref}`" class="contact__phone">{{ site.phone }}</a>
          <dl class="contact__list">
            <div>
              <dt>Email</dt>
              <dd>
                <a :href="`mailto:${site.email}`">{{ site.email }}</a>
              </dd>
            </div>
            <div>
              <dt>Workshop</dt>
              <!-- Real address from the existing site. -->
              <dd>
                {{ site.address.street }}, {{ site.address.suburb }} {{ site.address.state }}
                {{ site.address.postcode }}
                <span v-if="site.address.placeholder" class="muted">(address placeholder)</span>
              </dd>
            </div>
            <div>
              <dt>Hours</dt>
              <dd>{{ site.hours }}</dd>
            </div>
            <div>
              <dt>Service areas</dt>
              <dd>
                {{ site.serviceAreas.join(', ') }}, including {{ site.suburbs.join(', ') }} and
                surrounding suburbs.
              </dd>
            </div>
            <div>
              <dt>Business details</dt>
              <dd>ABN {{ site.abn }} · {{ site.licence }}</dd>
            </div>
          </dl>
        </aside>

        <div class="contact__form is-dark">
          <h2 class="h3">Send your project details</h2>
          <FormsQuoteForm :design="design" />
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.contact {
  display: grid;
  gap: var(--space-6);
}

.contact__details,
.contact__form {
  display: grid;
  gap: var(--space-3);
  align-content: start;
}

/* The quote form is styled for dark backgrounds (it also lives in the charcoal footer). */
.contact__form {
  padding: var(--space-5) var(--space-4);
  background: var(--c-ink);
  color: var(--c-cream);
}

.contact__form :focus-visible {
  outline: var(--focus-ring-dark);
}

.contact__phone {
  font-size: var(--fs-32);
  font-weight: var(--fw-semibold);
  text-decoration: none;
  line-height: 1.2;
}

.contact__phone:hover {
  text-decoration: underline;
}

.contact__list {
  display: grid;
  gap: var(--space-2);
}

.contact__list dt {
  font-size: var(--fs-14);
  font-weight: var(--fw-semibold);
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.contact__list dd {
  margin: 0;
}

.contact__list > div {
  padding-bottom: var(--space-2);
  border-bottom: var(--border);
}

@media (min-width: 1024px) {
  .contact {
    grid-template-columns: 4fr 7fr;
    gap: var(--space-10);
  }
}
</style>
