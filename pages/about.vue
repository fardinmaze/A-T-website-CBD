<script setup>
const { site } = useContent()
const about = site.about

useSeoMeta({
  title: 'About us',
  ogTitle: 'About A&T Cabinet Makers',
  description:
    'A&T Cabinet Makers has been family owned and operated since 1985, designing and manufacturing custom kitchens and cabinetry in-house in Loganholme.',
  ogDescription:
    'Family-owned cabinet makers in Loganholme, building custom kitchens and cabinetry since 1985.',
})

const team = ref(null)
useReveal(team, { selector: '.team-card' })
</script>

<template>
  <div>
    <header class="page-header">
      <div class="container">
        <p class="eyebrow">About us</p>
        <h1>Family-owned cabinet makers since 1985</h1>
        <p class="lead">
          We design, build and install every job ourselves, from the first measure to the final
          clean-up.
        </p>
      </div>
    </header>

    <section class="section" aria-labelledby="history-title">
      <div class="container split">
        <UiSectionHeading
          id="history-title"
          eyebrow="Our story"
          title="Over 40 years of custom cabinetry"
        />
        <div class="prose">
          <p v-for="(p, i) in about.history" :key="i">{{ p }}</p>
        </div>
      </div>
    </section>

    <section class="section section--warm" aria-labelledby="workshop-title">
      <div class="container split split--media">
        <div class="bp-corners">
          <div class="media parallax-frame">
            <NuxtImg
              data-speed="auto"
              preset="photo"
              src="/images/photos/kitchen-detail-stone-timber.jpg"
              alt="Close-up of timber-look cabinetry, black stone benchtop and twin black mixer taps on an A&T kitchen"
              width="1200"
              height="800"
              loading="lazy"
              sizes="xs:100vw lg:600px"
            />
          </div>
        </div>
        <div>
          <UiSectionHeading
            id="workshop-title"
            eyebrow="The workshop"
            title="Made here, not flat-packed"
          />
          <div class="prose">
            <p v-for="(p, i) in about.workshop" :key="i">{{ p }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="team-title">
      <div class="container">
        <UiSectionHeading
          id="team-title"
          eyebrow="The team"
          title="The people you'll deal with"
          intro="Team photos and bios are placeholders until the client supplies them."
        />
        <ul ref="team" role="list" class="grid grid--3">
          <li v-for="(member, i) in about.team" :key="i" class="team-card">
            <div class="team-card__media">
              <NuxtImg
                :src="member.image"
                :alt="`Placeholder portrait for the ${member.role.toLowerCase()}`"
                width="800"
                height="1000"
                loading="lazy"
                sizes="xs:100vw md:50vw lg:400px"
              />
            </div>
            <h3 class="h4">{{ member.name }}</h3>
            <p class="muted">{{ member.role }}</p>
          </li>
        </ul>
      </div>
    </section>

    <section class="section section--blueprint" aria-labelledby="about-cta-title">
      <div class="container about-cta">
        <h2 id="about-cta-title" class="h3">Come and see the workshop</h2>
        <UiBaseButton variant="inverse" :to="site.cta.to">{{ site.cta.label }}</UiBaseButton>
      </div>
    </section>
  </div>
</template>

<style scoped>
.split {
  display: grid;
  gap: var(--space-4);
}

.split :deep(.section-heading) {
  margin-bottom: var(--space-3);
}

.media {
  aspect-ratio: 3 / 2;
  overflow: hidden;
  border: var(--border);
  border-radius: var(--radius);
}

.media img,
.team-card__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.team-card {
  display: grid;
  gap: var(--space-1);
}

.team-card__media {
  aspect-ratio: 4 / 5;
  overflow: hidden;
  margin-bottom: var(--space-1);
  border: var(--border);
  border-radius: var(--radius);
}

.about-cta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}

@media (min-width: 1024px) {
  .split {
    grid-template-columns: 5fr 7fr;
    gap: var(--space-8);
  }
  .split--media {
    grid-template-columns: 1fr 1fr;
    align-items: center;
  }
}
</style>
