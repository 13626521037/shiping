import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/login', name: 'Login', component: () => import('@/views/login/index.vue') },
  {
    path: '/',
    component: () => import('@/layout/index.vue'),
    redirect: '/dashboard',
    children: [
      { path: 'dashboard', name: 'Dashboard', component: () => import('@/views/dashboard/index.vue'), meta: { title: '仪表盘', icon: 'Odometer' } },
      { path: 'user', name: 'User', component: () => import('@/views/user/index.vue'), meta: { title: '用户管理', icon: 'User' } },
      { path: 'role', name: 'Role', component: () => import('@/views/role/index.vue'), meta: { title: '角色管理', icon: 'UserFilled' } },
      { path: 'video', name: 'Video', component: () => import('@/views/video/index.vue'), meta: { title: '视频管理', icon: 'VideoPlay' } },
      { path: 'upload', name: 'Upload', component: () => import('@/views/upload/index.vue'), meta: { title: '上传视频', icon: 'Upload' } },
      { path: 'watch-path', name: 'WatchPath', component: () => import('@/views/watch-path/index.vue'), meta: { title: '监控导入', icon: 'View' } },
      { path: 'comment', name: 'Comment', component: () => import('@/views/comment/index.vue'), meta: { title: '评论管理', icon: 'ChatDotRound' } },
      { path: 'category', name: 'Category', component: () => import('@/views/category/index.vue'), meta: { title: '分类管理', icon: 'Menu' } }
    ]
  }
]

const router = createRouter({ history: createWebHistory('/admin/'), routes })

router.beforeEach((to, from, next) => {
  if (to.path !== '/login' && !sessionStorage.getItem('admin_token')) next('/login')
  else next()
})

export default router
