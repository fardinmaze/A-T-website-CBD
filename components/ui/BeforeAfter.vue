<script setup>
// Before/after comparison. A native range input drives the split, so it works with
// keyboard (arrows, Home/End, PageUp/PageDown), touch and screen readers.
// Without JS both images are still in the page source with alt text.
const props = defineProps({
  before: { type: String, required: true },
  after: { type: String, required: true },
  beforeAlt: { type: String, required: true },
  afterAlt: { type: String, required: true },
  width: { type: Number, default: 1200 },
  height: { type: Number, default: 800 },
  label: { type: String, default: 'Compare before and after' },
})

const position = ref(50)
const id = useId()
const valueText = computed(
  () => `${Math.round(position.value)}% after, ${100 - Math.round(position.value)}% before`,
)
const clip = computed(() => `inset(0 ${100 - position.value}% 0 0)`)
const ratio = computed(() => `${props.width} / ${props.height}`)
</script>

<template>
  <figure class="ba">
    <div class="ba__frame" :style="{ aspectRatio: ratio }">
      <NuxtImg
        :src="before"
        :alt="beforeAlt"
        :width="width"
        :height="height"
        class="ba__img"
        loading="lazy"
      />
      <div class="ba__after" :style="{ clipPath: clip }">
        <NuxtImg
          :src="after"
          :alt="afterAlt"
          :width="width"
          :height="height"
          class="ba__img"
          loading="lazy"
        />
      </div>
      <div class="ba__handle" :style="{ left: `${position}%` }" aria-hidden="true">
        <span class="ba__knob"></span>
      </div>
      <span class="ba__tag ba__tag--after" aria-hidden="true">After</span>
      <span class="ba__tag ba__tag--before" aria-hidden="true">Before</span>
      <label :for="id" class="visually-hidden">{{ label }}</label>
      <input
        :id="id"
        v-model.number="position"
        class="ba__range"
        type="range"
        min="0"
        max="100"
        step="1"
        :aria-valuetext="valueText"
      />
    </div>
    <figcaption class="ba__caption">
      Drag the handle or use the arrow keys to compare before and after.
    </figcaption>
  </figure>
</template>

<style scoped>
.ba__frame {
  position: relative;
  overflow: hidden;
  border: var(--border);
  border-radius: var(--radius);
  background: var(--c-surface-warm);
  touch-action: pan-y;
}

.ba__img,
.ba__after {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.ba__after :deep(img) {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.ba__handle {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 2px;
  margin-left: -1px;
  background: var(--c-surface);
  pointer-events: none;
}

.ba__knob {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 40px;
  height: 40px;
  transform: translate(-50%, -50%);
  background: var(--c-accent);
  border: 2px solid var(--c-surface);
  border-radius: 50%;
}

.ba__tag {
  position: absolute;
  top: var(--space-2);
  padding: var(--space-half) var(--space-1);
  font-size: var(--fs-14);
  font-weight: var(--fw-semibold);
  background: var(--c-surface);
  color: var(--c-ink);
  border-radius: var(--radius-sm);
  pointer-events: none;
}

.ba__tag--after {
  left: var(--space-2);
}

.ba__tag--before {
  right: var(--space-2);
}

/* The real control: a full-size transparent range input over the images. */
.ba__range {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: ew-resize;
}

.ba__frame:has(.ba__range:focus-visible) {
  outline: var(--focus-ring);
  outline-offset: var(--focus-offset);
}

.ba__caption {
  margin-top: var(--space-1);
  font-size: var(--fs-14);
  color: var(--c-ink-muted);
}
</style>
