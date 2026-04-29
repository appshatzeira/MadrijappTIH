import Javerim from '@/views/Javerim.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: () => import('@/views/Home.vue'),
    },
    {
      path: '/signin',
      name: 'SignIn',
      component: () => import('@/views/SignIn.vue'),
    },
    {
      path: '/signup',
      name: 'SignUp',
      component: () => import('@/views/SignUp.vue'),
    },
    {
      path: '/forgot-password',
      name: 'ForgotPassword',
      component: () => import('@/views/ForgotPassword.vue'),
    },
    {
      path: '/javerim',
      name: 'Javerim',
      component: () => import('@/views/Javerim.vue'),
    },
  ],
})

router.beforeEach((to, from) => {
  const publicPages = ['/signin', '/signup', '/forgot-password']
  const authRequired = !publicPages.includes(to.path)
  const loggedIn = localStorage.getItem('user_session')

  if (authRequired && !loggedIn) {
    return '/signin'
  }
})

export default router
