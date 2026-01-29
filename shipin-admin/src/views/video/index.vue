<template>
  <div class="page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>视频管理</span>
          <div class="toolbar">
            <el-button type="danger" @click="handleBatchDelete" :disabled="selectedVideoIds.length === 0">
              <el-icon><Delete /></el-icon>
              批量删除
            </el-button>
            <div class="search-box">
              <el-input v-model="keyword" placeholder="搜索视频" clearable style="width: 200px" @keyup.enter="loadData" />
              <el-select v-model="status" placeholder="状态" clearable style="width: 120px" @change="loadData">
                <el-option label="审核中" :value="0" /><el-option label="已发布" :value="1" /><el-option label="已下架" :value="2" />
              </el-select>
              <el-button type="primary" @click="loadData">搜索</el-button>
            </div>
          </div>
        </div>
      </template>
      <el-table :data="list" v-loading="loading" ref="videoTable" @selection-change="handleSelectionChange">
        <el-table-column type="selection" width="55" />
        <el-table-column label="序号" width="80" type="index" :index="(index) => (pageNum - 1) * pageSize + index + 1" />
        <el-table-column label="封面" width="120">
          <template #default="{ row }"><el-image :src="row.coverUrl" style="width: 80px; height: 45px" fit="cover" /></template>
        </el-table-column>
        <el-table-column prop="title" label="标题" show-overflow-tooltip />
        <el-table-column label="作者" width="120">
          <template #default="{ row }">
            {{ row.teacherName || row.userNickname || '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="categoryName" label="分类" width="100" />
        <el-table-column prop="viewCount" label="播放" width="80" />
        <el-table-column prop="likeCount" label="点赞" width="80" />
        <el-table-column label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : row.status === 0 ? 'warning' : 'danger'">
              {{ row.status === 1 ? '已发布' : row.status === 0 ? '审核中' : '已下架' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="发布时间" width="180" />
        <el-table-column label="操作" width="250">
          <template #default="{ row }">
            <el-button size="small" @click="openEditDialog(row)">编辑</el-button>
            <el-button v-if="row.status !== 1" size="small" type="success" @click="changeStatus(row, 1)">通过</el-button>
            <el-button v-if="row.status === 1" size="small" type="warning" @click="changeStatus(row, 2)">下架</el-button>
            <el-button size="small" type="danger" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination v-model:current-page="pageNum" :page-size="pageSize" :total="total" layout="total, prev, pager, next" @current-change="loadData" style="margin-top: 20px" />
    </el-card>

    <!-- 编辑视频弹窗 -->
    <el-dialog v-model="editDialogVisible" title="编辑视频" width="600px">
      <el-form :model="editForm" label-width="100px">
        <el-form-item label="封面">
          <div style="display: flex; align-items: center; gap: 12px;">
            <el-image :src="editForm.coverUrl" style="width: 120px; height: 68px" fit="cover" />
            <el-input v-model="editForm.coverUrl" placeholder="封面URL" />
          </div>
        </el-form-item>
        <el-form-item label="标题">
          <el-input v-model="editForm.title" />
        </el-form-item>
        <el-form-item label="分类">
          <el-select v-model="editForm.categoryId" placeholder="选择分类">
            <el-option v-for="cat in categories" :key="cat.id" :label="cat.name" :value="cat.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="简介">
          <el-input v-model="editForm.description" type="textarea" :rows="3" />
        </el-form-item>
        <el-form-item label="讲师姓名">
          <el-input v-model="editForm.teacherName" placeholder="请输入讲师姓名" />
        </el-form-item>
        <el-form-item label="讲师头像">
          <el-input v-model="editForm.teacherAvatar" placeholder="讲师头像URL" />
        </el-form-item>
        <el-form-item label="讲师简介">
          <el-input v-model="editForm.teacherIntro" type="textarea" :rows="2" placeholder="请输入讲师简介" />
        </el-form-item>
        <el-form-item label="状态">
          <el-radio-group v-model="editForm.status">
            <el-radio :value="0">审核中</el-radio>
            <el-radio :value="1">已发布</el-radio>
            <el-radio :value="2">已下架</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="editDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="saveVideo">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Delete } from '@element-plus/icons-vue'
import { getVideoList, updateVideoStatus, updateVideo, deleteVideo, batchDeleteVideo, getCategoryList } from '@/api'

const loading = ref(false)
const list = ref([])
const categories = ref([])
const total = ref(0)
const pageNum = ref(1)
const pageSize = ref(10)
const keyword = ref('')
const status = ref(null)
const editDialogVisible = ref(false)
const videoTable = ref(null)
const selectedVideoIds = ref([])
const editForm = reactive({
  id: null, title: '', description: '', categoryId: null, coverUrl: '', status: 1
})

onMounted(async () => {
  categories.value = await getCategoryList()
  loadData()
})

const loadData = async () => {
  loading.value = true
  try {
    const res = await getVideoList({ pageNum: pageNum.value, pageSize: pageSize.value, keyword: keyword.value, status: status.value })
    list.value = res.rows; total.value = res.total
  } finally { loading.value = false }
}

const openEditDialog = (row) => {
  Object.assign(editForm, {
    id: row.id,
    title: row.title || '',
    description: row.description || '',
    categoryId: row.categoryId,
    coverUrl: row.coverUrl || '',
    status: row.status
  })
  editDialogVisible.value = true
}

const saveVideo = async () => {
  await updateVideo(editForm)
  ElMessage.success('保存成功')
  editDialogVisible.value = false
  loadData()
}

const changeStatus = async (row, newStatus) => {
  await updateVideoStatus(row.id, newStatus)
  ElMessage.success('操作成功'); loadData()
}

const handleDelete = async (row) => {
  await ElMessageBox.confirm('确定删除该视频?', '提示', { type: 'warning' })
  await deleteVideo(row.id)
  ElMessage.success('删除成功'); loadData()
}

const handleSelectionChange = (selection) => {
  selectedVideoIds.value = selection.map(row => row.id)
}

const handleBatchDelete = async () => {
  if (selectedVideoIds.value.length === 0) {
    ElMessage.warning('请选择要删除的视频')
    return
  }
  await ElMessageBox.confirm(`确定删除选中的${selectedVideoIds.value.length}个视频?`, '提示', { type: 'warning' })
  await batchDeleteVideo(selectedVideoIds.value)
  ElMessage.success('删除成功'); 
  selectedVideoIds.value = []
  loadData()
}
</script>

<style lang="scss" scoped>
.card-header { display: flex; justify-content: space-between; align-items: center; }
.toolbar { display: flex; align-items: center; gap: 15px; }
.search-box { display: flex; gap: 10px; }
</style>
