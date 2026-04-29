<template>
  <div class="col-12 col-md-6 col-lg-4">
    <router-link :to="'javer/' + dni">
      <div class="card">
        <div class="row g-0">
          <div class="col-12 col-sm-4 p-1">
            <img src="https://picsum.dev/400" class="img-fluid rounded-start" alt="img jvr" />
          </div>
          <div class="col-8 col-sm-8">
            <div class="card-body">
              <h5 class="card-title">{{ nombre }} {{ apellido }}</h5>
              <small class="text-body-secondary">{{ dni }}</small>
              <p class="card-text">
                <span class="badge rounded-pill text-bg-primary me-1" v-if="is_jnj">{{
                  kvutza
                }}</span>
                <span class="badge rounded-pill text-bg-primary me-1">{{ tipo }}</span>
                <span
                  class="badge rounded-pill"
                  :class="{
                    'text-bg-danger': activo === 'inactivo',
                    'text-bg-success': activo === 'activo',
                  }"
                  >{{ activo }}</span
                >
              </p>
            </div>
          </div>
        </div>
      </div>
    </router-link>
  </div>
</template>

<script setup>
import router from '@/router'
import { RouterLink } from 'vue-router'
defineProps({
  id: Number,
  nombre: String,
  apellido: String,
  dni: Number,
  kvutza: String,
  is_jnj: Boolean,
  tipo: String,
  activo: String,
})
</script>
