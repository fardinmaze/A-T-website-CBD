<script setup>
// Quote / consultation request form.
// - Client-side validation with field-level errors (aria-invalid + aria-describedby)
//   and a focusable error summary.
// - `design` is a hidden field filled from ?design= (set by the Design Studio later).
// - `website` is a honeypot: real people never see or fill it.
const props = defineProps({
  design: { type: String, default: '' },
})

const budgetOptions = [
  'Under $15,000',
  '$15,000 to $30,000',
  '$30,000 to $50,000',
  '$50,000 to $80,000',
  'Over $80,000',
  'Not sure yet',
]
const sourceOptions = [
  'A friend or family member referred me',
  "I'm a returning client",
  'Google search',
  'Facebook or Instagram',
  'Houzz',
  'Other',
]
const timeframeOptions = [
  'As soon as possible',
  'In the next 3 months',
  'In 3 to 6 months',
  'In 6 to 12 months',
  'Just researching',
]

const form = reactive({
  name: '',
  email: '',
  phone: '',
  suburb: '',
  budget: '',
  timeframe: '',
  message: '',
  source: '',
  design: props.design,
  website: '', // honeypot
})

watch(
  () => props.design,
  (v) => (form.design = v),
)

const designRows = computed(() => describeDesign(form.design))

const errors = reactive({})
const submitted = ref(false)
const status = ref('idle') // idle | sending | sent | error
const summary = ref(null)

const labels = {
  name: 'Name',
  email: 'Email',
  phone: 'Phone',
  suburb: 'Suburb',
  budget: 'Budget range',
  timeframe: 'Timeframe',
  message: 'Project details',
}

const rules = {
  name: (v) => (v.trim().length >= 2 ? '' : 'Enter your name.'),
  email: (v) =>
    !v.trim()
      ? 'Enter your email address.'
      : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
        ? ''
        : 'Enter an email address like name@example.com.',
  phone: (v) => {
    const digits = v.replace(/[^\d]/g, '')
    if (!digits) return 'Enter your phone number.'
    return digits.length >= 8 && digits.length <= 12
      ? ''
      : 'Enter a phone number like 0400 000 000.'
  },
  suburb: (v) => (v.trim() ? '' : 'Enter your suburb.'),
  budget: (v) => (v ? '' : 'Choose a budget range.'),
  timeframe: (v) => (v ? '' : 'Choose a timeframe.'),
  message: () => '',
}

function validateField(key) {
  const msg = rules[key](form[key])
  if (msg) errors[key] = msg
  else delete errors[key]
}

function validateAll() {
  Object.keys(rules).forEach(validateField)
  return Object.keys(errors).length === 0
}

function onBlur(key) {
  if (submitted.value) validateField(key)
}

const errorList = computed(() => Object.keys(rules).filter((k) => errors[k]))

const describedBy = (key, hint) =>
  [hint ? `${key}-hint` : null, errors[key] ? `${key}-error` : null].filter(Boolean).join(' ') ||
  undefined

// TODO: replace with the real submission (form backend, email service or CRM endpoint).
// Should POST `form` (minus `website`) and handle network errors.
async function submitQuote(payload) {
  console.info('[QuoteForm] stub submission', payload)
  return { ok: true }
}

async function onSubmit() {
  submitted.value = true
  if (form.website) {
    // Honeypot filled: pretend success, send nothing.
    status.value = 'sent'
    return
  }
  if (!validateAll()) {
    await nextTick()
    summary.value?.focus()
    return
  }
  status.value = 'sending'
  try {
    // eslint-disable-next-line no-unused-vars
    const { website, ...payload } = form
    // Readable copy of the Studio selection so the team doesn't have to decode the link code.
    payload.designSummary = designToText(form.design)
    const res = await submitQuote(payload)
    status.value = res.ok ? 'sent' : 'error'
  } catch {
    status.value = 'error'
  }
}
</script>

