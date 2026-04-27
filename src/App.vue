<template>
  <Navbar class="fixed-top" />

  <main class="main-content">
    <RouterView />
  </main>
</template>

<script setup>
import Navbar from './components/Navbar.vue'
</script>

<style>
/* Importamos Bootstrap (asegúrate de usar una versión real) */
@import url('https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css');

:root {
  --navbar-height: 56px; /* Altura estándar del navbar de Bootstrap */
  --viewport-height: calc(100vh - var(--navbar-height));
}

body {
  margin: 0;
  padding: 0;
}

.main-content {
  /* 56px es la altura estándar del navbar de Bootstrap. 
     Añadimos un poco más para que no quede pegado. */
  margin-top: var(--navbar-height);
  min-height: var(--viewport-height);
}
</style>
