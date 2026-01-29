<template>
  <div class="search-page">
    <h2 class="search-title">
      搜索结果: <span>{{ keyword }}</span>
    </h2>

    <div class="video-grid" v-loading="loading">
      <transition-group name="list">
        <VideoCard v-for="video in videos" :key="video.id" :video="video" />
      </transition-group>
    </div>

    <div class="pagination" v-if="total > 0">
      <el-pagination
        v-model:current-page="pageNum"
        :page-size="pageSize"
        :total="total"
        layout="prev, pager, next"
        @current-change="loadVideos"
      />
    </div>

    <el-empty v-if="!loading && videos.length === 0" description="未找到相关视频" />
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { searchVideo } from '@/api'
import VideoCard from '@/components/VideoCard.vue'

const route = useRoute()
const loading = ref(false)
const videos = ref([])
const keyword = ref('')
const pageNum = ref(1)
const pageSize = ref(20)
const total = ref(0)

const loadVideos = async () => {
  if (!keyword.value) return
  loading.value = true
  try {
    const res = await searchVideo({
      keyword: keyword.value,
      pageNum: pageNum.value,
      pageSize: pageSize.value
    })
    videos.value = res.rows
    total.value = res.total
  } finally {
    loading.value = false
  }
}

watch(() => route.query.keyword, (val) => {
  if (val) {
    keyword.value = val
    pageNum.value = 1
    loadVideos()
  }
}, { immediate: true })
</script>

<style lang="scss" scoped>
.search-page {
  .search-title {
    font-size: 18px;
    margin-bottom: 20px;

    span {
      color: #00a1d6;
    }
  }

  .video-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 20px;
    min-height: 200px;
  }

  .pagination {
    margin-top: 30px;
    display: flex;
    justify-content: center;
  }
}
</style>
