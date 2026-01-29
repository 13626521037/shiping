<template>
  <div class="page">
    <el-card>
      <template #header><span>评论管理</span></template>
      <el-table :data="list" v-loading="loading">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column label="用户" width="150">
          <template #default="{ row }">
            <div style="display: flex; align-items: center; gap: 8px;">
              <el-avatar :size="32" :src="row.userAvatar" />
              <span>{{ row.userNickname }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="videoId" label="视频ID" width="100" />
        <el-table-column prop="content" label="评论内容" show-overflow-tooltip />
        <el-table-column prop="createTime" label="评论时间" width="180" />
        <el-table-column label="操作" width="100">
          <template #default="{ row }">
            <el-button size="small" type="danger" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination v-model:current-page="pageNum" :page-size="pageSize" :total="total" layout="total, prev, pager, next" @current-change="loadData" style="margin-top: 20px" />
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getCommentList, deleteComment } from '@/api'

const loading = ref(false)
const list = ref([])
const total = ref(0)
const pageNum = ref(1)
const pageSize = ref(10)

onMounted(() => loadData())

const loadData = async () => {
  loading.value = true
  try {
    const res = await getCommentList({ pageNum: pageNum.value, pageSize: pageSize.value })
    list.value = res.rows; total.value = res.total
  } finally { loading.value = false }
}

const handleDelete = async (row) => {
  await ElMessageBox.confirm('确定删除该评论?', '提示', { type: 'warning' })
  await deleteComment(row.id)
  ElMessage.success('删除成功'); loadData()
}
</script>
