import { ref } from 'vue'

const STORAGE_KEY = 'contact-book-contacts'

// Default contacts
const defaultContacts = [
  {
    id: '1',
    firstName: 'Rayna',
    lastName: 'Wu',
    email: 'rayna.wu@example.com',
    phone: '',
    company: '',
    jobTitle: '',
    address: '',
    notes: ''
  },
  {
    id: '2',
    firstName: 'Patrick',
    lastName: 'Li',
    email: 'patrick.li@example.com',
    phone: '',
    company: '',
    jobTitle: '',
    address: '',
    notes: ''
  },
  {
    id: '3',
    firstName: 'Yiding',
    lastName: 'Song',
    email: 'yiding.song@example.com',
    phone: '',
    company: '',
    jobTitle: '',
    address: '',
    notes: ''
  },
  {
    id: '4',
    firstName: 'Yue',
    lastName: 'Huang',
    email: 'yue.huang@example.com',
    phone: '',
    company: '',
    jobTitle: '',
    address: '',
    notes: ''
  },
  {
    id: '5',
    firstName: 'Yuan',
    lastName: 'Meng',
    email: 'yuan.meng@example.com',
    phone: '',
    company: '',
    jobTitle: '',
    address: '',
    notes: ''
  }
]

// Load contacts from local storage
function loadContacts() {
  try {
    const savedContacts = localStorage.getItem(STORAGE_KEY)

    if (savedContacts !== null) {
      const parsed = JSON.parse(savedContacts)

      if (Array.isArray(parsed)) {
        return parsed
      }
    }
  } catch (error) {
    console.error('Failed to load contacts:', error)
  }

  return defaultContacts
}

// Reactive contact data
export const contacts = ref(loadContacts())

// Save contacts to local storage
function saveContacts() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(contacts.value)
  )
}

// Find a contact by ID
export function getContactById(id) {
  return contacts.value.find(
    contact => contact.id === String(id)
  )
}

// Add a new contact
export function addContact(contactData) {
  const newContact = {
    ...contactData,
    id: crypto.randomUUID()
  }

  contacts.value.push(newContact)
  saveContacts()

  return newContact
}

// Update an existing contact
export function updateContact(id, contactData) {
  const index = contacts.value.findIndex(
    contact => contact.id === String(id)
  )

  if (index === -1) return null

  contacts.value[index] = {
    ...contacts.value[index],
    ...contactData,
    id: String(id)
  }

  saveContacts()

  return contacts.value[index]
}

// Delete a contact
export function deleteContact(id) {
  contacts.value = contacts.value.filter(
    contact => contact.id !== String(id)
  )

  saveContacts()
}

// Initialize local storage
saveContacts()