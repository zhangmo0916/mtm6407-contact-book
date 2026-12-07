import { createRouter, createWebHashHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import ContactDetailsView from '../views/ContactDetailsView.vue'
import AddContactView from '../views/AddContactView.vue'
import EditContactView from '../views/EditContactView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/contacts/new',
      name: 'add-contact',
      component: AddContactView
    },
    {
      path: '/contacts/:id',
      name: 'contact-details',
      component: ContactDetailsView
    },
    {
      path: '/contacts/:id/edit',
      name: 'edit-contact',
      component: EditContactView
    }
  ]
})

export default router