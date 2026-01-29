import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    component: () => import('@/layout/index.vue'),
    meta: { auth: true },
    children: [
      { path: '', name: 'Home', component: () => import('@/views/home/index.vue') },
      { path: 'detail/:id', name: 'Detail', component: () => import('@/views/detail/index.vue') },
      { path: 'video/:id', name: 'Video', component: () => import('@/views/video/index.vue') },
      { path: 'search', name: 'Search', component: () => import('@/views/search/index.vue') },
      { path: 'user/:id', name: 'User', component: () => import('@/views/user/index.vue') },
      { path: 'settings', name: 'Settings', component: () => import('@/views/settings/index.vue') },
      { path: 'history', name: 'History', component: () => import('@/views/history/index.vue') }
    ]
  },
  { path: '/login', name: 'Login', component: () => import('@/views/login/index.vue') },
  { path: '/register', name: 'Register', component: () => import('@/views/register/index.vue') }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

router.beforeEach((to, from, next) => {
  const token = sessionStorage.getItem('token')
  if (to.matched.some(record => record.meta.auth) && !token) {
    next('/login')
  } else if ((to.path === '/login' || to.path === '/register') && token) {
    next('/')
  } else {
    next()
  }
})

export default router
