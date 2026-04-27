<template>
  <nav class="navbar bg-body-tertiary fixed-top">
    <div class="container-fluid">
      <a class="navbar-brand" href="/">Madrijapp</a>
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="offcanvas"
        data-bs-target="#offcanvasNavbar"
        aria-controls="offcanvasNavbar"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div
        class="offcanvas offcanvas-start"
        tabindex="-1"
        id="offcanvasNavbar"
        aria-labelledby="offcanvasNavbarLabel"
      >
        <div class="offcanvas-header">
          <h5 class="offcanvas-title" id="offcanvasNavbarLabel">Menú</h5>
          <button
            type="button"
            class="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>
        <div class="offcanvas-body">
          <ul class="navbar-nav justify-content-end flex-grow-1 pe-3">
            <li class="nav-item">
              <a class="nav-link active" aria-current="page" href="#">Home</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="#">Link</a>
            </li>
            <li class="nav-item dropdown">
              <a
                class="nav-link dropdown-toggle"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Dropdown
              </a>
              <ul class="dropdown-menu">
                <li><a class="dropdown-item" href="#">Action</a></li>
                <li><a class="dropdown-item" href="#">Another action</a></li>
                <li>
                  <hr class="dropdown-divider" />
                </li>
                <li><a class="dropdown-item" href="#">Something else here</a></li>
              </ul>
            </li>
          </ul>
          <form class="d-flex mt-3" role="search">
            <input
              class="form-control me-2"
              type="search"
              placeholder="Search"
              aria-label="Search"
            />
            <button class="btn btn-outline-success" type="submit">Search</button>
          </form>

          <div class="mt-4 pt-3 border-top">
            <button type="button" :class="buttonClass" @click="handleFooterAction">
              {{ buttonLabel }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const userSession = ref(null)

const loadSession = () => {
  const raw = localStorage.getItem('user_session')
  userSession.value = raw ? JSON.parse(raw) : null
}

const isAuthenticated = computed(() => !!userSession.value)
const isProfilePage = computed(
  () => isAuthenticated.value && route.path === `/javer/${userSession.value?.dni}`,
)

const buttonLabel = computed(() => {
  if (!isAuthenticated.value) return 'Iniciar sesión'
  return isProfilePage.value ? 'Cerrar sesión' : 'Ver perfil'
})

const buttonClass = computed(() => {
  if (!isAuthenticated.value) return 'btn btn-success w-100'
  return isProfilePage.value ? 'btn btn-danger w-100' : 'btn btn-primary w-100'
})

const logout = () => {
  localStorage.removeItem('user_session')
  userSession.value = null
  router.push('/signin')
}

const handleFooterAction = () => {
  if (!isAuthenticated.value) {
    router.push('/signin')
    return
  }

  if (isProfilePage.value) {
    logout()
    return
  }

  router.push(`/javer/${userSession.value.dni}`)
}

watch(() => route.path, loadSession, { immediate: true })
</script>
