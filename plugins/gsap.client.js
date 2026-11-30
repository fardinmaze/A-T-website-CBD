// GSAP is client-only. Registers ScrollTrigger and Flip and exposes them as
// useNuxtApp().$gsap / $ScrollTrigger / $Flip.
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Flip } from 'gsap/Flip'

export default defineNuxtPlugin(() => {
  gsap.registerPlugin(ScrollTrigger, Flip)
  gsap.defaults({ ease: 'power2.out', duration: 0.6 })

  return {
    provide: {
      gsap,
      ScrollTrigger,
      Flip,
    },
  }
})
