<script setup>
// Design Studio teaser, laid out like an editorial "single portrait" moment: a giant title sits
// behind a tall photo, arrives above it, then slides down behind it as you scroll; the heading,
// paragraph and link sit underneath.
const root = ref(null)
const giant = 'Design Studio'
let ctx
let mm

onMounted(() => {
  const { $gsap: gsap, $ScrollTrigger: ScrollTrigger } = useNuxtApp()
  if (!gsap || !root.value) return
  ctx = gsap.context(() => {
    mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const letters = gsap.utils.shuffle([...root.value.querySelectorAll('.mh__letter')])
      gsap.set(letters, { opacity: 0 })
      gsap.set('.mh__foot', { opacity: 0 })
      const tl = gsap
        .timeline({ paused: true })
        .to(letters, { opacity: 1, duration: 0.3, stagger: { each: 0.028 }, ease: 'power1.out' })
        .from('.mh__photo', { yPercent: 8, opacity: 0, duration: 0.9, ease: 'power3.out' }, '-=.55')
        .to('.mh__foot', { opacity: 1, duration: 0.6, ease: 'power2.out' }, '-=.35')
      ScrollTrigger.create({
        trigger: root.value,
        start: 'top 55%',
        onEnter: () => tl.play(),
        onLeaveBack: () => tl.reverse(),
      })
      gsap.fromTo(
        '.mh__giant',
        { yPercent: -105 },
        {
          yPercent: 18,
          ease: 'none',
          scrollTrigger: { trigger: root.value, start: 'top 78%', end: 'bottom 55%', scrub: 0.5 },
        },
      )
      gsap.fromTo(
        '.mh__photo img',
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: root.value,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      )
    })
  }, root.value)
})

onUnmounted(() => {
  mm?.revert()
  ctx?.revert()
})
</script>

<template>
  <div ref="root" class="mh">
    <div class="mh__stage">
      <p class="mh__title" aria-hidden="true">
        <span class="mh__giant t-display"
          ><span v-for="(ch, i) in giant.toUpperCase().split('')" :key="i" class="mh__letter">{{
            ch === ' ' ? '' : ch
          }}</span></span
        >
      </p>
      <figure class="mh__photo">
        <NuxtImg
          preset="photo"
          src="/images/photos/kitchen-black-white-island.jpg"
          alt="Island kitchen with black overheads, a white island and timber stools, the kind of layout you can try in the Design Studio"
          width="760"
          height="1140"
          fit="cover"
          sizes="xs:240px lg:380px"
          loading="lazy"
        />
      </figure>
    </div>

    <div class="mh__foot">
      <p class="eyebrow">Design Studio</p>
      <h2 class="mh__heading">Try colours and finishes before you book</h2>
      <p class="mh__para t-mono">
        Swap cabinet colours, benchtops, splashbacks and handles on a sample island kitchen, then
        send your favourite combination with your consultation request.
      </p>
      <UiBaseButton to="/design-studio">Open the Design Studio</UiBaseButton>
    </div>
  </div>
</template>

<style scoped>
.mh {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: clamp(2rem, 5vh, 3.6rem);
  min-height: 100vh;
  padding: 12vh var(--gutter) 8vh;
}

.mh__stage {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
}

.mh__title {
  position: absolute;
  inset: 0;
  z-index: 1;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  pointer-events: none;
}

.mh__giant {
  font-size: min(6vw, 92px);
  line-height: 1;
  white-space: nowrap;
}

.mh__letter {
  min-width: 0.3em;
  display: inline-block;
}

.mh__photo {
  position: relative;
  z-index: 2;
  width: clamp(240px, 23vw, 380px);
  aspect-ratio: 2 / 3;
  overflow: hidden;
  background: var(--c-photo);
}

.mh__photo img {
  width: 100%;
  height: 112%;
  margin-top: -6%;
  object-fit: cover;
}

.mh__foot {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.1rem;
  text-align: center;
}

.mh__heading {
  max-width: 22ch;
}

.mh__para {
  max-width: 46ch;
  color: var(--c-ink-muted);
}

@media (max-width: 640px) {
  .mh__giant {
    font-size: 9vw;
  }
}
</style>
