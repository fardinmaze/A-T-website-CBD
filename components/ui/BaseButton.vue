<script setup>
// Renders a NuxtLink (to), an anchor (href) or a native button.
const props = defineProps({
  to: { type: [String, Object], default: null },
  href: { type: String, default: null },
  variant: { type: String, default: 'primary' }, // primary | secondary | ghost | inverse | inverse-outline
  size: { type: String, default: 'md' }, // md | lg
  type: { type: String, default: 'button' },
  block: { type: Boolean, default: false },
})

const tag = computed(() => {
  if (props.to) return resolveComponent('NuxtLink')
  if (props.href) return 'a'
  return 'button'
})
</script>

<template>
  <component
    :is="tag"
    :to="to || undefined"
    :href="href || undefined"
    :type="!to && !href ? type : undefined"
    :class="['btn', `btn--${variant}`, `btn--${size}`, { 'btn--block': block }]"
  >
    <slot />
  </component>
</template>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-1);
  min-height: 48px;
  padding: 0 var(--space-3);
  font-size: var(--fs-16);
  font-weight: var(--fw-semibold);
  line-height: 1.2;
  text-decoration: none;
  border: 1px solid var(--c-accent);
  border-radius: var(--radius-sm);
  transition:
    background-color var(--dur-fast) var(--ease),
    color var(--dur-fast) var(--ease),
    border-color var(--dur-fast) var(--ease);
}

.btn--lg {
  min-height: 56px;
  padding: 0 var(--space-4);
  font-size: var(--fs-18);
}

.btn--block {
  display: flex;
  width: 100%;
}

.btn--primary {
  background: var(--c-accent);
  color: var(--c-on-accent);
}

.btn--primary:hover {
  background: var(--c-accent-hover);
  border-color: var(--c-accent-hover);
}

.btn--secondary {
  background: transparent;
  color: var(--c-accent);
}

.btn--secondary:hover {
  background: var(--c-accent-soft);
}

.btn--inverse {
  background: var(--c-on-accent);
  border-color: var(--c-on-accent);
  color: var(--c-accent);
}

.btn--inverse:hover {
  background: var(--c-surface-warm);
}

.btn--inverse-outline {
  background: transparent;
  border-color: var(--c-on-dark-muted);
  color: var(--c-on-accent);
}

.btn--inverse-outline:hover {
  background: var(--c-grid-on-dark);
}

.btn--inverse:focus-visible,
.btn--inverse-outline:focus-visible {
  outline-color: var(--c-on-accent);
}

.btn--ghost {
  background: transparent;
  border-color: transparent;
  color: var(--c-accent);
  padding-inline: var(--space-1);
}

.btn--ghost:hover {
  background: var(--c-accent-soft);
}
</style>
