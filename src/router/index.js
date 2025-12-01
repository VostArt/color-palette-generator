import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: { title: 'Генератор палитр - Главная' }
  },
  {
    path: '/advanced',
    name: 'AdvancedGenerator',
    component: () => import('../views/AdvancedGenerator.vue'),
    meta: { title: 'Продвинутая генерация' }
  },
  {
    path: '/accessibility',
    name: 'Accessibility',
    component: () => import('../views/Accessibility.vue'),
    meta: { title: 'Проверка доступности' }
  },
  {
    path: '/library',
    name: 'Library',
    component: () => import('../views/Library.vue'),
    meta: { title: 'Библиотека палитр' }
  },
  {
    path: '/export',
    name: 'Export',
    component: () => import('../views/Export.vue'),
    meta: { title: 'Экспорт палитр' }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to) => {
  document.title = to.meta.title || 'Генератор цветовых палитр'
})

export default router
