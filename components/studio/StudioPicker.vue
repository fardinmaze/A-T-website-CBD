<script setup>
// Surface tabs + material swatches for the active surface + starter looks.
// Swatches are native radio inputs, so arrow keys, focus and screen readers work for free.
const props = defineProps({
  rows: { type: Array, required: true }, // [{ id, label, material }]
  active: { type: String, required: true },
  focus: { type: String, default: '' }, // highlighted surface; others fade
  presets: { type: Array, default: () => [] },
  selection: { type: Object, required: true }, // surfaceId -> material id
})
const emit = defineEmits(['update:active', 'clear-focus', 'select', 'preset'])

const uid = useId()
const options = computed(() => materialsForSurface(props.active))
const activeRow = computed(() => props.rows.find((r) => r.id === props.active))

const tabEls = ref([])
function onTabKey(e, index) {
  const last = props.rows.length - 1
  let next = null
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = index === last ? 0 : index + 1
  else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = index === 0 ? last : index - 1
  else if (e.key === 'Home') next = 0
  else if (e.key === 'End') next = last
  if (next === null) return
  e.preventDefault()
  emit('update:active', props.rows[next].id)
  nextTick(() => tabEls.value[next]?.focus())
}

const isPreset = (p) => props.rows.every((r) => props.selection[r.id] === p.selection[r.id])
</script>

<template>
  <div class="picker">
    <div v-if="presets.length" class="picker__block" :class="{ 'is-dim': focus }">
      <h2 class="picker__title t-cta">Starter looks</h2>
      <ul role="list" class="picker__presets">
        <li v-for="p in presets" :key="p.id">
          <button
            type="button"
            class="picker__preset"
            :aria-pressed="isPreset(p)"
            :title="p.description"
            @click="emit('preset', p)"
          >
            {{ p.name }}
          </button>
        </li>
      </ul>
    </div>

    <div class="picker__block">
      <div class="picker__head">
        <h2 :id="`${uid}-surfaces`" class="picker__title t-cta">Surface</h2>
        <button v-if="focus" type="button" class="picker__clear t-cta" @click="emit('clear-focus')">
          Show all
        </button>
      </div>
      <div role="tablist" :aria-labelledby="`${uid}-surfaces`" class="picker__tabs">
        <button
          v-for="(r, i) in rows"
          :id="`${uid}-tab-${r.id}`"
          :key="r.id"
          :ref="(el) => (tabEls[i] = el)"
          type="button"
          role="tab"
          class="picker__tab"
          :class="{ 'is-dim': focus && focus !== r.id, 'is-focus': focus === r.id }"
          :aria-selected="active === r.id"
          :aria-controls="`${uid}-panel`"
          :tabindex="active === r.id ? 0 : -1"
          @click="emit('update:active', r.id)"
          @keydown="onTabKey($event, i)"
        >
          <span
            class="picker__chip"
            :style="{ backgroundColor: r.material?.hex }"
            aria-hidden="true"
          ></span>
          <span class="picker__tab-text">
            <span class="picker__tab-label">{{ r.label }}</span>
            <span class="picker__tab-name">{{ r.material?.name }}</span>
          </span>
        </button>
      </div>
    </div>

    <div
      :id="`${uid}-panel`"
      role="tabpanel"
      :aria-labelledby="`${uid}-tab-${active}`"
      class="picker__block picker__finish"
      :class="{ 'is-focus': focus && focus === active }"
    >
      <fieldset class="picker__fieldset">
        <legend class="picker__title t-cta">{{ activeRow?.label }} finish</legend>
        <ul role="list" class="picker__swatches">
          <li v-for="m in options" :key="m.id">
            <label class="swatch">
              <input
                class="swatch__input"
                type="radio"
                :name="`${uid}-material`"
                :value="m.id"
                :checked="selection[active] === m.id"
                @change="emit('select', { surface: active, material: m.id })"
              />
              <span
                class="swatch__chip"
                :style="{ backgroundColor: m.hex }"
                aria-hidden="true"
              ></span>
              <span class="swatch__name">{{ m.name }}</span>
              <span class="swatch__cat tag">{{ m.category }}</span>
            </label>
          </li>
        </ul>
      </fieldset>
    </div>
  </div>
