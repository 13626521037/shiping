<template>
  <div class="video-card" @click="handleClick">
    <div class="cover">
      <img :src="video.coverUrl || 'https://via.placeholder.com/320x180/f0f0f0/999999?text=No+Cover'" :alt="video.title" />
      <span class="episode-badge" v-if="video.isSeries === 1">
        {{ video.episodeCount }}集
      </span>
      <!-- 权限锁图标 -->
      <div class="permission-lock" v-if="video.needPermission === 1 && !video.hasPermission">
        <el-icon><Lock /></el-icon>
        <span>需要权限</span>
      </div>
    </div>
    <div class="info">
      <h3 class="title">{{ video.title }}</h3>
      <div class="meta">
        <span class="author">{{ video.userNickname }}</span>
        <span class="stats">
          <el-icon><VideoPlay /></el-icon>
          {{ formatCount(video.viewCount) }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { getVideoHistory } from '@/api'

const props = defineProps({
  video: Object
})

const router = useRouter()
const userStore = useUserStore()

const handleClick = async () => {
  // 跳转到详情页
  router.push({ path: `/detail/${props.video.id}` })
}

const formatDuration = (seconds) => {
  if (!seconds) return '00:00'
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
}

const formatCount = (count) => {
  if (!count) return '0'
  if (count >= 10000) return (count / 10000).toFixed(1) + '万'
  return count.toString()
}
</script>

<style lang="scss" scoped>
.video-card {
  display: block;
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);

    .cover img {
      transform: scale(1.05);
    }
  }

  .cover {
    position: relative;
    aspect-ratio: 16/9;
    overflow: hidden;
    background: #f0f0f0;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s ease;
    }

    .duration {
      display: none;
    }

    .episode-badge {
      position: absolute;
      left: 6px;
      top: 6px;
      background: #00a1d6;
      color: #fff;
      font-size: 11px;
      padding: 2px 8px;
      border-radius: 4px;
    }

    .permission-lock {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.6);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      color: #fff;
      font-size: 14px;
      gap: 8px;

      .el-icon {
        font-size: 32px;
      }

      span {
        font-weight: 500;
      }
    }
  }

  .info {
    padding: 10px 12px;

    .title {
      font-size: 14px;
      font-weight: 500;
      line-height: 1.4;
      color: #333;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      margin-bottom: 8px;
    }

    .meta {
      display: flex;
      justify-content: space-between;
      font-size: 12px;
      color: #999;

      .stats {
        display: flex;
        align-items: center;
        gap: 4px;
      }
    }
  }
}
</style>
