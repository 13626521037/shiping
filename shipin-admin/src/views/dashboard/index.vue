<template>
  <div class="dashboard">
    <el-row :gutter="20">
      <el-col :span="6">
        <div class="stat-card" style="background: #409EFF;">
          <div class="stat-icon"><el-icon size="40"><User /></el-icon></div>
          <div class="stat-info"><div class="stat-value">{{ data.userCount }}</div><div class="stat-label">用户总数</div></div>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="stat-card" style="background: #67C23A;">
          <div class="stat-icon"><el-icon size="40"><VideoPlay /></el-icon></div>
          <div class="stat-info"><div class="stat-value">{{ data.videoCount }}</div><div class="stat-label">视频总数</div></div>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="stat-card" style="background: #E6A23C;">
          <div class="stat-icon"><el-icon size="40"><ChatDotRound /></el-icon></div>
          <div class="stat-info"><div class="stat-value">{{ data.commentCount }}</div><div class="stat-label">评论总数</div></div>
        </div>
      </el-col>
      <el-col :span="6">
        <div class="stat-card" style="background: #F56C6C;">
          <div class="stat-icon"><el-icon size="40"><TrendCharts /></el-icon></div>
          <div class="stat-info"><div class="stat-value">{{ data.todayVideoCount }}</div><div class="stat-label">今日新增视频</div></div>
        </div>
      </el-col>
    </el-row>
    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="12">
        <el-card header="今日数据">
          <p>今日新增用户: {{ data.todayUserCount }}</p>
          <p>今日新增视频: {{ data.todayVideoCount }}</p>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getDashboard } from '@/api'

const data = ref({ userCount: 0, videoCount: 0, commentCount: 0, todayUserCount: 0, todayVideoCount: 0 })

onMounted(async () => { data.value = await getDashboard() })
</script>

<style lang="scss" scoped>
.stat-card { display: flex; align-items: center; padding: 20px; border-radius: 8px; color: #fff; }
.stat-icon { margin-right: 20px; }
.stat-value { font-size: 28px; font-weight: 600; }
.stat-label { font-size: 14px; opacity: 0.9; }
</style>
