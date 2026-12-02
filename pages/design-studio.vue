<script setup>
// Design Studio: a 3D island kitchen where visitors swap finishes per surface, then send the
// selection with their quote request. State: composables/useStudio.js. The selection lives in
// `?design=` so a design can be shared or reloaded; the static HTML always shows the defaults.
const { getMaterial } = useContent()
const studio = useStudio('island')
const { template, selection, rows, design, isDefault } = studio

const active = ref(template.surfaces[0].id)
// The surface being highlighted ('' = nothing focused). A click on the 3D view or on the panel
// sets it, and both sides fade everything else.
const focus = ref('')
const announcement = ref('')
const mounted = ref(false)

// Material objects per surface, for the 3D scene.
const sceneSelection = computed(() =>
  Object.fromEntries(template.surfaces.map((s) => [s.id, getMaterial(selection[s.id])])),
)

onMounted(() => {
  const incoming = new URLSearchParams(window.location.search).get('design')
  if (incoming) studio.restore(incoming)
  mounted.value = true
  window.addEventListener('keydown', onEscape)
})
onUnmounted(() => window.removeEventListener('keydown', onEscape))

function onEscape(e) {
  if (e.key === 'Escape' && focus.value) clearFocus()
}

// Keep the address bar in step with the design (no navigation, no history entries).
watch(design, (value) => {
  if (!mounted.value) return
  const url = new URL(window.location.href)
  if (isDefault.value) url.searchParams.delete('design')
  else url.searchParams.set('design', value)
  window.history.replaceState(window.history.state, '', url)
})

function say(text) {
  announcement.value = ''
  nextTick(() => (announcement.value = text))
}

function onSelect({ surface, material }) {
  if (!studio.select(surface, material)) return
  const label = template.surfaces.find((s) => s.id === surface)?.label
  say(`${label} set to ${getMaterial(material)?.name}.`)
}

function onPreset(preset) {
  studio.apply(preset.selection)
  say(`Applied the ${preset.name} look.`)
}

function labelOf(surface) {
  return template.surfaces.find((s) => s.id === surface)?.label
}

// Clicking a surface in the 3D view: focus it, or clear focus when empty space is clicked.
function onPick(surface) {
  if (!surface) return clearFocus()
  focusSurface(surface)
}

// Clicking a surface tab in the panel (or a surface in 3D) focuses that surface on both sides.
function focusSurface(surface) {
  active.value = surface
  focus.value = surface
  say(`${labelOf(surface)} highlighted. Choose a finish.`)
}

function clearFocus() {
  if (!focus.value) return
  focus.value = ''
  say('Showing all surfaces.')
}

function onReset() {
  studio.reset()
  say('Design reset to the starting finishes.')
}

async function onCopy() {
  const url = new URL(window.location.href)
  url.searchParams.set('design', design.value)
  try {
    await navigator.clipboard.writeText(url.toString())
    say('Link copied to the clipboard.')
  } catch {
    say('Could not copy automatically. Copy the link from the address bar.')
  }
}

useSeoMeta({
  title: 'Design Studio',
  ogTitle: 'Design Studio | A&T Cabinet Makers',
  description:
    'Preview cabinet colours, benchtops, splashbacks and handles on a 3D island kitchen, then send your selection with your consultation request.',
  ogDescription:
    'Try cabinet colours and finishes on a 3D island kitchen before your consultation.',
})
</script>

<template>
  <div>
    <header class="page-header">
      <div class="container">
        <p class="eyebrow">Design Studio</p>
        <h1>Design Studio</h1>
        <p class="lead">
          Try colours and finishes on a sample {{ template.name.toLowerCase() }}, then send your
          favourite combination with your consultation request.
        </p>
      </div>
    </header>

    <section class="section" aria-label="Design your kitchen">
      <div class="container studio">
        <div class="studio__stage">
          <StudioScene
            class="studio__scene"
            :selection="sceneSelection"
            :focus="focus"
            :fallback-src="template.previewImage"
            :label="`3D preview of the ${template.name.toLowerCase()}`"
            @pick="onPick"
            @clear-focus="clearFocus"
          />
        </div>

        <div class="studio__side">
          <StudioPicker
            :active="active"
            :focus="focus"
            :rows="rows"
            :selection="selection"
            :presets="template.presets"
            @update:active="focusSurface"
            @clear-focus="clearFocus"
            @select="onSelect"
            @preset="onPreset"
          />
          <StudioSummary
            :rows="rows"
            :design="design"
            :is-default="isDefault"
            :focus="focus"
            @reset="onReset"
            @copy="onCopy"
          />
        </div>
      </div>

      <div class="container">
        <p class="studio__disclaimer">
          Colours and finishes are indicative only. Final design, dimensions, price and availability
          are confirmed during consultation.
        </p>
      </div>

      <p class="visually-hidden" role="status" aria-live="polite">{{ announcement }}</p>
    </section>
  </div>
</template>

<style scoped>
.studio {
  display: grid;
  gap: var(--space-5);
}

.studio__side {
  display: grid;
  gap: var(--space-5);
  align-content: start;
}

.studio__disclaimer {
  margin-top: var(--space-4);
  font-size: var(--fs-13);
  color: var(--c-ink-muted);
}

@media (min-width: 1024px) {
  .studio {
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    gap: var(--space-6);
  }

  .studio__scene {
    position: sticky;
    top: calc(var(--header-height) + var(--space-3));
  }
}
</style>
