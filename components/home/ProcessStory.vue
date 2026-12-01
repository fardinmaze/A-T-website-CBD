<script setup>
// "How it works": a quiet charcoal section. Heading on the left, the five steps as a
// plain numbered list on the right. No pin, no scrubbed text: everything is readable at once.
// The photo covers the whole section at about 14% opacity behind the text.
const { site } = useContent()
const list = ref(null)
const pad = (n) => String(n).padStart(2, '0')
useReveal(list, { selector: '.ps__step', y: 14, stagger: 0.06 })
</script>

<template>
  <section class="ps" aria-labelledby="process-title">
    <div class="ps__bg" aria-hidden="true">
      <NuxtImg
        preset="photo"
        src="/images/photos/kitchen-detail-stone-timber.jpg"
        alt=""
        width="1920"
        height="1280"
        sizes="xs:100vw lg:1920px"
        loading="lazy"
      />
    </div>
    <div class="ps__grid">
      <div class="ps__intro">
        <p class="eyebrow"><span class="eyebrow__index">04</span> / How it works</p>
        <h2 id="process-title">From design to completion: one team, one point of contact</h2>
      </div>

      <ol ref="list" class="ps__steps">
        <li v-for="(step, i) in site.processSteps" :key="step.title" class="ps__step">
          <span class="ps__num t-mono">{{ pad(i + 1) }}</span>
          <div>
            <h3 class="ps__title">{{ step.title }}</h3>
            <p class="ps__text">{{ step.text }}</p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.ps {
  position: relative;
  isolation: isolate;
  padding: var(--section-pad) var(--gutter);
  background: var(--c-ink);
  color: var(--c-cream);
}

.ps :focus-visible {
  outline: var(--focus-ring-dark);
}

.ps__grid {
  display: grid;
  gap: var(--space-8);
  max-width: var(--max-width);
  margin: 0 auto;
}

@media (min-width: 960px) {
  .ps__grid {
    grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
    gap: var(--space-10);
    align-items: start;
  }
  .ps__intro {
    position: sticky;
    top: calc(var(--header-height) + var(--space-4));
  }
}

.ps__intro {
  display: grid;
  gap: var(--space-3);
}

.ps .eyebrow {
  color: var(--c-on-dark-muted);
}

/* Whole-section photo, kept faint so the text stays crisp. */
.ps__bg {
  position: absolute;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  opacity: 0.14;
  pointer-events: none;
}

.ps__bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.ps__steps {
  border-top: var(--border-dark);
}

.ps__step {
  display: grid;
  grid-template-columns: 56px 1fr;
  gap: var(--space-2);
  padding: var(--space-3) 0;
  border-bottom: var(--border-dark);
}

.ps__num {
  padding-top: 0.35em;
  font-size: var(--fs-14);
  color: var(--c-cream);
  opacity: 0.7;
}

.ps__title {
  margin-bottom: 6px;
  font-size: clamp(19px, 1.7vw, 24px);
  color: var(--c-white);
}

.ps__text {
  max-width: 52ch;
  font-size: var(--fs-16);
  line-height: 1.6;
  color: rgb(250 247 242 / 0.86);
}
</style>
