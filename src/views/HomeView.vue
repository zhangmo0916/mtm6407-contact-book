<script setup>
import { ref, computed } from 'vue'
import { contacts } from '../stores/contacts'

const searchQuery = ref('')

// Filter and sort contacts
const filteredContacts = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()

  return [...contacts.value]
    .filter(contact => {
      const fullName =
        `${contact.firstName} ${contact.lastName}`.toLowerCase()

      return fullName.includes(query)
    })
    .sort((a, b) =>
      a.lastName.localeCompare(b.lastName) ||
      a.firstName.localeCompare(b.firstName)
    )
})
</script>

<template>
  <section class="contacts-page">
    <div class="page-heading">
      <div>
        <h1>My Contacts</h1>
        <p>Manage and organize your contacts.</p>
      </div>

      <RouterLink
        to="/contacts/new"
        class="primary-button"
      >
        + Add Contact
      </RouterLink>
    </div>

    <div class="search-container">
      <input
        v-model="searchQuery"
        type="search"
        placeholder="Search by first or last name..."
        aria-label="Search contacts by name"
        class="search-input"
      />
    </div>

    <p class="contact-count">
      {{ filteredContacts.length }}
      {{ filteredContacts.length === 1 ? 'contact' : 'contacts' }}
    </p>

    <div
      v-if="filteredContacts.length"
      class="contact-list"
    >
      <RouterLink
        v-for="contact in filteredContacts"
        :key="contact.id"
        :to="{
          name: 'contact-details',
          params: { id: contact.id }
        }"
        class="contact-card"
      >
        <div class="avatar">
          {{ contact.firstName.charAt(0) }}{{ contact.lastName.charAt(0) }}
        </div>

        <div class="contact-info">
          <h2>
            {{ contact.firstName }}
            {{ contact.lastName }}
          </h2>

          <p>{{ contact.email }}</p>
        </div>
      </RouterLink>
    </div>

    <div v-else class="empty-state">
      <h2>No contacts found</h2>
      <p>Try a different name or add a new contact.</p>
    </div>
  </section>
</template>