<template>
  <div class="detail-page" v-loading="loading">
    <!-- 无权限提示 -->
    <div class="no-permission" v-if="video && video.needPermission === 1 && !video.hasPermission">
      <el-card>
        <div class="no-permission-content">
          <el-icon class="lock-icon"><Lock /></el-icon>
          <h2>您没有权限观看此视频</h2>
          <p>该视频需要特定权限才能观看，请联系管理员获取权限</p>
          <div class="video-info">
            <img :src="video.coverUrl" :alt="video.title" />
            <div class="info">
              <h3>{{ video.title }}</h3>
              <p class="desc">{{ video.description || video.courseIntro }}</p>
            </div>
          </div>
          <el-button type="primary" @click="$router.push('/')">返回首页</el-button>
        </div>
      </el-card>
    </div>

    <!-- 有权限或公开视频 -->
    <div class="detail-container" v-if="video && (video.needPermission === 0 || video.hasPermission)">
      <!-- 左侧主内容 -->
      <div class="detail-main">
        <!-- 顶部信息 -->
        <div class="video-header">
          <div class="cover-wrap">
            <img :src="video.coverUrl" :alt="video.title" />
          </div>
          <div class="header-info">
            <h1 class="title">{{ video.title }}</h1>
            <div class="meta">
              <span v-if="video.episodeCount > 1">共{{ video.episodeCount }}集</span>
              <span><el-icon><VideoPlay /></el-icon> {{ formatCount(video.viewCount) }}次学习</span>
            </div>
            <div class="tags" v-if="video.tags">
              <el-tag v-for="tag in video.tags.split('+')" :key="tag" size="small">{{ tag.trim() }}</el-tag>
            </div>
            <div class="actions">
              <el-button type="primary" size="large" @click="goWatch">
                <el-icon><VideoPlay /></el-icon>
                立即观看
              </el-button>
              <el-button v-if="video.pptUrl" type="success" size="large" @click="viewPPT">
                <el-icon><Document /></el-icon>
                查看PPT
              </el-button>
              <el-button :type="video.isCollected ? 'warning' : ''" @click="handleCollect">
                <el-icon><Star /></el-icon>
                {{ video.isCollected ? '已收藏' : '收藏' }}
              </el-button>
            </div>
          </div>
        </div>

        <!-- 课程介绍 -->
        <div class="section" v-if="video.courseIntro || video.description">
          <h2 class="section-title">课程介绍</h2>
          <div class="section-content">
            <div class="course-intro" v-html="formatContent(video.courseIntro || video.description)"></div>
          </div>
        </div>

        <!-- 课程大纲 -->
        <div class="section" v-if="video.courseOutline">
          <h2 class="section-title">课程大纲</h2>
          <div class="section-content">
            <div class="course-outline" v-html="formatContent(video.courseOutline)"></div>
          </div>
        </div>

        <!-- 课程列表 -->
        <div class="section">
          <h2 class="section-title">课程列表</h2>
          <div class="episode-list" v-if="video.episodes?.length">
            <div 
              v-for="ep in video.episodes" 
              :key="ep.id" 
              class="episode-item"
              @click="goWatch(ep.episodeNum)"
            >
              <el-icon class="play-icon"><VideoPlay /></el-icon>
              <div class="ep-info">
                <span class="ep-title">{{ ep.title || `第${ep.episodeNum}集` }}</span>
              </div>
            </div>
          </div>
          <div class="episode-list" v-else>
            <div class="episode-item" @click="goWatch(1)">
              <el-icon class="play-icon"><VideoPlay /></el-icon>
              <div class="ep-info">
                <span class="ep-title">{{ video.title }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 课程评论 -->
        <div class="section">
          <h2 class="section-title">课程评论 <span class="count">({{ video.commentCount }}条评论)</span></h2>
          
          <div class="comment-input" v-if="userStore.isLoggedIn()">
            <el-input
              v-model="commentContent"
              type="textarea"
              :rows="3"
              placeholder="说说你的学习心得..."
              maxlength="500"
            />
            <el-button type="primary" @click="submitComment" :disabled="!commentContent.trim()">
              发表评论
            </el-button>
          </div>
          <div class="login-tip" v-else>
            <router-link to="/login">登录</router-link> 后发表评论
          </div>

          <div class="comment-list">
            <div v-for="comment in comments" :key="comment.id" class="comment-item">
              <el-avatar :size="40" :src="comment.userAvatar" />
              <div class="comment-content">
                <div class="comment-header">
                  <span class="nickname">{{ comment.userNickname }}</span>
                  <span class="time">{{ formatTime(comment.createTime) }}</span>
                </div>
                <p class="text">{{ comment.content }}</p>
              </div>
            </div>
          </div>
          <el-empty v-if="comments.length === 0" description="暂无评论，快来抢沙发吧~" />
        </div>
      </div>

      <!-- 右侧边栏 -->
      <div class="detail-sidebar">
        <!-- 讲师信息 -->
        <div class="sidebar-card" v-if="video.teacherName">
          <h3 class="card-title">课程讲师</h3>
          <div class="teacher-info">
            <div class="teacher-name">{{ video.teacherName }}</div>
          </div>
        </div>

        <!-- 课程统计 -->
        <div class="sidebar-card">
          <h3 class="card-title">课程信息</h3>
          <div class="stats-grid">
            <div class="stat-item">
              <div class="stat-value">{{ formatCount(video.viewCount) }}</div>
              <div class="stat-label">学习人数</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">{{ video.episodeCount || 1 }}</div>
              <div class="stat-label">课程集数</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">{{ formatCount(video.collectCount) }}</div>
              <div class="stat-label">收藏数</div>
            </div>
            <div class="stat-item" v-if="video.duration">
              <div class="stat-value">{{ formatDuration(video.duration) }}</div>
              <div class="stat-label">课程时长</div>
            </div>
          </div>
        </div>

        <!-- 岗位信息 -->
        <div class="sidebar-card" v-if="video.tags">
          <h3 class="card-title">适用岗位</h3>
          <div class="position-tags">
            <el-tag v-for="tag in video.tags.split('+')" :key="tag" type="warning" size="large">
              {{ tag.trim() }}
            </el-tag>
          </div>
        </div>

        <!-- 分类信息 -->
        <div class="sidebar-card" v-if="video.categoryName">
          <h3 class="card-title">课程分类</h3>
          <div class="category-info">
            <el-tag type="info" size="large">{{ video.categoryName }}</el-tag>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'
import { getVideoDetail, collectVideo, getComments, addComment } from '@/api'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const loading = ref(true)
const video = ref(null)
const comments = ref([])
const commentContent = ref('')

onMounted(async () => {
  await loadVideo()
})

const loadVideo = async () => {
  loading.value = true
  try {
    video.value = await getVideoDetail(route.params.id)
    const commentsRes = await getComments(route.params.id, { pageNum: 1, pageSize: 50 })
    comments.value = commentsRes.rows
  } catch (error) {
    // 如果是权限错误，显示无权限提示
    if (error.code === 403 || error.msg?.includes('权限')) {
      ElMessage.error('您没有权限观看此视频')
    } else {
      ElMessage.error('加载失败')
    }
  } finally {
    loading.value = false
  }
}

const goWatch = (episode) => {
  // 检查权限
  if (video.value.needPermission === 1 && !video.value.hasPermission) {
    ElMessage.warning('您没有权限观看此视频')
    return
  }
  const ep = episode && !isNaN(episode) ? episode : 1
  router.push({ path: `/video/${video.value.id}`, query: { ep } })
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

const viewPPT = () => {
  if (video.value.pptUrl) {
    window.open(video.value.pptUrl, '_blank')
  }
}

const submitComment = async () => {
  await addComment({ videoId: video.value.id, content: commentContent.value })
  ElMessage.success('评论成功')
  commentContent.value = ''
  const res = await getComments(route.params.id, { pageNum: 1, pageSize: 50 })
  comments.value = res.rows
  video.value.commentCount++
}

const formatCount = (count) => {
  if (!count) return '0'
  if (count >= 10000) return (count / 10000).toFixed(1) + '万'
  return count.toString()
}

const formatTime = (time) => {
  if (!time) return ''
  return new Date(time).toLocaleDateString('zh-CN')
}

const formatContent = (content) => {
  if (!content) return ''
  return content.replace(/\n/g, '<br>')
}

const formatDuration = (seconds) => {
  if (!seconds) return '0秒'
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs = seconds % 60
  
  if (hours > 0) {
    return `${hours}小时${minutes}分${secs}秒`
  } else if (minutes > 0) {
    return `${minutes}分${secs}秒`
  } else {
    return `${secs}秒`
  }
}
</script>

<style lang="scss" scoped>
.detail-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.detail-container {
  display: flex;
  gap: 24px;
}

.detail-main {
  flex: 1;
  min-width: 0;
}

.detail-sidebar {
  width: 300px;
  flex-shrink: 0;
}

/* 顶部信息 */
.video-header {
  display: flex;
  gap: 24px;
  background: #fff;
  border-radius: 8px;
  padding: 24px;
  margin-bottom: 20px;

  .cover-wrap {
    width: 320px;
    flex-shrink: 0;
    border-radius: 8px;
    overflow: hidden;

    img {
      width: 100%;
      aspect-ratio: 16/9;
      object-fit: cover;
    }
  }

  .header-info {
    flex: 1;
    display: flex;
    flex-direction: column;

    .title {
      font-size: 24px;
      font-weight: 600;
      margin-bottom: 12px;
      line-height: 1.4;
    }

    .meta {
      display: flex;
      gap: 16px;
      color: #999;
      font-size: 14px;
      margin-bottom: 16px;

      span {
        display: flex;
        align-items: center;
        gap: 4px;
      }
    }

    .tags {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      margin-bottom: 20px;
    }

    .actions {
      margin-top: auto;
      display: flex;
      gap: 12px;
    }
  }
}

/* 内容区块 */
.section {
  background: #fff;
  border-radius: 8px;
  padding: 24px;
  margin-bottom: 20px;

  .section-title {
    font-size: 18px;
    font-weight: 600;
    margin-bottom: 16px;
    padding-bottom: 12px;
    border-bottom: 1px solid #f0f0f0;

    .count {
      font-size: 14px;
      color: #999;
      font-weight: normal;
    }
  }

  .section-content {
    font-size: 14px;
    line-height: 1.8;
    color: #666;
  }
}

/* 课程介绍和课程大纲 */
.course-intro, .course-outline {
  font-size: 14px;
  line-height: 1.8;
  color: #333;
  word-break: break-word;
}

/* 课程列表 */
.episode-list {
  .episode-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
    border-radius: 6px;
    cursor: pointer;
    transition: background 0.2s;

    &:hover {
      background: #f5f5f5;
    }

    .play-icon {
      font-size: 20px;
      color: #00a1d6;
    }

    .ep-title {
      font-size: 14px;
    }
  }
}

/* 评论 */
.comment-input {
  margin-bottom: 20px;

  .el-button {
    margin-top: 10px;
  }
}

.login-tip {
  color: #999;
  margin-bottom: 20px;
  a { color: #00a1d6; }
}

.comment-list {
  .comment-item {
    display: flex;
    gap: 12px;
    padding: 16px 0;
    border-bottom: 1px solid #f0f0f0;

    &:last-child { border-bottom: none; }

    .comment-content {
      flex: 1;

      .comment-header {
        display: flex;
        gap: 12px;
        margin-bottom: 8px;

        .nickname { font-weight: 500; }
        .time { color: #999; font-size: 12px; }
      }

      .text {
        color: #333;
        line-height: 1.6;
      }
    }
  }
}

/* 侧边栏 */
.sidebar-card {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 16px;

  .card-title {
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 16px;
    padding-bottom: 12px;
    border-bottom: 1px solid #f0f0f0;
  }
}

.teacher-info {
  text-align: center;

  .teacher-name {
    font-size: 16px;
    font-weight: 500;
    margin: 12px 0 8px;
  }

  .teacher-intro {
    font-size: 13px;
    color: #666;
    line-height: 1.8;
    text-align: left;
    max-height: none;
    overflow: visible;
    word-break: break-word;
  }
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  text-align: center;

  .stat-item {
    .stat-value {
      font-size: 20px;
      font-weight: 600;
      color: #00a1d6;
    }

    .stat-label {
      font-size: 12px;
      color: #999;
      margin-top: 4px;
    }
  }
}

.position-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
}

.category-info {
  display: flex;
  justify-content: center;
}

// 无权限提示样式
.no-permission {
  max-width: 800px;
  margin: 40px auto;

  .no-permission-content {
    text-align: center;
    padding: 40px 20px;

    .lock-icon {
      font-size: 80px;
      color: #f56c6c;
      margin-bottom: 20px;
    }

    h2 {
      font-size: 24px;
      color: #333;
      margin-bottom: 12px;
    }

    p {
      font-size: 14px;
      color: #666;
      margin-bottom: 30px;
    }

    .video-info {
      display: flex;
      gap: 20px;
      background: #f5f5f5;
      padding: 20px;
      border-radius: 8px;
      margin: 30px 0;
      text-align: left;

      img {
        width: 200px;
        height: 112px;
        object-fit: cover;
        border-radius: 4px;
      }

      .info {
        flex: 1;

        h3 {
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 12px;
        }

        .desc {
          font-size: 14px;
          color: #666;
          line-height: 1.6;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      }
    }
  }
}
</style>
