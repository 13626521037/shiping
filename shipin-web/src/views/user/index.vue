<template>
  <div class="user-page" v-loading="loading">
    <div class="user-header" v-if="user">
      <el-avatar :size="80" :src="user.avatar" />
      <div class="user-info">
        <h2>{{ user.nickname }}</h2>
        <p class="signature">{{ user.signature || '这个人很懒，什么都没写' }}</p>
        <div class="stats">
          <span><strong>{{ user.followCount }}</strong> 关注</span>
          <span><strong>{{ user.fansCount }}</strong> 粉丝</span>
          <span><strong>{{ user.videoCount }}</strong> 视频</span>
        </div>
      </div>
      <div class="user-actions" v-if="userStore.user?.id !== user.id">
        <el-button 
          :type="user.isFollowed ? '' : 'primary'" 
          @click="handleFollow"
          v-if="userStore.isLoggedIn()"
        >
          {{ user.isFollowed ? '已关注' : '关注' }}
        </el-button>
      </div>
    </div>

    <el-tabs v-model="activeTab">
      <el-tab-pane label="投稿视频" name="videos">
        <div class="video-grid">
          <transition-group name="list">
            <VideoCard v-for="video in videos" :key="video.id" :video="video" />
          </transition-group>
        </div>
        <el-empty v-if="videos.length === 0" description="暂无视频" />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'
import { getUserInfo, getUserVideos, followUser, unfollowUser } from '@/api'
import VideoCard from '@/components/VideoCard.vue'

const route = useRoute()
const userStore = useUserStore()

const loading = ref(true)
const user = ref(null)
const videos = ref([])
const activeTab = ref('videos')

const loadData = async () => {
  if (!route.params.id) return
  loading.value = true
  try {
    const [userRes, videosRes] = await Promise.all([
      getUserInfo(route.params.id),
      getUserVideos(route.params.id, { pageNum: 1, pageSize: 30 })
    ])
    user.value = userRes
    videos.value = videosRes.rows
  } finally {
    loading.value = false
  }
}

watch(() => route.params.id, () => {
  loadData()
}, { immediate: true })

const handleFollow = async () => {
  if (user.value.isFollowed) {
    await unfollowUser(user.value.id)
    user.value.isFollowed = false
    user.value.fansCount--
    ElMessage.success('已取消关注')
  } else {
    await followUser(user.value.id)
    user.value.isFollowed = true
    user.value.fansCount++
    ElMessage.success('关注成功')
  }
}
</script>

<style lang="scss" scoped>
.user-page {
  .user-header {
    display: flex;
    align-items: flex-start;
    gap: 24px;
    padding: 24px;
    background: #fff;
    border-radius: 8px;
    margin-bottom: 20px;

    .user-info {
      flex: 1;

      h2 {
        font-size: 22px;
        margin-bottom: 8px;
      }

      .signature {
        color: #999;
        font-size: 14px;
        margin-bottom: 12px;
      }

      .stats {
        display: flex;
        gap: 24px;
        font-size: 14px;
        color: #666;

        strong {
          color: #333;
          margin-right: 4px;
        }
      }
    }
  }

  .video-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 20px;
    padding: 20px 0;
  }
}
</style>
