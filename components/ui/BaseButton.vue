<script setup>
// Text CTA with a roll-over label (two stacked copies; hover slides to the second).
// Renders a NuxtLink (to), an anchor (href) or a native button.
// Primary and inverse variants frame the label with "+ … +".
// solid / solid-light are filled buttons (teal / cream).
const props = defineProps({
  to: { type: [String, Object], default: null },
  href: { type: String, default: null },
  variant: { type: String, default: 'primary' }, // primary | secondary | ghost | inverse | inverse-outline | solid | solid-light
  size: { type: String, default: 'md' }, // md | lg
  type: { type: String, default: 'button' },
  block: { type: Boolean, default: false },
})

const tag = computed(() => {
  if (props.to) return resolveComponent('NuxtLink')
  if (props.href) return 'a'
  return 'button'
})

const plus = computed(() => props.variant === 'primary' || props.variant === 'inverse')
</script>

<template>
  <component
    :is="tag"
    :to="to || undefined"
    :href="href || undefined"
    :type="!to && !href ? type : undefined"
    :class="['btn', 't-cta', `btn--${variant}`, `btn--${size}`, { 'btn--block': block }]"
  >
    <span class="roll">
      <span class="roll__in">
        <span><template v-if="plus">+ </template><slot /><template v-if="plus"> +</template></span>
        <span aria-hidden="true"
          ><template v-if="plus">+ </template><slot /><template v-if="plus"> +</template></span
        >
      </span>
    </span>
  </component>
</template>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px; /* touch target */
  padding: var(--space-1) 0;
  color: inherit;
  text-decoration: none;
  white-space: nowrap;
}

.btn--solid,
.btn--solid-light {
  padding: 12px 26px;
  border: 2px solid transparent;
  transition:
    background-color var(--dur-fast),
    color var(--dur-fast),
    border-color var(--dur-fast),
    transform var(--dur-fast);
}

.btn--solid {
  background: var(--c-accent);
  color: var(--c-on-accent);
  border-color: var(--c-accent);
}

.btn--solid:hover {
  background: var(--c-accent-hover);
  border-color: var(--c-accent-hover);
}

.btn--solid-light {
  background: var(--c-cream);
  color: var(--c-ink);
  border-color: var(--c-cream);
}

.btn--solid-light:hover {
  background: var(--c-white);
  border-color: var(--c-white);
}

.btn--solid:active,
.btn--solid-light:active {
  transform: translateY(1px);
}

.btn--solid.btn--lg,
.btn--solid-light.btn--lg {
  padding: 15px 30px;
}

.btn--lg {
  padding-block: 15px;
}

.btn--block {
  display: flex;
  width: 100%;
}

.btn--secondary,
.btn--ghost,
.btn--inverse-outline {
  opacity: 0.7;
  transition: opacity var(--dur-fast);
}

.btn--secondary:hover,
.btn--ghost:hover,
.btn--inverse-outline:hover {
  opacity: 1;
}
</style>
