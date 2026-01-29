<template>
  <div class="history-page">
    <div class="page-header">
      <h2>观看历史</h2>
    </div>

    <div class="history-list" v-loading="loading">
      <div v-for="item in historyList" :key="item.id" class="history-item" @click="goToVideo(item)">
        <div class="video-cover">
          <img :src="item.coverUrl" :alt="item.title" />
          <div class="progress-bar">
            <div class="progress" :style="{ width: getProgressPercent(item) + '%' }"></div>
          </div>
        </div>
        <div class="video-info">
          <h3 class="title">{{ item.title }}</h3>
          <p class="meta">
            <span>{{ item.userNickname }}</span>
            <span>第{{ item.lastEpisode || 1 }}集 观看至 {{ formatDuration(item.watchProgress) }}</span>
          </p>
          <p class="time">{{ formatTime(item.updateTime) }}</p>
        </div>
        <el-button class="delete-btn" text @click.stop="deleteHistory(item.id)">
          <el-icon><Delete /></el-icon>
        </el-button>
      </div>

      <el-empty v-if="!loading && historyList.length === 0" description="暂无观看记录" />
    </div>

    <div class="pagination" v-if="total > pageSize">
      <el-pagination
        v-model:current-page="pageNum"
        :page-size="pageSize"
        :total="total"
        layout="prev, pager, next"
        @current-change="loadHistory"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getHistoryList, deleteVideoHistory } from '@/api'

const router = useRouter()
const loading = ref(false)
const historyList = ref([])
const pageNum = ref(1)
const pageSize = ref(20)
const total = ref(0)

onMounted(() => {
  loadHistory()
})

const loadHistory = async () => {
  loading.value = true
  try {
    const res = await getHistoryList({ pageNum: pageNum.value, pageSize: pageSize.value })
    historyList.value = res.rows
    total.value = res.total
  } finally {
    loading.value = false
  }
}

const goToVideo = (item) => {
  const query = {}
  if (item.lastEpisode > 1) query.ep = item.lastEpisode
  router.push({ path: `/video/${item.videoId}`, query })
}

const deleteHistory = async (id) => {
  await ElMessageBox.confirm('确定删除该观看记录？', '提示', { type: 'warning' })
  await deleteVideoHistory(id)
  ElMessage.success('删除成功')
  loadHistory()
}

const getProgressPercent = (item) => {
  if (!item.duration || item.duration === 0) return 0
  return Math.min(100, (item.watchProgress / item.duration) * 100)
}

const formatDuration = (seconds) => {
  if (!seconds) return '00:00'
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

const formatTime = (time) => {
  if (!time) return ''
  const date = new Date(time)
  const now = new Date()
  const diff = now - date
  if (diff < 60000) return '刚刚'
  if (diff < 3600000) return Math.floor(diff / 60000) + '分钟前'
  if (diff < 86400000) return Math.floor(diff / 3600000) + '小时前'
  return date.toLocaleDateString('zh-CN')
}
</script>

<style lang="scss" scoped>
.history-page {
  max-width: 900px;
  margin: 0 auto;
}

.page-header {
  margin-bottom: 20px;
  
  h2 {
    font-size: 20px;
    font-weight: 600;
  }
}

.history-list {
  background: #fff;
  border-radius: 8px;
  padding: 16px;
}

.history-item {
  display: flex;
  gap: 16px;
  padding: 16px 0;
  border-bottom: 1px solid #f0f0f0;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #fafafa;
  }

  &:last-child {
    border-bottom: none;
  }

  .video-cover {
    position: relative;
    width: 180px;
    flex-shrink: 0;

    img {
      width: 100%;
      aspect-ratio: 16/9;
      object-fit: cover;
      border-radius: 6px;
    }

    .duration {
      position: absolute;
      right: 6px;
      bottom: 10px;
      background: rgba(0,0,0,0.7);
      color: #fff;
      font-size: 12px;
      padding: 2px 6px;
      border-radius: 3px;
    }

    .progress-bar {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: rgba(255,255,255,0.3);
      border-radius: 0 0 6px 6px;

      .progress {
        height: 100%;
        background: #00a1d6;
        border-radius: 0 0 0 6px;
      }
    }
  }

  .video-info {
    flex: 1;
    min-width: 0;

    .title {
      font-size: 15px;
      font-weight: 500;
      margin-bottom: 8px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .meta {
      font-size: 13px;
      color: #999;
      margin-bottom: 6px;

      span {
        margin-right: 16px;
      }
    }

    .time {
      font-size: 12px;
      color: #bbb;
    }
  }

  .delete-btn {
    align-self: center;
    color: #999;

    &:hover {
      color: #f56c6c;
    }
  }
}

.pagination {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}
</style>