</template>

<style scoped>
.picker {
  display: grid;
  gap: var(--space-4);
  align-content: start;
}

.picker__block {
  display: grid;
  gap: var(--space-2);
}

.picker__title {
  padding: 0;
  font-size: var(--fs-12);
  letter-spacing: 0.08em;
}

.picker__fieldset {
  min-width: 0;
  padding: 0;
  border: 0;
}

.picker__fieldset > .picker__title {
  float: left;
  width: 100%;
  margin-bottom: var(--space-2);
}

.picker__fieldset > .picker__swatches {
  clear: both;
}

.picker__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.picker__clear {
  min-height: 44px;
  padding: 0 var(--space-1);
  text-decoration: underline;
  text-underline-offset: 4px;
}

.picker__clear:focus-visible {
  outline: var(--focus-ring);
  outline-offset: var(--focus-offset);
}

/* Focus mode: everything but the highlighted surface fades back (opacity only). */
.is-dim {
  opacity: 0.35;
}

.picker__block,
.picker__tab {
  transition:
    opacity 260ms var(--ease-out),
    background-color var(--dur-fast);
}

.picker__finish.is-focus {
  padding: var(--space-2);
  margin: calc(var(--space-2) * -1);
  outline: 2px solid var(--c-ink);
}

@media (prefers-reduced-motion: reduce) {
  .picker__block,
  .picker__tab {
    transition: none;
  }
}

.picker__presets {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-1);
}

.picker__preset {
  min-height: 44px;
  padding: 0 var(--space-2);
  font-size: var(--fs-13);
  border: var(--border);
  transition:
    background-color var(--dur-fast),
    color var(--dur-fast);
}

.picker__preset:hover {
  background: var(--c-surface-warm);
}

.picker__preset[aria-pressed='true'] {
  background: var(--c-ink);
  color: var(--c-on-dark);
}

.picker__tabs {
  display: grid;
  gap: 0;
  grid-template-columns: repeat(2, 1fr);
  border-top: var(--border);
  border-left: var(--border);
}

.picker__tab {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  min-height: 56px;
  padding: var(--space-1);
  text-align: left;
  border-right: var(--border);
  border-bottom: var(--border);
}

.picker__tab:hover {
  background: var(--c-surface-warm);
}

.picker__tab[aria-selected='true'] {
  background: var(--c-ink);
  color: var(--c-on-dark);
}

.picker__tab-text {
  display: grid;
  min-width: 0;
  line-height: 1.3;
}

.picker__tab-label {
  font-size: var(--fs-13);
  font-weight: var(--fw-medium);
}

.picker__tab-name {
  overflow: hidden;
  font-size: var(--fs-12);
  white-space: nowrap;
  text-overflow: ellipsis;
  opacity: 0.75;
}

.picker__chip {
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  border: var(--border);
}

.picker__tab[aria-selected='true'] .picker__chip {
  border: var(--border-dark);
}

.picker__tab:focus-visible {
  outline: var(--focus-ring);
  outline-offset: calc(var(--focus-offset) * -1);
}

.picker__preset:focus-visible {
  outline: var(--focus-ring);
  outline-offset: var(--focus-offset);
}

.picker__swatches {
  display: grid;
  gap: var(--space-1);
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
}

.swatch {
  position: relative;
  display: grid;
  gap: var(--space-half);
  height: 100%;
  padding: var(--space-1);
  cursor: pointer;
  border: var(--border);
  transition: border-color var(--dur-fast);
}

.swatch:hover {
  border-color: var(--c-ink);
}

.swatch__input {
  position: absolute;
  inset: 0;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}

.swatch__chip {
  display: block;
  aspect-ratio: 5 / 3;
  border: var(--border);
}

.swatch__name {
  font-size: var(--fs-13);
  line-height: 1.35;
}

.swatch__cat {
  justify-self: start;
}

.swatch:has(.swatch__input:checked) {
  border-color: var(--c-ink);
  outline: 1px solid var(--c-ink);
}

.swatch:has(.swatch__input:focus-visible) {
  outline: var(--focus-ring);
  outline-offset: var(--focus-offset);
}
</style>
