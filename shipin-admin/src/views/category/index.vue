<template>
  <div class="page">
    <el-card>
      <template #header>
        <div class="card-header">
          <div class="header-left">
            <el-radio-group v-model="categoryType" @change="handleTypeChange">
              <el-radio-button value="category">按分类</el-radio-button>
              <el-radio-button value="position">按岗位</el-radio-button>
            </el-radio-group>
          </div>
          <div>
            <el-button type="primary" @click="openDialog(null, 0)">
              {{ categoryType === 'category' ? '添加分类' : '添加一级岗位' }}
            </el-button>
          </div>
        </div>
      </template>
      
      <!-- 按分类模式：简单列表 -->
      <template v-if="categoryType === 'category'">
        <el-table :data="categoryList" v-loading="loading">
          <el-table-column label="序号" width="80" type="index" :index="(index) => index + 1" />
          <el-table-column prop="name" label="分类名称" />
          <el-table-column prop="sort" label="排序" width="100" />
          <el-table-column label="状态" width="100">
            <template #default="{ row }">
              <el-tag :type="row.status === 1 ? 'success' : 'danger'">{{ row.status === 1 ? '正常' : '禁用' }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="150">
            <template #default="{ row }">
              <el-button size="small" @click="openDialog(row, 0)">编辑</el-button>
              <el-button size="small" type="danger" @click="handleDelete(row)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </template>

      <!-- 按岗位模式：两级结构 -->
      <template v-else>
        <!-- 一级岗位 Tab -->
        <div class="parent-tabs">
          <div 
            v-for="item in positionParentList" 
            :key="item.id"
            class="parent-tab"
            :class="{ active: selectedParentId === item.id }"
            @click="selectParent(item.id)"
          >
            {{ item.name }}
            <el-icon class="edit-icon" @click.stop="openDialog(item, 0)"><Edit /></el-icon>
            <el-icon class="delete-icon" @click.stop="handleDelete(item)"><Delete /></el-icon>
          </div>
        </div>

        <!-- 二级岗位列表 -->
        <div class="children-section" v-if="selectedParentId">
          <div class="section-header">
            <span>{{ selectedParentName }} - 子岗位</span>
            <el-button type="primary" size="small" @click="openDialog(null, selectedParentId)">添加子岗位</el-button>
          </div>
          <el-table :data="childrenList" v-loading="loading">
            <el-table-column label="序号" width="80" type="index" :index="(index) => index + 1" />
            <el-table-column prop="name" label="岗位名称" />
            <el-table-column prop="sort" label="排序" width="100" />
            <el-table-column label="状态" width="100">
              <template #default="{ row }">
                <el-tag :type="row.status === 1 ? 'success' : 'danger'">{{ row.status === 1 ? '正常' : '禁用' }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="150">
              <template #default="{ row }">
                <el-button size="small" @click="openDialog(row, selectedParentId)">编辑</el-button>
                <el-button size="small" type="danger" @click="handleDelete(row)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
          <el-empty v-if="childrenList.length === 0" description="暂无子岗位" />
        </div>
        
        <el-empty v-if="positionParentList.length === 0" description="暂无岗位数据" />
      </template>
    </el-card>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="400px">
      <el-form :model="form" label-width="80px">
        <el-form-item label="名称"><el-input v-model="form.name" /></el-form-item>
        <el-form-item label="排序"><el-input-number v-model="form.sort" :min="1" /></el-form-item>
        <el-form-item label="状态">
          <el-radio-group v-model="form.status">
            <el-radio :value="1">正常</el-radio><el-radio :value="0">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Edit, Delete } from '@element-plus/icons-vue'
import { getCategoryList, addCategory, updateCategory, deleteCategory } from '@/api'

const loading = ref(false)
const list = ref([])
const dialogVisible = ref(false)
const form = reactive({ id: null, parentId: 0, name: '', sort: 0, status: 1 })
const categoryType = ref('category')
const selectedParentId = ref(null)

// 按分类列表（id < 100，无父子关系）
const categoryList = computed(() => 
  list.value.filter(item => item.id < 100).sort((a, b) => a.sort - b.sort)
)

// 按岗位的一级列表（id >= 100 且 parent_id = 0）
const positionParentList = computed(() => 
  list.value.filter(item => item.id >= 100 && (item.parentId === 0 || item.parentId === null))
    .sort((a, b) => a.sort - b.sort)
)

// 选中的一级岗位名称
const selectedParentName = computed(() => {
  const parent = list.value.find(item => item.id === selectedParentId.value)
  return parent ? parent.name : ''
})

// 二级岗位列表
const childrenList = computed(() => {
  if (!selectedParentId.value) return []
  return list.value.filter(item => item.parentId === selectedParentId.value).sort((a, b) => a.sort - b.sort)
})

// 弹窗标题
const dialogTitle = computed(() => {
  if (categoryType.value === 'category') {
    return form.id ? '编辑分类' : '添加分类'
  } else {
    if (form.id) {
      return form.parentId === 0 ? '编辑一级岗位' : '编辑子岗位'
    } else {
      return form.parentId === 0 ? '添加一级岗位' : '添加子岗位'
    }
  }
})

onMounted(() => loadData())

const loadData = async () => {
  loading.value = true
  try { 
    list.value = await getCategoryList() 
    // 按岗位模式下，默认选中第一个一级岗位
    if (categoryType.value === 'position' && positionParentList.value.length > 0 && !selectedParentId.value) {
      selectedParentId.value = positionParentList.value[0].id
    }
  }
  finally { loading.value = false }
}

const handleTypeChange = () => {
  selectedParentId.value = null
  if (categoryType.value === 'position') {
    setTimeout(() => {
      if (positionParentList.value.length > 0) {
        selectedParentId.value = positionParentList.value[0].id
      }
    }, 0)
  }
}

const selectParent = (id) => {
  selectedParentId.value = id
}

const openDialog = (row = null, parentId = 0) => {
  if (row) { 
    Object.assign(form, { ...row, parentId: row.parentId || 0 })
  } else { 
    form.id = null
    form.name = ''
    form.parentId = parentId
    form.status = 1
    // 计算排序值
    if (categoryType.value === 'category') {
      const maxSort = Math.max(...categoryList.value.map(i => i.sort || 0), 0)
      form.sort = maxSort + 1
    } else if (parentId === 0) {
      const maxSort = Math.max(...positionParentList.value.map(i => i.sort || 0), 0)
      form.sort = maxSort + 1
    } else {
      const maxSort = Math.max(...childrenList.value.map(i => i.sort || 0), 0)
      form.sort = maxSort + 1
    }
  }
  dialogVisible.value = true
}

const handleSubmit = async () => {
  if (form.id) {
    await updateCategory(form)
  } else {
    await addCategory(form)
  }
  ElMessage.success('操作成功')
  dialogVisible.value = false
  loadData()
}

const handleDelete = async (row) => {
  // 检查是否有子分类（仅岗位模式）
  if (categoryType.value === 'position') {
    const hasChildren = list.value.some(item => item.parentId === row.id)
    if (hasChildren) {
      ElMessage.warning('该岗位下有子岗位，请先删除子岗位')
      return
    }
  }
  
  const typeText = categoryType.value === 'category' ? '分类' : '岗位'
  await ElMessageBox.confirm(`确定删除"${row.name}"?`, '提示', { type: 'warning' })
  await deleteCategory(row.id)
  ElMessage.success('删除成功')
  
  if (row.id === selectedParentId.value) {
    selectedParentId.value = null
  }
  loadData()
}
</script>

<style lang="scss" scoped>
.card-header { 
  display: flex; 
  justify-content: space-between; 
  align-items: center; 
}

.parent-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 16px 0;
  border-bottom: 1px solid #eee;
  margin-bottom: 16px;
}

.parent-tab {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 16px;
  background: #f5f5f5;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s;

  &:hover { background: #e8f4f8; }

  &.active {
    background: #409eff;
    color: #fff;
    .edit-icon, .delete-icon { color: #fff; }
  }

  .edit-icon, .delete-icon {
    font-size: 14px;
    color: #999;
    margin-left: 4px;
    &:hover { color: #409eff; }
  }
  .delete-icon:hover { color: #f56c6c; }
  &.active .delete-icon:hover { color: #ffcccc; }
}

.children-section {
  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
    font-size: 16px;
    font-weight: 500;
  }
}
</style>
