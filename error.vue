<script setup>
const props = defineProps({
  error: { type: Object, default: () => ({}) },
})

const is404 = computed(() => props.error?.statusCode === 404)

useSeoMeta({
  title: is404.value ? 'Page not found' : 'Something went wrong',
  description: 'The page you were looking for could not be found.',
  robots: 'noindex, nofollow',
})

const home = () => clearError({ redirect: '/' })
</script>

<template>
  <NuxtLayout>
    <section class="section">
      <div class="container error">
        <p class="eyebrow">{{ error?.statusCode || 'Error' }}</p>
        <h1>{{ is404 ? "We couldn't find that page" : 'Something went wrong' }}</h1>
        <p class="lead">
          {{
            is404
              ? "It may have moved, or the link might be measured a little off. Let's get you back on track."
              : 'Please try again in a moment, or head back to the homepage.'
          }}
        </p>
        <div class="error__actions">
          <UiBaseButton @click="home">Back to the homepage</UiBaseButton>
          <UiBaseButton to="/projects" variant="secondary">Browse projects</UiBaseButton>
          <UiBaseButton to="/contact" variant="ghost">Contact us</UiBaseButton>
        </div>
      </div>
    </section>
  </NuxtLayout>
</template>

<style scoped>
.error {
  display: grid;
  gap: var(--space-3);
  justify-items: start;
  padding-block: var(--space-8);
}

.error .lead {
  max-width: 56ch;
}

.error__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}
</style>
