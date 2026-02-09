<template>
  <el-container class="layout">
    <el-aside width="200px" class="aside">
      <div class="logo">视频管理后台</div>
      <el-menu :default-active="$route.path" router background-color="#304156" text-color="#bfcbd9" active-text-color="#409EFF">
        <el-menu-item v-for="item in menuList" :key="item.path" :index="item.path">
          <el-icon><component :is="item.icon" /></el-icon>
          <span>{{ item.title }}</span>
        </el-menu-item>
      </el-menu>
    </el-aside>
    <el-container>
      <el-header class="header">
        <div class="header-right">
          <el-dropdown @command="handleCommand">
            <span class="admin-info">
              <el-avatar :size="32" :src="adminStore.admin?.avatar && adminStore.admin.avatar !== '/default-avatar.png' ? adminStore.admin.avatar : undefined">
                {{ (adminStore.admin?.nickname || adminStore.admin?.username || '管理员').charAt(0) }}
              </el-avatar>
              <span>{{ adminStore.admin?.nickname || adminStore.admin?.username || '管理员' }}</span>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="logout">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </el-header>
      <el-main class="main">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { useRouter, useRoute } from 'vue-router'
import { useAdminStore } from '@/stores/admin'

const router = useRouter()
const adminStore = useAdminStore()

const menuList = [
  { path: '/dashboard', title: '仪表盘', icon: 'Odometer' },
  { path: '/user', title: '用户管理', icon: 'User' },
  { path: '/role', title: '角色管理', icon: 'UserFilled' },
  { path: '/video', title: '视频管理', icon: 'VideoPlay' },
  { path: '/upload', title: '上传视频', icon: 'Upload' },
  { path: '/watch-path', title: '监控导入', icon: 'View' },
  { path: '/comment', title: '评论管理', icon: 'ChatDotRound' },
  { path: '/category', title: '分类管理', icon: 'Menu' }
]

const handleCommand = (cmd) => {
  if (cmd === 'logout') { adminStore.logout(); router.push('/login') }
}
</script>

<style lang="scss" scoped>
.layout { height: 100vh; }
.aside { background: #304156; }
.logo { height: 60px; line-height: 60px; text-align: center; color: #fff; font-size: 16px; font-weight: 600; }
.header { background: #fff; display: flex; align-items: center; justify-content: flex-end; box-shadow: 0 1px 4px rgba(0,0,0,0.08); }
.header-right { display: flex; align-items: center; }
.admin-info { display: flex; align-items: center; gap: 8px; cursor: pointer; }
.main { background: #f5f5f5; }
</style>
