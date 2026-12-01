// Footer "curtain" reveal: when the footer fits inside the viewport, it is fixed to the bottom
// behind the page and the page gets a matching bottom margin, so scrolling to the end slides
// the page up and uncovers it. When the footer is taller than the screen (small or short
// screens, long forms) it stays in normal flow. Without JS the footer is simply in flow.
import { onMounted, onUnmounted } from 'vue'

export function useFooterCurtain() {
  const nuxtApp = useNuxtApp()
  let raf

  const measure = () => {
    cancelAnimationFrame(raf)
    raf = requestAnimationFrame(() => {
      const html = document.documentElement
      const footer = document.getElementById('site-footer')
      if (!footer) return
      // Measure in flow so the reading is not affected by the fixed state.
      html.classList.remove('has-curtain')
      const h = footer.offsetHeight
      const fits = h <= window.innerHeight && window.innerWidth >= 768
      html.style.setProperty('--footer-h', `${h}px`)
      html.classList.toggle('has-curtain', fits)
      nuxtApp.$ScrollTrigger?.refresh()
    })
  }

  onMounted(() => {
    measure()
    window.addEventListener('resize', measure)
    window.addEventListener('load', measure, { once: true })
    document.fonts?.ready.then(measure)
    // The footer's form block changes with the route (it is dropped on /contact).
    nuxtApp.hook('page:finish', () => setTimeout(measure, 50))
  })

  onUnmounted(() => {
    window.removeEventListener('resize', measure)
    document.documentElement.classList.remove('has-curtain')
  })
}
