<script setup>
// PLACEHOLDER — layout shell only. The visualiser (components/studio/, composables/useStudio.js)
// is built in the next step.
const { site, getTemplate, getMaterial } = useContent()
const template = getTemplate('island')
const surfaces = template.surfaces.map((s) => ({ ...s, material: getMaterial(s.defaultMaterial) }))

useSeoMeta({
  title: 'Design Studio',
  ogTitle: 'Design Studio | A&T Cabinet Makers',
  description:
    'Preview cabinet colours, benchtops, splashbacks and handles on a sample island kitchen, then send your selection with your consultation request.',
  ogDescription:
    'Try cabinet colours and finishes on a sample island kitchen before your consultation.',
})
</script>

<template>
  <div>
    <header class="page-header">
      <div class="container">
        <p class="eyebrow">Design Studio</p>
        <h1>Design Studio</h1>
        <p class="lead">
          Try colours and finishes on a sample {{ template.name.toLowerCase() }} before you book.
        </p>
      </div>
    </header>

    <section class="section" aria-labelledby="studio-status">
      <div class="container">
        <p id="studio-status" class="studio__notice">Design Studio coming in the next step</p>

        <div class="studio">
          <div class="studio__preview">
            <NuxtImg
              :src="template.previewImage"
              :alt="`Placeholder preview of the ${template.name.toLowerCase()} template`"
              width="1600"
              height="1000"
              sizes="xs:100vw lg:800px"
            />
          </div>

          <aside class="studio__panel" aria-labelledby="panel-title">
            <h2 id="panel-title" class="h4">Default finishes</h2>
            <ul role="list" class="studio__surfaces">
              <li v-for="s in surfaces" :key="s.id" class="studio__surface">
                <span
                  class="studio__swatch"
                  :style="{ backgroundColor: s.material?.hex }"
                  aria-hidden="true"
                ></span>
                <span>
                  <span class="studio__surface-label">{{ s.label }}</span>
                  <span class="muted">{{ s.material?.name }}</span>
                </span>
              </li>
            </ul>
            <UiBaseButton :to="site.cta.to" block>{{ site.cta.label }}</UiBaseButton>
          </aside>
        </div>

        <p class="studio__disclaimer">
          Colours and finishes are indicative only. Final design, dimensions, price and availability
          are confirmed during consultation.
        </p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.studio__notice {
  display: inline-block;
  margin-bottom: var(--space-3);
  padding: var(--space-1) var(--space-2);
  font-weight: var(--fw-semibold);
  background: var(--c-accent-soft);
  color: var(--c-accent);
  border-radius: var(--radius-sm);
}

.studio {
  display: grid;
  gap: var(--space-3);
}

.studio__preview {
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: var(--c-surface-warm);
  border: var(--border);
  border-radius: var(--radius);
}

.studio__preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.studio__panel {
  display: grid;
  gap: var(--space-3);
  align-content: start;
  padding: var(--space-3);
  border: var(--border);
  border-radius: var(--radius);
}

.studio__surfaces {
  display: grid;
  gap: var(--space-1);
}

.studio__surface {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-1) 0;
  border-bottom: var(--border);
}

.studio__surface > span:last-child {
  display: grid;
  font-size: var(--fs-14);
}

.studio__surface-label {
  font-weight: var(--fw-semibold);
  font-size: var(--fs-16);
}

.studio__swatch {
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border: var(--border);
  border-radius: var(--radius-sm);
}

.studio__disclaimer {
  margin-top: var(--space-3);
  font-size: var(--fs-14);
  color: var(--c-ink-muted);
}

@media (min-width: 1024px) {
  .studio {
    grid-template-columns: 1fr 340px;
    gap: var(--space-4);
  }
}
</style>
