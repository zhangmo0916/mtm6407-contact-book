<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ContactForm from '../components/ContactForm.vue'
import {
  getContactById,
  updateContact
} from '../stores/contacts'

const route = useRoute()
const router = useRouter()

// Get the existing contact
const contact = computed(() => {
  return getContactById(route.params.id)
})

// Update the contact
function handleEdit(contactData) {
  const updatedContact = updateContact(
    route.params.id,
    contactData
  )

  if (updatedContact) {
    router.push({
      name: 'contact-details',
      params: { id: updatedContact.id }
    })
  }
}

// Return to contact details
function handleCancel() {
  router.push({
    name: 'contact-details',
    params: { id: route.params.id }
  })
}
</script>

<template>
  <section class="form-page">

    <div v-if="contact">

      <RouterLink
        :to="{
          name: 'contact-details',
          params: { id: contact.id }
        }"
        class="back-link"
      >
        ← Back to Contact Details
      </RouterLink>

      <div class="form-card">
        <div class="page-heading">
          <div>
            <h1>Edit Contact</h1>
            <p>Update the contact information below.</p>
          </div>
        </div>

        <ContactForm
          :initial-data="contact"
          submit-label="Save Changes"
          @submit="handleEdit"
          @cancel="handleCancel"
        />
      </div>

    </div>

    <div v-else class="empty-state">
      <h1>Contact Not Found</h1>
      <p>This contact does not exist or has been deleted.</p>

      <RouterLink to="/" class="primary-button">
        Return to Contacts
      </RouterLink>
    </div>

  </section>
</template>