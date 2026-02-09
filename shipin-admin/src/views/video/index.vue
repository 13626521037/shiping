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
      <el-pagination
        v-model:current-page="pageNum"
        v-model:page-size="pageSize"
        :total="total"
        :page-sizes="[10, 20, 50, 100, 200]"
        layout="total, sizes, prev, pager, next, jumper"
        @current-change="loadData"
        @size-change="handlePageSizeChange"
        style="margin-top: 20px"
      />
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
        <el-form-item label="课程分类">
          <el-select v-model="editForm.categoryId" placeholder="选择课程分类" clearable>
            <el-option v-for="cat in courseCategories" :key="cat.id" :label="cat.name" :value="cat.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="岗位标签">
          <div style="width: 100%;">
            <div style="margin-bottom: 8px; color: #666; font-size: 13px;">
              可以选择多个父岗位，每个父岗位下可以选择多个子岗位
            </div>
            <div v-for="(posGroup, index) in editForm.positionGroups" :key="index" style="display: flex; gap: 8px; margin-bottom: 8px; align-items: center;">
              <el-select v-model="posGroup.parentId" placeholder="选择父级岗位" clearable style="flex: 1;" @change="() => handlePositionParentChange(index)">
                <el-option v-for="cat in parentPositions" :key="cat.id" :label="cat.name" :value="cat.id" />
              </el-select>
              <el-select v-model="posGroup.childIds" placeholder="选择子级岗位（可多选）" multiple clearable style="flex: 2;">
                <el-option v-for="cat in getChildPositionsForGroup(posGroup.parentId)" :key="cat.id" :label="cat.name" :value="cat.id" />
              </el-select>
              <el-button type="danger" size="small" @click="removePositionGroup(index)" :disabled="editForm.positionGroups.length === 1">
                <el-icon><Delete /></el-icon>
              </el-button>
            </div>
            <el-button type="primary" size="small" @click="addPositionGroup">
              <el-icon><Plus /></el-icon>
              添加岗位组
            </el-button>
            <div v-if="computedTags" style="margin-top: 8px; padding: 8px; background: #f5f7fa; border-radius: 4px; font-size: 13px;">
              <span style="color: #666;">预览标签：</span>
              <el-tag v-for="(tag, idx) in computedTags.split('+')" :key="idx" size="small" style="margin-left: 4px;">{{ tag }}</el-tag>
            </div>
          </div>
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
import { ref, reactive, onMounted, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Delete, Plus } from '@element-plus/icons-vue'
import { getVideoList, updateVideoStatus, updateVideo, deleteVideo, batchDeleteVideo, getCategoryList } from '@/api'

const loading = ref(false)
const list = ref([])
const categories = ref([])
const courseCategories = ref([])
const parentPositions = ref([])
const childPositions = ref([])
const total = ref(0)
const pageNum = ref(1)
const pageSize = ref(10)
const keyword = ref('')
const status = ref(null)
const editDialogVisible = ref(false)
const videoTable = ref(null)
const selectedVideoIds = ref([])
const editForm = reactive({
  id: null,
  title: '',
  description: '',
  categoryId: null,
  coverUrl: '',
  status: 1,
  positionGroups: [{ parentId: null, childIds: [] }], // 改成数组，支持多个岗位组
  tags: ''
})

// 计算最终的 tags 字符串
const computedTags = computed(() => {
  const allTags = []
  editForm.positionGroups.forEach(group => {
    if (group.parentId) {
      const parent = parentPositions.value.find(c => c.id === group.parentId)
      if (parent) {
        // 如果有子岗位，添加每个子岗位
        if (group.childIds && group.childIds.length > 0) {
          group.childIds.forEach(childId => {
            const child = categories.value.find(c => c.id === childId)
            if (child) {
              allTags.push(child.name)
            }
          })
        } else {
          // 如果没有子岗位，只添加父岗位
          allTags.push(parent.name)
        }
      }
    }
  })
  return allTags.join('+')
})

