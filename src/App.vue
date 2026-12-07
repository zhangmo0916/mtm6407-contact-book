<template>
  <header class="site-header">
    <RouterLink to="/" class="logo">
      Contact Book
    </RouterLink>

    <nav>
      <RouterLink to="/">All Contacts</RouterLink>
      <RouterLink to="/contacts/new">Add Contact</RouterLink>
    </nav>
  </header>

  <main class="container">
    <RouterView />
  </main>
</template>