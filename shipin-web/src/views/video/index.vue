<template>
  <div class="video-page" v-loading="loading">
    <div class="video-container" v-if="video">
      <div class="video-main">
        <div class="player-wrap">
          <div ref="playerRef" class="player"></div>
        </div>

        <div class="video-info">
          <h1 class="title">{{ video.title }}</h1>
          <div class="stats">
            <span><el-icon><VideoPlay /></el-icon> {{ video.viewCount }}</span>
            <span>{{ formatTime(video.createTime) }}</span>
          </div>

          <div class="actions">
            <el-button :type="video.isLiked ? 'primary' : ''" @click="handleLike">
              <el-icon><Pointer /></el-icon>
              {{ video.likeCount }}
            </el-button>
            <el-button :type="video.isCollected ? 'primary' : ''" @click="handleCollect">
              <el-icon><Star /></el-icon>
              {{ video.collectCount }}
            </el-button>
            <el-button>
              <el-icon><Share /></el-icon>
              {{ video.shareCount }}
            </el-button>
          </div>

          <div class="description" v-if="video.description">
            {{ video.description }}
          </div>
        </div>

        <div class="author-card" v-if="video.userNickname">
          <router-link :to="`/user/${video.userId}`" class="author-info">
            <el-avatar :size="48" :src="video.userAvatar" />
            <span class="name">{{ video.userNickname }}</span>
          </router-link>
        </div>

        <div class="comment-section">
          <h3>评论 ({{ video.commentCount }})</h3>
          
          <div class="comment-input" v-if="userStore.isLoggedIn()">
            <el-input
              v-model="commentContent"
              type="textarea"
              :rows="2"
              placeholder="发表评论..."
              maxlength="500"
            />
            <el-button type="primary" @click="submitComment" :disabled="!commentContent.trim()">
              发表
            </el-button>
          </div>
          <div class="login-tip" v-else>
            <router-link to="/login">登录</router-link> 后发表评论
          </div>

          <div class="comment-list">
            <div v-for="comment in comments" :key="comment.id" class="comment-item">
              <el-avatar :size="36" :src="comment.userAvatar" />
              <div class="comment-content">
                <div class="comment-header">
                  <span class="nickname">{{ comment.userNickname }}</span>
                  <span class="time">{{ formatTime(comment.createTime) }}</span>
                </div>
                <p class="text">{{ comment.content }}</p>
              </div>
            </div>
          </div>

          <el-empty v-if="comments.length === 0" description="暂无评论" />
        </div>
      </div>

      <!-- 右侧剧集列表 -->
      <div class="episode-sidebar" v-if="video.isSeries === 1 && video.episodes?.length">
        <div class="episode-header">
          <h3>选集</h3>
          <span class="episode-count">共{{ video.episodeCount }}集</span>
        </div>
        <div class="episode-list">
          <div 
            v-for="ep in video.episodes" 
            :key="ep.id" 
            class="episode-item"
            :class="{ active: currentEpisode === ep.episodeNum }"
            @click="switchEpisode(ep.episodeNum)"
          >
            <span class="ep-num">{{ ep.episodeNum }}</span>
            <span class="ep-title">{{ ep.title || `第${ep.episodeNum}集` }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'
import { getVideoDetail, likeVideo, collectVideo, getComments, addComment, getVideoHistory, saveVideoHistory } from '@/api'
import DPlayer from 'dplayer'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const loading = ref(true)
const video = ref(null)
const comments = ref([])
const commentContent = ref('')
const playerRef = ref(null)
const currentEpisode = ref(1)
const savedProgress = ref(0)
let player = null
let saveTimer = null

onMounted(async () => {
  await loadVideo()
})

onUnmounted(() => {
  // 同步保存，不等待结果
  saveCurrentProgress().catch(() => {})
  player?.destroy()
  if (saveTimer) clearInterval(saveTimer)
})

watch(() => route.query.ep, async (newEp) => {
  if (newEp && video.value) {
    saveCurrentProgress().catch(() => {})
    currentEpisode.value = parseInt(newEp)
    savedProgress.value = 0
    await switchToEpisode(currentEpisode.value)
  }
})

const loadVideo = async () => {
  loading.value = true
  try {
    // 先获取历史记录
    let historyEp = 1
    let historyProgress = 0
    if (userStore.isLoggedIn()) {
      try {
        const history = await getVideoHistory(route.params.id)
        if (history) {
          historyEp = history.lastEpisode || 1
          historyProgress = history.progress || 0
        }
      } catch (e) { /* ignore */ }
    }

    // 确定要播放的集数
    let ep = route.query.ep ? parseInt(route.query.ep) : historyEp
    if (isNaN(ep) || ep < 1) ep = 1
    
    currentEpisode.value = ep
    
    // 如果当前集数和历史记录的集数一致,则恢复进度
    savedProgress.value = (ep === historyEp) ? historyProgress : 0

    try {
      video.value = await getVideoDetail(route.params.id, { episode: ep })
      
      // 检查权限
      if (video.value.needPermission === 1 && !video.value.hasPermission) {
        ElMessage.error('您没有权限观看此视频')
        router.push(`/detail/${route.params.id}`)
        return
      }
      
      console.log('Video loaded:', video.value)
    } catch (e) {
      console.error('Failed to load video detail:', e)
      console.error('Video ID:', route.params.id, 'Episode:', ep)
      console.error('Error details:', JSON.stringify(e, null, 2))
      
      // 如果是权限错误,跳转到详情页
      if (e?.msg?.includes('权限')) {
        ElMessage.error('您没有权限观看此视频')
        router.push(`/detail/${route.params.id}`)
      } else if (e?.msg?.includes('地址缺失') || e?.msg?.includes('重新导入')) {
        ElMessage.error('视频文件缺失，请联系管理员')
        router.push(`/detail/${route.params.id}`)
      } else {
        ElMessage.error(e?.msg || '加载视频失败')
      }
      return
    }

    try {
      const commentsRes = await getComments(route.params.id, { pageNum: 1, pageSize: 50 })
      comments.value = commentsRes?.rows || []
    } catch (e) {
      console.error('Failed to load comments:', e)
      comments.value = []
    }

    await nextTick()
    initPlayer()

    // 定时保存进度
    if (userStore.isLoggedIn()) {
      saveTimer = setInterval(saveCurrentProgress, 10000)
    }
  } finally {
    loading.value = false
  }
}

const initPlayer = () => {
  if (!playerRef.value) return
  
  // 检查视频URL是否存在
  if (!video.value?.videoUrl) {
    ElMessage.error('视频地址不存在，无法播放')
    console.error('Video URL is empty:', video.value)
    return
  }

  if (player) {
    player.destroy()
    player = null
  }

  try {
    player = new DPlayer({
      container: playerRef.value,
      video: {
        url: video.value.videoUrl
      }
    })

    // 跳转到上次观看位置
    if (savedProgress.value > 0) {
      player.on('canplay', () => {
        if (savedProgress.value > 0) {
          player.seek(savedProgress.value)
          ElMessage.success(`已跳转到上次观看位置 ${formatDuration(savedProgress.value)}`)
          savedProgress.value = 0
        }
      })
    }
  } catch (err) {
    console.error('Failed to initialize player:', err)
    ElMessage.error('播放器初始化失败')
  }
}

const saveCurrentProgress = async () => {
  if (!userStore.isLoggedIn() || !player || !video.value) return
  const progress = Math.floor(player.video.currentTime)
  if (progress > 0) {
    try {
      await saveVideoHistory(video.value.id, progress, currentEpisode.value)
    } catch (e) { /* ignore */ }
  }
}

const switchEpisode = (epNum) => {
  if (epNum === currentEpisode.value) return
  router.push({ query: { ep: epNum } })
}

const switchToEpisode = async (epNum) => {
  const episode = video.value.episodes?.find(e => e.episodeNum === epNum)
  if (episode && episode.videoUrl) {
    video.value.videoUrl = episode.videoUrl
    await nextTick()
    initPlayer()
  } else {
    ElMessage.error('该集视频地址不存在')
  }
}

const handleLike = async () => {
  if (!userStore.isLoggedIn()) {
    ElMessage.warning('请先登录')
    return
  }
  await likeVideo(video.value.id)
  video.value.isLiked = !video.value.isLiked
  video.value.likeCount += video.value.isLiked ? 1 : -1
}

const handleCollect = async () => {
  if (!userStore.isLoggedIn()) {
    ElMessage.warning('请先登录')
    return
  }
  await collectVideo(video.value.id)
  video.value.isCollected = !video.value.isCollected
  video.value.collectCount += video.value.isCollected ? 1 : -1
}

const submitComment = async () => {
  await addComment({
    videoId: video.value.id,
    content: commentContent.value
  })
  ElMessage.success('评论成功')
  commentContent.value = ''
  const res = await getComments(route.params.id, { pageNum: 1, pageSize: 50 })
  comments.value = res.rows
  video.value.commentCount++
}

const formatTime = (time) => {
  if (!time) return ''
  return new Date(time).toLocaleDateString('zh-CN')
}

const formatDuration = (seconds) => {
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}
</script>

<style lang="scss" scoped>
.video-page {
  max-width: 1200px;
  margin: 0 auto;
}

.video-container {
  display: flex;
  gap: 20px;
}

.video-main {
  flex: 1;
  min-width: 0;
}

.player-wrap {
  background: #000;
  border-radius: 8px;
  overflow: hidden;

  .player {
    aspect-ratio: 16/9;
  }
}

.video-info {
  padding: 20px 0;

  .title {
    font-size: 20px;
    font-weight: 600;
    margin-bottom: 12px;
  }

  .stats {
    display: flex;
    gap: 16px;
    color: #999;
    font-size: 13px;
    margin-bottom: 16px;

    span {
      display: flex;
      align-items: center;
      gap: 4px;
    }
  }

  .actions {
    display: flex;
    gap: 12px;
    margin-bottom: 16px;
  }

  .description {
    color: #666;
    font-size: 14px;
    line-height: 1.6;
    padding: 12px;
    background: #f8f8f8;
    border-radius: 6px;
  }
}

.author-card {
  padding: 16px;
  background: #fff;
  border-radius: 8px;
  margin-bottom: 20px;

  .author-info {
    display: flex;
    align-items: center;
    gap: 12px;

    .name {
      font-weight: 500;
    }
  }
}

.comment-section {
  background: #fff;
  border-radius: 8px;
  padding: 20px;

  h3 {
    margin-bottom: 16px;
  }

  .comment-input {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-bottom: 20px;

    .el-button {
      align-self: flex-end;
    }
  }

  .login-tip {
    color: #999;
    margin-bottom: 20px;

    a {
      color: #00a1d6;
    }
  }

  .comment-item {
    display: flex;
    gap: 12px;
    padding: 16px 0;
    border-bottom: 1px solid #f0f0f0;

    &:last-child {
      border-bottom: none;
    }

    .comment-content {
      flex: 1;

      .comment-header {
        display: flex;
        gap: 12px;
        margin-bottom: 6px;

        .nickname {
          font-weight: 500;
        }

        .time {
          color: #999;
          font-size: 12px;
        }
      }

      .text {
        color: #333;
        line-height: 1.5;
      }
    }
  }
}

/* 右侧剧集列表 */
.episode-sidebar {
  width: 280px;
  flex-shrink: 0;
  background: #fff;
  border-radius: 8px;
  padding: 16px;
  height: fit-content;
  position: sticky;
  top: 76px;

  .episode-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
    padding-bottom: 12px;
    border-bottom: 1px solid #f0f0f0;

    h3 {
      font-size: 16px;
      font-weight: 600;
      margin: 0;
    }

    .episode-count {
      font-size: 13px;
      color: #999;
    }
  }

  .episode-list {
    max-height: 500px;
    overflow-y: auto;

    &::-webkit-scrollbar {
      width: 4px;
    }

    &::-webkit-scrollbar-thumb {
      background: #ddd;
      border-radius: 2px;
    }
  }

  .episode-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 12px;
    border-radius: 6px;
    cursor: pointer;
    transition: background 0.2s;

    &:hover {
      background: #f5f5f5;
    }

    &.active {
      background: #e6f7ff;
      color: #00a1d6;

      .ep-num {
        background: #00a1d6;
        color: #fff;
      }
    }

    .ep-num {
      width: 28px;
      height: 28px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #f0f0f0;
      border-radius: 4px;
      font-size: 13px;
      font-weight: 500;
      flex-shrink: 0;
    }

    .ep-title {
      font-size: 14px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }
}
</style>
