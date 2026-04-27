<script setup>
import { onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { auth } from '@/services/auth'
import api from '@/services/gas-api'

const router = useRouter()
const Kvutzot = ref([])
const formRef = ref(null)
const validated = ref(false)
const isSubmitting = ref(false)
const formError = ref('')
const formSuccess = ref('')

const formState = reactive({
  nombre: '',
  apellido: '',
  nickname: '',
  kvutza: '',
  dni: '',
  email: '',
  telefono: '',
  password: '',
})

const errors = reactive({
  nombre: '',
  apellido: '',
  nickname: '',
  kvutza: '',
  dni: '',
  email: '',
  telefono: '',
  password: '',
})

const KvutzaKenStyles = {
  ExBogrim: '🔴',
  Tzevet: '🟢',
  'Jana Szenes': '🔵',
  Atid: '🟣',
}

const validateEmail = (value) => {
  const email = String(value || '')
    .trim()
    .toLowerCase()
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

const validatePhone = (value) => {
  const phone = String(value || '').trim()
  return /^\+?[0-9]{7,20}$/.test(phone.replace(/\s+/g, ''))
}

const validateField = () => {
  errors.nombre = formState.nombre.trim().length >= 2 ? '' : 'Nombre debe tener al menos 2 letras.'
  errors.apellido =
    formState.apellido.trim().length >= 2 ? '' : 'Apellido debe tener al menos 2 letras.'
  errors.nickname = /^[a-z0-9_\-]{3,20}$/i.test(formState.nickname.trim())
    ? ''
    : 'Nickname válido: 3-20 letras, números, guión o guión bajo.'
  errors.kvutza = formState.kvutza ? '' : 'Elegí una kvutzá válida.'
  errors.dni = Number(formState.dni) >= 1000000 ? '' : 'Ingresá un DNI válido.'
  errors.email = validateEmail(formState.email) ? '' : 'Ingresá un email válido.'
  errors.telefono = validatePhone(formState.telefono) ? '' : 'Ingresá un teléfono válido.'
  errors.password =
    String(formState.password).length >= 6 ? '' : 'La contraseña necesita al menos 6 caracteres.'

  return Object.values(errors).every((error) => !error)
}

const handleSubmit = async (event) => {
  event.preventDefault()
  event.stopPropagation()
  validated.value = true
  formError.value = ''
  formSuccess.value = ''

  if (!validateField()) {
    formError.value = 'Por favor revisá los campos marcados en rojo.'
    return
  }

  isSubmitting.value = true
  try {
    await auth.signup({ ...formState, dni: Number(formState.dni) })
    await auth.login(formState.email, formState.password)
    formSuccess.value = 'Cuenta creada y sesión iniciada correctamente.'
    setTimeout(() => {
      router.push('/')
    }, 1000)
  } catch (error) {
    formError.value = error?.message || 'Error inesperado al registrar.'
    isSubmitting.value = false
  }
}

onMounted(async () => {
  try {
    Kvutzot.value = (await api.db('kvutzot').all()).filter((item) => item.ken !== 'ExBogrim')
  } catch (error) {
    console.error('Error cargando kvutzot:', error)
    formError.value = 'No se pudieron cargar las kvutzot. Volvé a intentar más tarde.'
  }
})
</script>

<template>
  <div class="container-fluid wrapper">
    <div class="row g-0 h-100 main-row">
      <aside class="hero-panel text-white px-4 py-5">
        <div class="hero-copy">
          <span class="badge bg-success mb-3">Madrijapp</span>
          <h1 class="hero-title">¡Únete a la Tnuá!</h1>
          <p class="hero-text">
            Registra tu cuenta con tu DNI autorizado por JVRM y accedé a todo el contenido
            exclusivo.
          </p>
          <ul class="list-unstyled hero-list mt-4">
            <li>✔ Validación por DNI en JVRM</li>
            <li>✔ Datos sincronizados automáticamente</li>
            <li>✔ Login seguro con hash de contraseña</li>
          </ul>
        </div>
      </aside>

      <main class="form-container px-4 py-4 d-flex align-items-center">
        <div class="card shadow-sm rounded-4 border-0 p-4 bg-white card-shell">
          <div class="card-header mb-3">
            <h2 class="card-title mb-2">Registro</h2>
            <p class="text-muted small mb-0">Completá tus datos para crear la cuenta.</p>
          </div>

          <form ref="formRef" @submit="handleSubmit" novalidate class="card-form">
            <div v-if="formError" class="alert alert-danger py-2 m-3 mb-2">{{ formError }}</div>
            <div v-if="formSuccess" class="alert alert-success py-2 m-3 mb-2">
              {{ formSuccess }}
            </div>

            <div class="row g-3 px-3">
              <div class="col-12 col-md-6">
                <label for="form--name" class="form-label">Nombre</label>
                <input
                  id="form--name"
                  type="text"
                  v-model="formState.nombre"
                  :class="[
                    'form-control',
                    validated && errors.nombre ? 'is-invalid' : '',
                    validated && !errors.nombre ? 'is-valid' : '',
                  ]"
                  required
                />
                <div class="invalid-feedback">{{ errors.nombre || 'Ingresá tu nombre.' }}</div>
              </div>

              <div class="col-12 col-md-6">
                <label for="form--lastname" class="form-label">Apellido</label>
                <input
                  id="form--lastname"
                  type="text"
                  v-model="formState.apellido"
                  :class="[
                    'form-control',
                    validated && errors.apellido ? 'is-invalid' : '',
                    validated && !errors.apellido ? 'is-valid' : '',
                  ]"
                  required
                />
                <div class="invalid-feedback">{{ errors.apellido || 'Ingresá tu apellido.' }}</div>
              </div>

              <div class="col-12">
                <label for="form--nickname" class="form-label">Nickname</label>
                <div class="input-group has-validation">
                  <span class="input-group-text">@</span>
                  <input
                    id="form--nickname"
                    type="text"
                    v-model="formState.nickname"
                    :class="[
                      'form-control',
                      validated && errors.nickname ? 'is-invalid' : '',
                      validated && !errors.nickname ? 'is-valid' : '',
                    ]"
                    placeholder="apodo"
                    required
                  />
                  <div class="invalid-feedback">{{ errors.nickname || 'Elegí un apodo.' }}</div>
                </div>
              </div>

              <div class="col-12">
                <label for="form--kvutza" class="form-label">Kvutzá</label>
                <select
                  id="form--kvutza"
                  class="form-select"
                  v-model="formState.kvutza"
                  :class="validated && errors.kvutza ? 'is-invalid' : ''"
                  required
                >
                  <option disabled value="">Elegí tu grupo...</option>
                  <option :value="kvutza.id" v-for="kvutza in Kvutzot" :key="kvutza.id">
                    {{ KvutzaKenStyles[kvutza.ken] || '' }} {{ kvutza.name }}
                  </option>
                </select>
                <div class="invalid-feedback">{{ errors.kvutza || 'Seleccioná una kvutzá.' }}</div>
              </div>

              <div class="col-12">
                <label for="form--dni" class="form-label">DNI</label>
                <input
                  id="form--dni"
                  type="number"
                  min="1000000"
                  v-model="formState.dni"
                  :class="[
                    'form-control',
                    validated && errors.dni ? 'is-invalid' : '',
                    validated && !errors.dni ? 'is-valid' : '',
                  ]"
                  required
                />
                <div class="invalid-feedback">{{ errors.dni || 'DNI inválido.' }}</div>
              </div>

              <div class="col-12">
                <label for="form--email" class="form-label">E-mail</label>
                <input
                  id="form--email"
                  type="email"
                  v-model="formState.email"
                  class="form-control"
                  :class="
                    validated && errors.email
                      ? 'is-invalid'
                      : validated && !errors.email
                        ? 'is-valid'
                        : ''
                  "
                  placeholder="example@email.com"
                  required
                />
                <div class="invalid-feedback">{{ errors.email || 'Mail no válido.' }}</div>
              </div>

              <div class="col-12">
                <label for="form--telefono" class="form-label">Celular</label>
                <input
                  id="form--telefono"
                  type="tel"
                  v-model="formState.telefono"
                  class="form-control"
                  :class="
                    validated && errors.telefono
                      ? 'is-invalid'
                      : validated && !errors.telefono
                        ? 'is-valid'
                        : ''
                  "
                  required
                />
                <div class="invalid-feedback">{{ errors.telefono || 'Ingresá un número.' }}</div>
              </div>

              <div class="col-12">
                <label for="form--password" class="form-label">Contraseña</label>
                <input
                  id="form--password"
                  type="password"
                  v-model="formState.password"
                  class="form-control"
                  :class="
                    validated && errors.password
                      ? 'is-invalid'
                      : validated && !errors.password
                        ? 'is-valid'
                        : ''
                  "
                  required
                />
                <div class="invalid-feedback">{{ errors.password || 'Mínimo 6 caracteres.' }}</div>
              </div>

              <div class="col-12">
                <button type="submit" class="btn btn-success w-100" :disabled="isSubmitting">
                  {{ isSubmitting ? 'Registrando...' : 'Registrarse' }}
                </button>
              </div>
            </div>
          </form>
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
.wrapper {
  height: calc(100vh - 56px);
  overflow: hidden;
  background: linear-gradient(180deg, #f8fafc 0%, #e9f0f7 100%);
}

.main-row {
  height: 100%;
  display: flex;
}

.hero-panel {
  flex: 0 0 70%;
  height: 100%;
  background-image:
    linear-gradient(rgba(13, 110, 253, 0.9), rgba(25, 135, 84, 0.9)), url('/signup-banner.svg');
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 2rem 0 0 2rem;
  overflow: hidden;
}

.form-container {
  flex: 0 0 30%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.card-shell {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
}

.card-form {
  flex: 1;
  overflow-y: auto;
}

.hero-copy {
  max-width: 420px;
}

.hero-title {
  font-size: clamp(2rem, 2.8vw, 3.2rem);
  line-height: 1.05;
  font-weight: 700;
}

.hero-text {
  font-size: 1rem;
  opacity: 0.92;
}

.hero-list li {
  margin-bottom: 0.65rem;
}

main {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}

.card {
  max-width: 540px;
  width: 100%;
}

.card-title {
  font-size: 1.45rem;
  font-weight: 700;
}

.form-label {
  font-weight: 600;
}

input.form-control,
select.form-select {
  border-radius: 0.8rem;
}

.btn-success {
  border-radius: 0.8rem;
  padding: 0.85rem 1rem;
}

/* Tablets y pantallas medianas (768px - 1199px) */
@media (max-width: 1199.98px) {
  .hero-panel {
    flex: 0 0 50%;
  }

  .form-container {
    flex: 0 0 50%;
  }
}

/* Tablets pequeñas (576px - 767px) */
@media (max-width: 767.98px) {
  .wrapper {
    height: auto;
  }

  .main-row {
    flex-direction: column;
    height: calc(100vh - 56px);
  }

  .hero-panel {
    flex: 0 0 40vh;
    border-radius: 1.5rem 1.5rem 0 0;
    width: 100%;
  }

  .form-container {
    flex: 1;
    width: 100%;
    border-radius: 1.5rem 1.5rem 0 0;
    background: #fff;
    overflow-y: auto;
  }

  .card {
    border-radius: 0;
    box-shadow: none;
  }
}

/* Móviles (hasta 575px) */
@media (max-width: 575.98px) {
  .wrapper {
    height: 100vh;
    overflow: hidden;
  }

  .main-row {
    flex-direction: column;
    height: 100vh;
  }

  .hero-panel {
    flex: 0 0 35vh;
    border-radius: 0;
    width: 100%;
  }

  .form-container {
    flex: 1;
    width: 100%;
    overflow-y: auto;
    border-radius: 0;
    background: #fff;
  }

  .card {
    border-radius: 0;
    box-shadow: none;
    margin: 0;
    padding: 0;
  }

  .card-header {
    position: sticky;
    top: 0;
    background: #fff;
    z-index: 10;
    border-bottom: 1px solid #e5e7eb;
  }
}
</style>
