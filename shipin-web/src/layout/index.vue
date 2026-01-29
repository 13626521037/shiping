<template>
  <div class="layout">
    <header class="header">
      <div class="header-content">
        <router-link to="/" class="logo">视频网站</router-link>
        
        <div class="search-box">
          <el-input
            v-model="keyword"
            placeholder="搜索视频"
            @keyup.enter="handleSearch"
            clearable
          >
            <template #append>
              <el-button @click="handleSearch">
                <el-icon><Search /></el-icon>
              </el-button>
            </template>
          </el-input>
        </div>

        <div class="header-right">
          <template v-if="userStore.isLoggedIn()">
            <el-button @click="$router.push('/history')" class="history-btn" round>
              <el-icon><Clock /></el-icon>
              观看历史
            </el-button>
            <el-dropdown @command="handleCommand">
              <div class="user-avatar">
                <el-avatar :size="32" :src="userStore.user?.avatar && userStore.user.avatar !== '/default-avatar.png' ? userStore.user.avatar : undefined">
                  {{ (userStore.user?.nickname || userStore.user?.username || '用户').charAt(0) }}
                </el-avatar>
              </div>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item :command="'settings'">个人设置</el-dropdown-item>
                  <el-dropdown-item :command="'logout'" divided>退出登录</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </template>
          <template v-else>
            <el-button @click="$router.push('/login')">登录</el-button>
            <el-button type="primary" @click="$router.push('/register')">注册</el-button>
          </template>
        </div>
      </div>
    </header>

    <main class="main">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()
const keyword = ref('')

onMounted(() => {
  userStore.fetchUser()
})

const handleSearch = () => {
  if (keyword.value.trim()) {
    router.push({ path: '/search', query: { keyword: keyword.value } })
  }
}

const handleCommand = async (cmd) => {
  if (cmd === 'logout') {
    userStore.logout()
    router.push('/login')
  } else if (cmd === 'settings') {
    router.push('/settings')
  }
}
</script>

<style lang="scss" scoped>
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: #fff;
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
}

.header-content {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 20px;
  height: 56px;
  display: flex;
  align-items: center;
}

.logo {
  font-size: 20px;
  font-weight: 600;
  color: #00a1d6;
  white-space: nowrap;
  margin-right: 24px;
}

.search-box {
  width: 400px;
}

.header-right {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 12px;
}

.user-avatar {
  cursor: pointer;
}

.history-btn {
  border-color: #00a1d6;
  color: #00a1d6;
  &:hover {
    background: #00a1d6;
    border-color: #00a1d6;
    color: #fff;
  }
}

.main {
  flex: 1;
  max-width: 1400px;
  width: 100%;
  margin: 0 auto;
  padding: 20px;
}
</style>
