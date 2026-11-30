// GSAP is client-only. Registers ScrollTrigger, ScrollSmoother and Flip and exposes them as
// useNuxtApp().$gsap / $ScrollTrigger / $ScrollSmoother / $Flip.
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollSmoother } from 'gsap/ScrollSmoother'
import { Flip } from 'gsap/Flip'

export default defineNuxtPlugin(() => {
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother, Flip)
  gsap.defaults({ ease: 'power2.out', duration: 0.6 })

  return {
    provide: {
      gsap,
      ScrollTrigger,
      ScrollSmoother,
      Flip,
    },
  }
})