<template>
  <div class="quote-form">
    <div v-if="status === 'sent'" class="quote-form__success" role="status">
      <h2 class="h3">Thanks, we've got your request</h2>
      <p>We'll be in touch within one business day to arrange your consultation.</p>
    </div>

    <form v-else novalidate @submit.prevent="onSubmit">
      <div
        v-if="submitted && errorList.length"
        ref="summary"
        class="quote-form__summary"
        role="alert"
        tabindex="-1"
      >
        <h2 class="h4">Please fix {{ errorList.length === 1 ? 'this' : 'these' }} to continue:</h2>
        <ul>
          <li v-for="key in errorList" :key="key">
            <a :href="`#field-${key}`">{{ labels[key] }}: {{ errors[key] }}</a>
          </li>
        </ul>
      </div>

      <div class="quote-form__grid">
        <div class="field">
          <label for="field-name">Name <span aria-hidden="true">*</span></label>
          <input
            id="field-name"
            v-model="form.name"
            name="name"
            type="text"
            autocomplete="name"
            required
            :aria-invalid="errors.name ? 'true' : 'false'"
            :aria-describedby="describedBy('name')"
            @blur="onBlur('name')"
          />
          <p v-if="errors.name" id="name-error" class="field__error">{{ errors.name }}</p>
        </div>

        <div class="field">
          <label for="field-email">Email <span aria-hidden="true">*</span></label>
          <input
            id="field-email"
            v-model="form.email"
            name="email"
            type="email"
            autocomplete="email"
            inputmode="email"
            required
            :aria-invalid="errors.email ? 'true' : 'false'"
            :aria-describedby="describedBy('email')"
            @blur="onBlur('email')"
          />
          <p v-if="errors.email" id="email-error" class="field__error">{{ errors.email }}</p>
        </div>

        <div class="field">
          <label for="field-phone">Phone <span aria-hidden="true">*</span></label>
          <input
            id="field-phone"
            v-model="form.phone"
            name="phone"
            type="tel"
            autocomplete="tel"
            inputmode="tel"
            required
            :aria-invalid="errors.phone ? 'true' : 'false'"
            :aria-describedby="describedBy('phone')"
            @blur="onBlur('phone')"
          />
          <p v-if="errors.phone" id="phone-error" class="field__error">{{ errors.phone }}</p>
        </div>

        <div class="field">
          <label for="field-suburb">Suburb <span aria-hidden="true">*</span></label>
          <input
            id="field-suburb"
            v-model="form.suburb"
            name="suburb"
            type="text"
            autocomplete="address-level2"
            required
            :aria-invalid="errors.suburb ? 'true' : 'false'"
            :aria-describedby="describedBy('suburb')"
            @blur="onBlur('suburb')"
          />
          <p v-if="errors.suburb" id="suburb-error" class="field__error">{{ errors.suburb }}</p>
        </div>

        <div class="field">
          <label for="field-budget">Budget range <span aria-hidden="true">*</span></label>
          <select
            id="field-budget"
            v-model="form.budget"
            name="budget"
            required
            :aria-invalid="errors.budget ? 'true' : 'false'"
            :aria-describedby="describedBy('budget')"
            @blur="onBlur('budget')"
          >
            <option value="" disabled>Choose a range</option>
            <option v-for="o in budgetOptions" :key="o" :value="o">{{ o }}</option>
          </select>
          <p v-if="errors.budget" id="budget-error" class="field__error">{{ errors.budget }}</p>
        </div>

        <div class="field">
          <label for="field-timeframe">Timeframe <span aria-hidden="true">*</span></label>
          <select
            id="field-timeframe"
            v-model="form.timeframe"
            name="timeframe"
            required
            :aria-invalid="errors.timeframe ? 'true' : 'false'"
            :aria-describedby="describedBy('timeframe')"
            @blur="onBlur('timeframe')"
          >
            <option value="" disabled>Choose a timeframe</option>
            <option v-for="o in timeframeOptions" :key="o" :value="o">{{ o }}</option>
          </select>
          <p v-if="errors.timeframe" id="timeframe-error" class="field__error">
            {{ errors.timeframe }}
          </p>
        </div>

        <div class="field field--full">
          <label for="field-source"
            >How did you hear about us? <span class="muted">(optional)</span></label
          >
          <select id="field-source" v-model="form.source" name="source">
            <option value="">Choose an option</option>
            <option v-for="o in sourceOptions" :key="o" :value="o">{{ o }}</option>
          </select>
        </div>

        <div class="field field--full">
          <label for="field-message">Project details <span class="muted">(optional)</span></label>
          <textarea
            id="field-message"
            v-model="form.message"
            name="message"
            rows="5"
            :aria-describedby="describedBy('message', true)"
          ></textarea>
          <p id="message-hint" class="field__hint">
            Tell us about the room, what you'd like to change and anything you already know about
            finishes or appliances.
          </p>
        </div>
      </div>

      <input type="hidden" name="design" :value="form.design" />
      <div v-if="designRows" class="field__hint quote-form__design">
        <p>Your Design Studio selection will be sent with this request:</p>
        <ul>
          <li v-for="r in designRows" :key="r.id">{{ r.label }}: {{ r.name }}</li>
        </ul>
      </div>

      <!-- Honeypot: hidden from people and assistive tech. -->
      <div class="quote-form__hp" aria-hidden="true">
        <label for="field-website">Leave this field empty</label>
        <input
          id="field-website"
          v-model="form.website"
          name="website"
          type="text"
          tabindex="-1"
          autocomplete="off"
        />
      </div>

      <p class="field__hint">* Required</p>

      <div class="quote-form__actions">
        <UiBaseButton type="submit" size="lg" :disabled="status === 'sending'">
          {{ status === 'sending' ? 'Sending…' : 'Request a consultation' }}
        </UiBaseButton>
      </div>

      <p v-if="status === 'error'" class="field__error" role="alert">
        Something went wrong sending your request. Please try again or give us a call.
      </p>
    </form>
  </div>
