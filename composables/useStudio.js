// Design Studio state: the chosen material per surface of a template.
//
// The selection is serialised to one compact, URL-safe string so it can travel in
// `?design=` and in the quote form's hidden `design` field:
//
//   island.laminate-white-matt.laminate-white-matt.timber-oak-natural.stone-calacatta-quartz…
//   └ template id, then one material id per surface, in the template's surface order.
//
// Material ids never contain a dot, so `.` is a safe separator. Anything unknown or
// incompatible with its surface falls back to that surface's default, so a stale or
// hand-edited link can never break the page.
import { reactive, computed } from 'vue'

export const DEFAULT_TEMPLATE_ID = 'island'
const SEP = '.'

function defaultSelection(template) {
  return Object.fromEntries(template.surfaces.map((s) => [s.id, s.defaultMaterial]))
}

/** Materials allowed on a surface, in catalogue order. */
export function materialsForSurface(surfaceId) {
  const { materials } = useContent()
  return materials.filter((m) => m.compatibleSurfaces.includes(surfaceId))
}

/** Keep only valid choices; fill the rest from defaults. Returns a fresh object. */
export function normaliseSelection(template, selection = {}) {
  const { getMaterial } = useContent()
  const out = defaultSelection(template)
  for (const s of template.surfaces) {
    const m = getMaterial(selection[s.id])
    if (m && m.compatibleSurfaces.includes(s.id)) out[s.id] = m.id
  }
  return out
}

export function serializeDesign(template, selection) {
  return [template.id, ...template.surfaces.map((s) => selection[s.id])].join(SEP)
}

/** `design` string -> { template, selection }, or null when it doesn't name a known template. */
export function parseDesign(design) {
  if (typeof design !== 'string' || !design) return null
  const { getTemplate } = useContent()
  const [templateId, ...ids] = design.split(SEP)
  const template = getTemplate(templateId)
  if (!template) return null
  const raw = Object.fromEntries(template.surfaces.map((s, i) => [s.id, ids[i]]))
  return { template, selection: normaliseSelection(template, raw) }
}

/** Human-readable rows for a `design` string: [{ id, label, name, supplierRef }]. */
export function describeDesign(design) {
  const parsed = parseDesign(design)
  if (!parsed) return null
  const { getMaterial } = useContent()
  return parsed.template.surfaces.map((s) => {
    const m = getMaterial(parsed.selection[s.id])
    return { id: s.id, label: s.label, name: m?.name ?? '', supplierRef: m?.supplierRef ?? '' }
  })
}

/** One line for emails and the quote payload: "Upper cabinets: Matt white; Island: …". */
export function designToText(design) {
  const rows = describeDesign(design)
  return rows ? rows.map((r) => `${r.label}: ${r.name}`).join('; ') : ''
}

export function useStudio(templateId = DEFAULT_TEMPLATE_ID) {
  const { getTemplate, getMaterial } = useContent()
  const template = getTemplate(templateId)
  const selection = reactive(defaultSelection(template))

  const rows = computed(() =>
    template.surfaces.map((s) => ({ ...s, material: getMaterial(selection[s.id]) })),
  )
  const design = computed(() => serializeDesign(template, selection))
  const isDefault = computed(() =>
    template.surfaces.every((s) => selection[s.id] === s.defaultMaterial),
  )

  function select(surfaceId, materialId) {
    const m = getMaterial(materialId)
    if (!m || !m.compatibleSurfaces.includes(surfaceId) || !(surfaceId in selection)) return false
    selection[surfaceId] = materialId
    return true
  }

  function apply(next) {
    Object.assign(selection, normaliseSelection(template, next))
  }

  function reset() {
    Object.assign(selection, defaultSelection(template))
  }

  /** Restore from a `design` string (URL or form). Returns true when it was understood. */
  function restore(value) {
    const parsed = parseDesign(value)
    if (!parsed || parsed.template.id !== template.id) return false
    apply(parsed.selection)
    return true
  }

  return { template, selection, rows, design, isDefault, select, apply, reset, restore }
}