onMounted(async () => {
  categories.value = await getCategoryList()
  courseCategories.value = categories.value.filter(c => c.id != null && c.id < 100)
  parentPositions.value = categories.value.filter(c => c.id != null && c.id >= 100 && (c.parentId == null || c.parentId === 0))
  loadData()
})

const loadData = async () => {
  loading.value = true
  try {
    const res = await getVideoList({ pageNum: pageNum.value, pageSize: pageSize.value, keyword: keyword.value, status: status.value })
    list.value = res.rows; total.value = res.total
  } finally { loading.value = false }
}

const handlePageSizeChange = async (ps) => {
  pageSize.value = ps
  pageNum.value = 1
  await loadData()
}

// 获取指定父岗位下的子岗位
const getChildPositionsForGroup = (parentId) => {
  if (!parentId) return []
  return categories.value.filter(c => c.parentId === parentId)
}

// 添加岗位组
const addPositionGroup = () => {
  editForm.positionGroups.push({ parentId: null, childIds: [] })
}

// 删除岗位组
const removePositionGroup = (index) => {
  if (editForm.positionGroups.length > 1) {
    editForm.positionGroups.splice(index, 1)
  }
}

// 父岗位变化时清空子岗位
const handlePositionParentChange = (index) => {
  editForm.positionGroups[index].childIds = []
}

const openEditDialog = (row) => {
  const tags = row.tags || ''
  
  // 解析 tags 字符串，重建 positionGroups
  const positionGroups = []
  if (tags) {
    const tagParts = tags.split('+')
    const groupedByParent = new Map()
    
    // 将标签按父岗位分组
    tagParts.forEach(tagName => {
      // 先尝试作为子岗位查找
      const asChild = categories.value.find(c => c.id >= 100 && c.name === tagName && c.parentId)
      if (asChild && asChild.parentId) {
        if (!groupedByParent.has(asChild.parentId)) {
          groupedByParent.set(asChild.parentId, [])
        }
        groupedByParent.get(asChild.parentId).push(asChild.id)
      } else {
        // 作为父岗位查找
        const asParent = parentPositions.value.find(c => c.name === tagName)
        if (asParent) {
          if (!groupedByParent.has(asParent.id)) {
            groupedByParent.set(asParent.id, [])
          }
        }
      }
    })
    
    // 转换为 positionGroups 格式
    groupedByParent.forEach((childIds, parentId) => {
      positionGroups.push({ parentId, childIds })
    })
  }
  
  // 如果没有解析出任何岗位组，至少保留一个空组
  if (positionGroups.length === 0) {
    positionGroups.push({ parentId: null, childIds: [] })
  }
  
  Object.assign(editForm, {
    id: row.id,
    title: row.title || '',
    description: row.description || '',
    categoryId: row.categoryId || null,
    coverUrl: row.coverUrl || '',
    status: row.status,
    teacherName: row.teacherName || '',
    teacherAvatar: row.teacherAvatar || '',
    teacherIntro: row.teacherIntro || '',
    positionGroups,
    tags
  })
  editDialogVisible.value = true
}

const saveVideo = async () => {
  try {
    // 使用计算属性生成的 tags
    const tags = computedTags.value || null // 空字符串转为 null
    
    // 只提交后端需要的字段，移除 positionGroups 和 undefined 值
    const submitData = {
      id: editForm.id,
      title: editForm.title,
      description: editForm.description || '',
      categoryId: editForm.categoryId || null,
      coverUrl: editForm.coverUrl || '',
      status: editForm.status,
      tags
    }
    
    // 只有当字段有值时才添加到提交数据中
    if (editForm.teacherName) submitData.teacherName = editForm.teacherName
    if (editForm.teacherAvatar) submitData.teacherAvatar = editForm.teacherAvatar
    if (editForm.teacherIntro) submitData.teacherIntro = editForm.teacherIntro
    
    console.log('提交数据:', submitData)
    
    await updateVideo(submitData)
    ElMessage.success('保存成功')
    editDialogVisible.value = false
    loadData()
  } catch (error) {
    console.error('保存失败:', error)
    ElMessage.error(error.msg || error.message || '保存失败')
  }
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
