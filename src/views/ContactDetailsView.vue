<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getContactById, deleteContact } from '../stores/contacts'

const route = useRoute()
const router = useRouter()

// Find the selected contact
const contact = computed(() => {
  return getContactById(route.params.id)
})

// Delete contact and return to homepage
function handleDelete() {
  const confirmed = window.confirm(
    `Are you sure you want to delete ${contact.value.firstName} ${contact.value.lastName}?`
  )

  if (confirmed) {
    deleteContact(contact.value.id)
    router.push({ name: 'home' })
  }
}
</script>

<template>
  <section class="contact-details-page">

    <RouterLink to="/" class="back-link">
      ← Back to Contacts
    </RouterLink>

    <div v-if="contact" class="details-card">

      <div class="profile-header">
        <div class="avatar avatar-large">
          {{ contact.firstName.charAt(0) }}{{ contact.lastName.charAt(0) }}
        </div>

        <h1>
          {{ contact.firstName }} {{ contact.lastName }}
        </h1>

        <p>{{ contact.jobTitle || 'Contact' }}</p>
      </div>

      <div class="details-list">

        <div class="detail-item">
          <h3>First Name</h3>
          <p>{{ contact.firstName }}</p>
        </div>

        <div class="detail-item">
          <h3>Last Name</h3>
          <p>{{ contact.lastName }}</p>
        </div>

        <div class="detail-item">
          <h3>Email</h3>
          <a :href="`mailto:${contact.email}`">
            {{ contact.email }}
          </a>
        </div>

        <div class="detail-item">
          <h3>Phone Number</h3>
          <p>{{ contact.phone || 'Not provided' }}</p>
        </div>

        <div class="detail-item">
          <h3>Company</h3>
          <p>{{ contact.company || 'Not provided' }}</p>
        </div>

        <div class="detail-item">
          <h3>Job Title</h3>
          <p>{{ contact.jobTitle || 'Not provided' }}</p>
        </div>

        <div class="detail-item">
          <h3>Address</h3>
          <p>{{ contact.address || 'Not provided' }}</p>
        </div>

        <div class="detail-item">
          <h3>Notes</h3>
          <p>{{ contact.notes || 'Not provided' }}</p>
        </div>

      </div>

      <div class="action-buttons">

        <RouterLink
          :to="{
            name: 'edit-contact',
            params: { id: contact.id }
          }"
          class="primary-button"
        >
          Edit Contact
        </RouterLink>

        <button
          type="button"
          class="delete-button"
          @click="handleDelete"
        >
          Delete Contact
        </button>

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