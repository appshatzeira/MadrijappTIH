<script setup>
import api from '@/services/gas-api'
import { onMounted, ref } from 'vue'

const usuarios = ref([])

onMounted(async () => {
  // Agregamos async
  try {
    // Esperamos a que la API responda con await
    usuarios.value = await api.db('public').all()
  } catch (error) {
    console.error('Error cargando usuarios:', error)
  }
})
</script>

<template>
  <div class="container">
    <h1>Usuarios</h1>
    <p v-for="usuario in usuarios" :key="usuario.id">Hola, {{ usuario.nombre }}</p>
  </div>
</template>
