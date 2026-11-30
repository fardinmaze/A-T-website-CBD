// Site-wide smooth scrolling (GSAP ScrollSmoother), set up once in layouts/default.vue.
//
// - Needs the #smooth-wrapper > #smooth-content structure from the layout. Fixed UI (header,
//   mobile nav, scroll progress, blueprint grid) sits outside the wrapper.
// - `effects: true` enables data-speed parallax (hero and feature photos use data-speed="auto").
// - Only runs when the user has no reduced-motion preference; otherwise the page scrolls natively.
// - Without JS the wrapper divs are inert and the page scrolls normally.
import { onMounted, onUnmounted } from 'vue'

let smoother = null

/** The live ScrollSmoother instance, or null (reduced motion, SSR, not mounted yet). */
export const getSmoother = () => smoother

/** Pause or resume smoothing, e.g. while the mobile menu is open. */
export function pauseSmoothScroll(paused) {
  smoother?.paused(paused)
}

export function useSmoothScroll() {
  let mm
  let removeHook

  onMounted(() => {
    const nuxtApp = useNuxtApp()
    const { $gsap: gsap, $ScrollSmoother: ScrollSmoother, $ScrollTrigger: ScrollTrigger } = nuxtApp
    if (!gsap || !ScrollSmoother) return

    mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      smoother = ScrollSmoother.create({
        wrapper: '#smooth-wrapper',
        content: '#smooth-content',
        smooth: 1.1, // seconds to catch up: calm, unhurried
        smoothTouch: 0.1, // light smoothing on touch so it never feels laggy
        effects: true,
      })
      return () => {
        smoother?.kill()
        smoother = null
      }
    })

    // New page: jump to the top (no smooth travel) and re-measure triggers once it has rendered.
    removeHook = nuxtApp.hook('page:finish', () => {
      if (smoother) smoother.scrollTop(0)
      requestAnimationFrame(() => ScrollTrigger.refresh())
    })

    // Images change the page height as they load.
    window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true })
  })

  onUnmounted(() => {
    removeHook?.()
    mm?.revert()
  })
}
