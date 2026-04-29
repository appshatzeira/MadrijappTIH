<template>
  <div class="container">
    <h1>Javerim</h1>

    <main class="row gx-2 gy-2">
      <div class="accordion" id="accordionExample">
        <!-- Tzevet -->
        <div class="accordion-item">
          <h2 class="accordion-header">
            <button
              class="accordion-button"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseOne"
              aria-expanded="false"
              aria-controls="collapseOne"
            >
              Tzevet
            </button>
          </h2>
          <div
            id="collapseOne"
            class="accordion-collapse collapse show"
            data-bs-parent="#accordionExample"
          >
            <div class="accordion-body">
              <div class="container">
                <div class="row g-2">
                  <Javerim_Card v-for="jvr in jvrm" :key="jvr.id" v-bind="jvr" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <!-- Jana -->
        <div class="accordion-item">
          <h2 class="accordion-header">
            <button
              class="accordion-button"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseTwo"
              aria-expanded="false"
              aria-controls="collapseTwo"
            >
              Jana
            </button>
          </h2>
          <div
            id="collapseTwo"
            class="accordion-collapse collapse show"
            data-bs-parent="#accordionExample"
          >
            <div class="accordion-body">
              <div class="container">
                <div class="row g-2">
                  <Javerim_Card v-for="jvr in jvrm" :key="jvr.id" v-bind="jvr" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Atid -->
        <div class="accordion-item">
          <h2 class="accordion-header">
            <button
              class="accordion-button"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseThree"
              aria-expanded="false"
              aria-controls="collapseThree"
            >
              Atid
            </button>
          </h2>
          <div
            id="collapseThree"
            class="accordion-collapse collapse show"
            data-bs-parent="#accordionExample"
          >
            <div class="accordion-body">
              <div class="container">
                <div class="row g-2">
                  <Javerim_Card v-for="jvr in jvrm" :key="jvr.id" v-bind="jvr" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Ex Bogrim -->
        <div class="accordion-item">
          <h2 class="accordion-header">
            <button
              class="accordion-button"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseFour"
              aria-expanded="false"
              aria-controls="collapseFour"
            >
              Ex Bogrim
            </button>
          </h2>
          <div
            id="collapseFour"
            class="accordion-collapse collapse show"
            data-bs-parent="#accordionExample"
          >
            <div class="accordion-body">
              <div class="container">
                <div class="row g-2">
                  <Javerim_Card v-for="jvr in jvrm" :key="jvr.id" v-bind="jvr" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import Javerim_Card from '@/components/Javerim_Card.vue'

const jvrm = [
  {
    id: 1,
    nombre: 'Julián',
    apellido: 'Rossi',
    dni: 42123456,
    kvutza: 'Arad',
    is_jnj: true,
    tipo: 'Madrij',
    activo: 'activo',
  },
  {
    id: 2,
    nombre: 'Lucía',
    apellido: 'García',
    dni: 43876543,
    kvutza: '', // No importa el valor si is_jnj es false
    is_jnj: false,
    tipo: 'Janij',
    activo: 'inactivo',
  },
  {
    id: 3,
    nombre: 'Mateo',
    apellido: 'López',
    dni: 45001002,
    kvutza: 'Eilat',
    is_jnj: true,
    tipo: 'Rosh',
    activo: 'activo',
  },
  {
    id: 4,
    nombre: 'Sofía',
    apellido: 'Méndez',
    dni: 41555666,
    kvutza: 'Haifa',
    is_jnj: true,
    tipo: 'Madrij',
    activo: 'inactivo',
  },
]
</script>
