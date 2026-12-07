<script setup>
import { useRouter } from 'vue-router'
import ContactForm from '../components/ContactForm.vue'
import { addContact } from '../stores/contacts'

const router = useRouter()

// Create a new contact
function handleAdd(contactData) {
  const newContact = addContact(contactData)

  router.push({
    name: 'contact-details',
    params: { id: newContact.id }
  })
}

// Return to homepage
function handleCancel() {
  router.push({ name: 'home' })
}
</script>

<template>
  <section class="form-page">

    <RouterLink to="/" class="back-link">
      ← Back to Contacts
    </RouterLink>

    <div class="form-card">
      <div class="page-heading">
        <div>
          <h1>Add New Contact</h1>
          <p>Create a new contact in your contact book.</p>
        </div>
      </div>

      <ContactForm
        submit-label="Save Contact"
        @submit="handleAdd"
        @cancel="handleCancel"
      />
    </div>

  </section>
</template>