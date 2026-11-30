<script setup>
// Thin brand-teal line along the top edge that fills as you scroll: a quiet "where am I" cue.
const bar = ref(null)
let ctx

onMounted(() => {
  const { $gsap: gsap } = useNuxtApp()
  if (!gsap || !bar.value) return
  ctx = gsap.context(() => {
    gsap.fromTo(
      bar.value,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: document.documentElement, start: 0, end: 'max', scrub: 0.3 },
      },
    )
  })
})

onUnmounted(() => ctx?.revert())
</script>

<template>
  <div class="progress" aria-hidden="true">
    <div ref="bar" class="progress__bar"></div>
  </div>
</template>

<style scoped>
.progress {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 60;
  height: 2px;
  pointer-events: none;
}

.progress__bar {
  height: 100%;
  background: var(--c-accent);
  transform: scaleX(0);
  transform-origin: 0 50%;
}
</style>
