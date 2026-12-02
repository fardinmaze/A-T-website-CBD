<script setup>
// The 3D preview. three.js is imported lazily on mount (utils/studio/viewer.js), so it never
// loads on other pages. Until it is ready — or if WebGL is unavailable — the static preview
// image stays in place and the rest of the Studio still works.
const props = defineProps({
  // surfaceId -> material object (from content/materials.json)
  selection: { type: Object, required: true },
  focus: { type: String, default: '' }, // surface to highlight; '' = show everything
  fallbackSrc: { type: String, required: true },
  label: { type: String, default: '3D preview of the kitchen' },
})
const emit = defineEmits(['pick', 'clear-focus'])

const views = [
  { id: 'overview', label: 'Overview' },
  { id: 'kitchen', label: 'Kitchen' },
  { id: 'island', label: 'Island' },
]

const canvasEl = ref(null)
const status = ref('loading') // loading | ready | failed
const view = ref('overview')
let viewer = null
let disposed = false

function apply() {
  if (!viewer) return
  viewer.setSelection(props.selection)
  viewer.setFocus(props.focus || null)
}

onMounted(async () => {
  try {
    const { createViewer } = await import('~/utils/studio/viewer.js')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const v = await createViewer({
      canvas: canvasEl.value,
      reducedMotion,
      onPick: (surface) => emit('pick', surface),
    })
    if (disposed) return v.dispose()
    viewer = v
    apply()
    status.value = 'ready'
  } catch (err) {
    console.warn('[Design Studio] 3D preview unavailable', err)
    status.value = 'failed'
  }
})

onUnmounted(() => {
  disposed = true
  viewer?.dispose()
  viewer = null
})

watch(() => props.selection, apply, { deep: true })
watch(
  () => props.focus,
  () => viewer?.setFocus(props.focus || null),
)

function setView(id) {
  view.value = id
  viewer?.setView(id)
}
</script>

<template>
  <div class="scene">
    <canvas
      ref="canvasEl"
      class="scene__canvas"
      :class="{ 'scene__canvas--on': status === 'ready' }"
      tabindex="0"
      role="img"
      :aria-label="`${label}. Drag to rotate, arrow keys to orbit, plus and minus to zoom.`"
    ></canvas>

    <NuxtImg
      v-if="status !== 'ready'"
      class="scene__fallback"
      :src="fallbackSrc"
      :alt="status === 'failed' ? 'Static preview: 3D view is not available on this device' : ''"
      width="1600"
      height="1000"
      sizes="xs:100vw lg:800px"
    />
    <p v-if="status === 'loading'" class="scene__badge t-mono" role="status">Loading 3D view…</p>
    <p v-else-if="status === 'failed'" class="scene__badge t-mono">
      3D view unavailable. You can still choose finishes below.
    </p>

    <div v-if="status === 'ready'" class="scene__tools">
      <div class="scene__views" role="group" aria-label="Camera view">
        <button
          v-for="v in views"
          :key="v.id"
          type="button"
          class="scene__btn t-cta"
          :aria-pressed="view === v.id"
          @click="setView(v.id)"
        >
          {{ v.label }}
        </button>
      </div>
      <button
        v-if="focus"
        type="button"
        class="scene__btn scene__show-all t-cta"
        @click="emit('clear-focus')"
      >
        Show all
      </button>
      <div class="scene__zoom" role="group" aria-label="Zoom">
        <button
          type="button"
          class="scene__btn t-cta"
          aria-label="Zoom in"
          @click="viewer?.zoom(0.85)"
        >
          +
        </button>
        <button
          type="button"
          class="scene__btn t-cta"
          aria-label="Zoom out"
          @click="viewer?.zoom(1.18)"
        >
          −
        </button>
      </div>
    </div>
    <p v-if="status === 'ready'" class="scene__hint t-mono">
      Drag to rotate · click a surface to focus it · click empty space to show all
    </p>
  </div>
</template>

<style scoped>
.scene {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: var(--c-surface-warm);
  border: var(--border);
}

.scene__canvas,
.scene__fallback {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.scene__canvas {
  opacity: 0;
  cursor: grab;
  transition: opacity 400ms var(--ease-out);
}

.scene__canvas--on {
  opacity: 1;
}

.scene__canvas:focus-visible {
  outline: var(--focus-ring);
  outline-offset: calc(var(--focus-offset) * -1);
}

.scene__fallback {
  object-fit: cover;
}

.scene__badge {
  position: absolute;
  left: var(--space-2);
  bottom: var(--space-2);
  padding: var(--space-half) var(--space-1);
  font-size: var(--fs-12);
  background: var(--c-surface);
  border: var(--border);
}

.scene__tools {
  position: absolute;
  top: var(--space-2);
  left: var(--space-2);
  right: var(--space-2);
  display: flex;
  justify-content: space-between;
  gap: var(--space-1);
  pointer-events: none;
}

.scene__views,
.scene__zoom {
  display: flex;
  background: var(--c-surface);
  border: var(--border);
  pointer-events: auto;
}

.scene__btn {
  min-width: 44px;
  min-height: 44px;
  padding: 0 var(--space-2);
  transition:
    background-color var(--dur-fast),
    color var(--dur-fast);
}

.scene__show-all {
  margin-inline: auto;
  pointer-events: auto;
  background: var(--c-surface);
  border: var(--border);
}

.scene__btn + .scene__btn {
  border-left: var(--border);
}

.scene__btn:hover {
  background: var(--c-surface-warm);
}

.scene__btn[aria-pressed='true'] {
  background: var(--c-ink);
  color: var(--c-on-dark);
}

.scene__btn:focus-visible {
  outline: var(--focus-ring);
  outline-offset: calc(var(--focus-offset) * -1);
}

.scene__hint {
  position: absolute;
  left: var(--space-2);
  bottom: var(--space-2);
  max-width: calc(100% - var(--space-4));
  padding: var(--space-half) var(--space-1);
  font-size: var(--fs-11);
  color: var(--c-ink-muted);
  background: var(--c-surface);
  border: var(--border);
  pointer-events: none;
}
</style>
