// Scroll reveal for section headings and card grids.
//
//   const el = ref(null)
//   useReveal(el)                       // reveals the element's direct children
//   useReveal(el, { selector: '.card' }) // reveals matching descendants (batched, staggered)
//
// Hidden states are set from JS only, so content stays visible with JS disabled.
// With prefers-reduced-motion: reduce, nothing animates.
import { onMounted, onUnmounted } from 'vue'

export function useReveal(target, options = {}) {
  const { selector = null, y = 24, duration = 0.6, stagger = 0.08, start = 'top 80%' } = options
  let ctx
  let mm

  onMounted(() => {
    const { $gsap: gsap, $ScrollTrigger: ScrollTrigger } = useNuxtApp()
    const root = target.value?.$el || target.value
    if (!gsap || !root) return

    ctx = gsap.context(() => {
      mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const items = selector
          ? gsap.utils.toArray(root.querySelectorAll(selector))
          : gsap.utils.toArray(root.children)
        if (!items.length) return

        gsap.set(items, { opacity: 0, y })
        ScrollTrigger.batch(items, {
          start,
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration,
              ease: 'power2.out',
              stagger,
              overwrite: true,
            }),
        })
      })
    }, root)
  })

  onUnmounted(() => {
    mm?.revert()
    ctx?.revert()
  })
}
