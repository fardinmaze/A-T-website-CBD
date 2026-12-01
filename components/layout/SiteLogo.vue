<script setup>
// The A&T logo as a single-colour shape (public/images/logo.svg, traced from the client's
// logo.webp): it takes the surrounding text colour, so it is ink on cream and white on dark,
// like the rest of the nav. Size it by setting `height` on the element (width follows).
// TODO: swap logo.svg for the client's original vector when it arrives.
defineProps({
  label: { type: String, default: 'A&T Cabinet Makers' },
  decorative: { type: Boolean, default: false },
})
</script>

<template>
  <span
    class="site-logo"
    :role="decorative ? undefined : 'img'"
    :aria-label="decorative ? undefined : label"
    :aria-hidden="decorative ? 'true' : undefined"
  ></span>
</template>

<style scoped>
.site-logo {
  display: block;
  height: 46px;
  aspect-ratio: 540 / 174;
  background: currentColor;
  -webkit-mask: url('/images/logo.svg') center / contain no-repeat;
  mask: url('/images/logo.svg') center / contain no-repeat;
}
</style>
