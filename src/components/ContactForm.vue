<script setup>
import { reactive, watch } from 'vue'

const props = defineProps({
  initialData: {
    type: Object,
    default: () => ({})
  },
  submitLabel: {
    type: String,
    default: 'Save Contact'
  }
})

const emit = defineEmits(['submit', 'cancel'])

const form = reactive({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  company: '',
  jobTitle: '',
  address: '',
  notes: ''
})

// Populate the form when editing a contact
watch(
  () => props.initialData,
  (data) => {
    Object.keys(form).forEach(key => {
      form[key] = data[key] || ''
    })
  },
  { immediate: true }
)

// Submit contact information
function handleSubmit() {
  const contactData = Object.fromEntries(
    Object.entries(form).map(([key, value]) => [
      key,
      value.trim()
    ])
  )

  if (
    !contactData.firstName ||
    !contactData.lastName ||
    !contactData.email
  ) {
    alert('Please complete all required fields.')
    return
  }

  emit('submit', contactData)
}
</script>

<template>
  <form
    class="contact-form"
    @submit.prevent="handleSubmit"
  >
    <p class="form-description">
      Fields marked with * are required.
    </p>

    <div class="form-grid">

      <div class="form-group">
        <label for="firstName">First Name *</label>
        <input
          id="firstName"
          v-model="form.firstName"
          type="text"
          placeholder="Enter first name"
          required
        />
      </div>

      <div class="form-group">
        <label for="lastName">Last Name *</label>
        <input
          id="lastName"
          v-model="form.lastName"
          type="text"
          placeholder="Enter last name"
          required
        />
      </div>

      <div class="form-group">
        <label for="email">Email *</label>
        <input
          id="email"
          v-model="form.email"
          type="email"
          placeholder="name@example.com"
          required
        />
      </div>

      <div class="form-group">
        <label for="phone">Phone Number</label>
        <input
          id="phone"
          v-model="form.phone"
          type="tel"
          placeholder="Enter phone number"
        />
      </div>

      <div class="form-group">
        <label for="company">Company</label>
        <input
          id="company"
          v-model="form.company"
          type="text"
          placeholder="Enter company name"
        />
      </div>

      <div class="form-group">
        <label for="jobTitle">Job Title</label>
        <input
          id="jobTitle"
          v-model="form.jobTitle"
          type="text"
          placeholder="Enter job title"
        />
      </div>

      <div class="form-group full-width">
        <label for="address">Address</label>
        <input
          id="address"
          v-model="form.address"
          type="text"
          placeholder="Enter address"
        />
      </div>

      <div class="form-group full-width">
        <label for="notes">Notes</label>
        <textarea
          id="notes"
          v-model="form.notes"
          rows="4"
          placeholder="Add any additional information"
        ></textarea>
      </div>

    </div>

    <div class="form-actions">
      <button
        type="button"
        class="secondary-button"
        @click="emit('cancel')"
      >
        Cancel
      </button>

      <button
        type="submit"
        class="primary-button"
      >
        {{ submitLabel }}
      </button>
    </div>
  </form>
</template>