</template>

<style scoped>
/* Underline fields on charcoal (the form always sits in a dark block). */
.quote-form {
  color: var(--c-cream);
}

.quote-form form {
  display: grid;
  gap: 1.6rem;
}

.quote-form__grid {
  display: grid;
  gap: 1.6rem;
}

@media (min-width: 640px) {
  .quote-form__grid {
    grid-template-columns: 1fr 1fr;
  }
  .field--full {
    grid-column: 1 / -1;
  }
}

.field {
  display: grid;
  gap: 0.5rem;
  align-content: start;
}

.field label {
  font-family: var(--font-mono);
  font-size: var(--fs-11);
  letter-spacing: 0.04em;
  color: var(--c-on-dark-muted);
}

.field input,
.field select,
.field textarea {
  width: 100%;
  min-height: 40px;
  padding: 0.5rem 0;
  font-family: var(--font-mono);
  font-size: var(--fs-13);
  color: var(--c-cream);
  background: transparent;
  border: 0;
  border-bottom: 1px solid var(--c-line-dark);
  border-radius: 0;
  outline: none;
  transition: border-color var(--dur-fast);
}

.field select {
  appearance: none;
  background-image: none;
  cursor: pointer;
}

.field select option {
  color: var(--c-ink);
}

.field textarea {
  resize: vertical;
  min-height: 4.5rem;
}

.field input:focus,
.field select:focus,
.field textarea:focus {
  border-bottom-color: var(--c-cream);
}

.field input:focus-visible,
.field select:focus-visible,
.field textarea:focus-visible {
  outline: var(--focus-ring-dark);
  outline-offset: 2px;
}

.field [aria-invalid='true'] {
  border-bottom-color: var(--c-error-on-dark);
}

.field__error {
  font-size: var(--fs-12);
  color: var(--c-error-on-dark);
}

.quote-form__design ul {
  margin-top: var(--space-half);
  padding-left: var(--space-2);
  list-style: disc;
}

.field__hint {
  font-size: var(--fs-11);
  color: var(--c-on-dark-faint);
}

.quote-form .muted {
  color: var(--c-on-dark-faint);
}

.quote-form__summary {
  padding: var(--space-2) 0;
  border-top: 1px solid var(--c-error-on-dark);
  border-bottom: 1px solid var(--c-error-on-dark);
  color: var(--c-cream);
}

.quote-form__summary h2 {
  margin-bottom: var(--space-1);
  font-family: var(--font-sans);
  font-stretch: 100%;
  font-size: var(--fs-12);
  font-weight: var(--fw-black);
  line-height: 1.45;
}

.quote-form__summary a {
  color: var(--c-error-on-dark);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.quote-form__summary:focus {
  outline: none;
}

.quote-form__hp {
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}

.quote-form__actions {
  justify-self: start;
}

.quote-form__success {
  display: grid;
  gap: var(--space-2);
  padding: var(--space-4) 0;
  border-top: var(--border-dark);
}

.quote-form__success h2 {
  font-size: var(--fs-heading);
}

.quote-form__success p {
  color: var(--c-on-dark-muted);
}
</style>
