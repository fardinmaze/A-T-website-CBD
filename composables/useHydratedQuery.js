// Query params are not part of a pre-rendered page, so the static HTML always renders
// the unfiltered state. This returns `{}` until the app has mounted, then the live
// route.query — avoiding hydration mismatches on statically generated pages.
import { ref, computed, onMounted } from 'vue'

export function useHydratedQuery() {
  const route = useRoute()
  const ready = ref(false)
  onMounted(() => {
    ready.value = true
  })
  return computed(() => (ready.value ? route.query : {}))
}
