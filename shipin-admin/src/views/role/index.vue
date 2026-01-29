<template>
  <div class="page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>角色管理</span>
          <el-button type="primary" @click="openCreateDialog">
            <el-icon><Plus /></el-icon>
            创建角色
          </el-button>
        </div>
      </template>

      <el-table :data="roleList" v-loading="loading">
        <el-table-column type="index" label="序号" width="80" :index="(index) => index + 1" />
        <el-table-column prop="name" label="角色名称" width="150" />
        <el-table-column prop="description" label="角色描述" show-overflow-tooltip />
        <el-table-column label="管理员角色" width="120">
          <template #default="{ row }">
            <el-tag v-if="row.isAdmin === 1" type="danger" size="small">管理员</el-tag>
            <span v-else style="color: #999;">-</span>
          </template>
        </el-table-column>
        <el-table-column label="视频数量" width="120">
          <template #default="{ row }">
            <el-tag>{{ row.videoCount || 0 }} 个视频</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="180" />
        <el-table-column label="操作" width="360">
          <template #default="{ row }">
            <el-button size="small" @click="openEditDialog(row)">编辑</el-button>
            <el-button size="small" type="primary" @click="openVideoDialog(row)">管理视频</el-button>
            <el-button size="small" type="warning" @click="openCloneDialog(row)">复制</el-button>
            <el-button size="small" type="danger" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 创建/编辑角色弹窗 -->
    <el-dialog v-model="roleDialogVisible" :title="editingRole.id ? '编辑角色' : '创建角色'" width="500px">
      <el-form :model="editingRole" label-width="100px">
        <el-form-item label="角色名称">
          <el-input v-model="editingRole.name" placeholder="请输入角色名称" />
        </el-form-item>
        <el-form-item label="角色描述">
          <el-input v-model="editingRole.description" type="textarea" :rows="3" placeholder="请输入角色描述" />
        </el-form-item>
        <el-form-item label="管理员角色">
          <el-radio-group v-model="editingRole.isAdmin">
            <el-radio :value="0">否</el-radio>
            <el-radio :value="1">是（可登录后台）</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="roleDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="saveRole">保存</el-button>
      </template>
    </el-dialog>

    <!-- 复制角色弹窗 -->
    <el-dialog v-model="cloneDialogVisible" title="复制角色" width="500px">
      <el-form :model="cloneRoleForm" label-width="100px">
        <el-form-item label="源角色">
          <el-input v-model="cloneRoleForm.sourceRoleName" disabled />
        </el-form-item>
        <el-form-item label="新角色名称">
          <el-input v-model="cloneRoleForm.name" placeholder="请输入新角色名称" />
        </el-form-item>
        <el-form-item label="角色描述">
          <el-input v-model="cloneRoleForm.description" type="textarea" :rows="3" placeholder="请输入角色描述" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="cloneDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmCloneRole">确定复制</el-button>
      </template>
    </el-dialog>

    <!-- 管理角色视频弹窗 -->
    <el-dialog v-model="videoDialogVisible" title="管理角色视频" width="900px">
      <div class="video-management">
        <div class="current-videos">
          <div class="section-header">
            <h3>当前可观看视频 ({{ roleVideos.length }})</h3>
            <el-button 
              type="danger" 
              size="small" 
              @click="batchRemoveVideos" 
              :disabled="selectedVideoIds.length === 0"
            >
              <el-icon><Delete /></el-icon>
              批量删除 ({{ selectedVideoIds.length }})
            </el-button>
          </div>
          <el-table 
            :data="roleVideos" 
            v-loading="videoLoading" 
            max-height="300"
            @selection-change="handleVideoSelectionChange"
          >
            <el-table-column type="selection" width="55" />
            <el-table-column label="封面" width="120">
              <template #default="{ row }">
                <el-image :src="row.coverUrl" style="width: 80px; height: 45px;" fit="cover" />
              </template>
            </el-table-column>
            <el-table-column prop="title" label="标题" show-overflow-tooltip />
            <el-table-column prop="categoryName" label="分类" width="100" />
            <el-table-column label="操作" width="100">
              <template #default="{ row }">
                <el-button size="small" type="danger" @click="removeVideo(row.id)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>

        <el-divider />

        <div class="add-videos">
          <h3>添加视频</h3>
          <div style="margin-bottom: 16px; display: flex; gap: 12px; flex-wrap: wrap; align-items: center;">
            <el-input v-model="videoSearchKeyword" placeholder="搜索视频" clearable style="width: 200px;" @keyup.enter="loadAvailableVideos" />
            
            <el-radio-group v-model="searchType" @change="handleSearchTypeChange" size="default">
              <el-radio-button value="position">按岗位</el-radio-button>
              <el-radio-button value="category">按分类</el-radio-button>
            </el-radio-group>

            <!-- 按岗位（两个下拉框：父级岗位 + 子级岗位） -->
            <template v-if="searchType === 'position'">
              <el-select v-model="videoSearchParentCategory" placeholder="父级岗位" clearable style="width: 150px;" @change="handleParentCategoryChange">
                <el-option v-for="cat in parentCategories" :key="cat.id" :label="cat.name" :value="cat.id" />
              </el-select>
              <el-select v-model="videoSearchCategory" placeholder="子级岗位" clearable style="width: 150px;" @change="loadAvailableVideos" :disabled="!videoSearchParentCategory">
                <el-option v-for="cat in childCategories" :key="cat.id" :label="cat.name" :value="cat.id" />
              </el-select>
            </template>

            <!-- 按分类（单个下拉框，显示 ID < 100 的分类） -->
            <template v-if="searchType === 'category'">
              <el-select v-model="videoSearchCategory" placeholder="选择分类" clearable style="width: 200px;" @change="loadAvailableVideos">
                <el-option v-for="cat in categoryList.filter(c => c.id < 100)" :key="cat.id" :label="cat.name" :value="cat.id" />
              </el-select>
            </template>

            <el-button type="primary" @click="loadAvailableVideos">搜索</el-button>
          </div>

          <el-table :data="availableVideos" v-loading="availableLoading" @selection-change="handleAvailableSelectionChange" max-height="300">
            <el-table-column type="selection" width="55" />
            <el-table-column label="封面" width="120">
              <template #default="{ row }">
                <el-image :src="row.coverUrl" style="width: 80px; height: 45px;" fit="cover" />
              </template>
            </el-table-column>
            <el-table-column prop="title" label="标题" show-overflow-tooltip />
            <el-table-column prop="categoryName" label="分类" width="100" />
          </el-table>

          <div style="margin-top: 16px; text-align: right;">
            <el-button type="primary" @click="addSelectedVideos" :disabled="selectedAvailableVideos.length === 0">
              添加选中的视频 ({{ selectedAvailableVideos.length }})
            </el-button>
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, Delete } from '@element-plus/icons-vue'
import { 
  getRoleList, createRole, updateRole, deleteRole, 
  getRoleVideos, addRoleVideos, removeRoleVideo, batchRemoveRoleVideos,
  cloneRole,
  getVideoList, getCategoryList
} from '@/api'

const loading = ref(false)
const roleList = ref([])
const roleDialogVisible = ref(false)
const cloneDialogVisible = ref(false)
const videoDialogVisible = ref(false)
const editingRole = reactive({ id: null, name: '', description: '', isAdmin: 0 })
const cloneRoleForm = reactive({ sourceRoleId: null, sourceRoleName: '', name: '', description: '' })
const currentRole = ref(null)

// 视频管理相关
const videoLoading = ref(false)
const availableLoading = ref(false)
const roleVideos = ref([])
const availableVideos = ref([])
const categoryList = ref([])
const parentCategories = ref([])
const childCategories = ref([])
const searchType = ref('position') // position, category, tag
const videoSearchKeyword = ref('')
const videoSearchParentCategory = ref(null)
const videoSearchCategory = ref(null)
const selectedVideoIds = ref([])
const selectedAvailableVideos = ref([])

onMounted(async () => {
  await loadRoles()
  const allCategories = await getCategoryList()
  categoryList.value = allCategories
  
  // 按岗位-父级：ID >= 100 且 parent_id = 0 或 null
  parentCategories.value = allCategories.filter(cat => 
    cat.id >= 100 && (!cat.parentId || cat.parentId === 0 || cat.parentId === null)
  )
  
  childCategories.value = []
})

const loadRoles = async () => {
  loading.value = true
  try {
    roleList.value = await getRoleList()
    // 为每个角色加载视频数量
    for (const role of roleList.value) {
      const videoIds = await getRoleVideos(role.id)
      role.videoCount = videoIds.length
    }
  } finally {
    loading.value = false
  }
}

const confirmCloneRole = async () => {
  if (!cloneRoleForm.name) {
    ElMessage.warning('请输入新角色名称')
    return
  }
  await cloneRole({
    sourceRoleId: cloneRoleForm.sourceRoleId,
    name: cloneRoleForm.name,
    description: cloneRoleForm.description
  })
  ElMessage.success('复制成功')
  cloneDialogVisible.value = false
  loadRoles()
}

const openCreateDialog = () => {
  Object.assign(editingRole, { id: null, name: '', description: '', isAdmin: 0 })
  roleDialogVisible.value = true
}

const openEditDialog = (role) => {
  Object.assign(editingRole, { id: role.id, name: role.name, description: role.description, isAdmin: role.isAdmin || 0 })
  roleDialogVisible.value = true
}

const openCloneDialog = (role) => {
  Object.assign(cloneRoleForm, {
    sourceRoleId: role.id,
    sourceRoleName: role.name,
    name: `${role.name}-复制`,
    description: role.description || ''
  })
  cloneDialogVisible.value = true
}

const saveRole = async () => {
  if (!editingRole.name) {
    ElMessage.warning('请输入角色名称')
    return
  }
  if (editingRole.id) {
    await updateRole(editingRole)
    ElMessage.success('更新成功')
  } else {
    await createRole(editingRole)
    ElMessage.success('创建成功')
  }
  roleDialogVisible.value = false
  loadRoles()
}

const handleDelete = async (role) => {
  await ElMessageBox.confirm(`确定删除角色"${role.name}"？删除后该角色的所有视频权限也会被删除。`, '提示', { type: 'warning' })
  await deleteRole(role.id)
  ElMessage.success('删除成功')
  loadRoles()
}

const openVideoDialog = async (role) => {
  currentRole.value = role
  videoDialogVisible.value = true
  selectedVideoIds.value = []
  selectedAvailableVideos.value = []
  searchType.value = 'position'
  videoSearchKeyword.value = ''
  videoSearchParentCategory.value = null
  videoSearchCategory.value = null
  childCategories.value = []
  
  await loadRoleVideos()
  await loadAvailableVideos()
}

const handleSearchTypeChange = () => {
  videoSearchParentCategory.value = null
  videoSearchCategory.value = null
  childCategories.value = []
  loadAvailableVideos()
}

const handleParentCategoryChange = () => {
  videoSearchCategory.value = null
  if (videoSearchParentCategory.value) {
    childCategories.value = categoryList.value.filter(cat => cat.parentId === videoSearchParentCategory.value)
  } else {
    childCategories.value = []
  }
  loadAvailableVideos()
}

const loadRoleVideos = async () => {
  videoLoading.value = true
  try {
    const videoIds = await getRoleVideos(currentRole.value.id)
    if (videoIds.length > 0) {
      const res = await getVideoList({ pageNum: 1, pageSize: 1000 })
      roleVideos.value = res.rows.filter(v => videoIds.includes(v.id))
    } else {
      roleVideos.value = []
    }
  } finally {
    videoLoading.value = false
  }
}

const loadAvailableVideos = async () => {
  availableLoading.value = true
  try {
    const params = {
      pageNum: 1,
      pageSize: 1000,
      status: 1
    }
    
    // 添加关键词搜索
    if (videoSearchKeyword.value) {
      params.keyword = videoSearchKeyword.value
    }
    
    // 根据搜索类型添加不同的参数
    if (searchType.value === 'position') {
      // 按岗位：使用 tag 参数（岗位标签）
      if (videoSearchCategory.value) {
        // 选择了子级岗位，使用子级岗位名称作为标签
        const childCategory = categoryList.value.find(c => c.id === videoSearchCategory.value)
        if (childCategory) {
          params.tag = childCategory.name
        }
      } else if (videoSearchParentCategory.value) {
        // 只选择了父级岗位，获取所有子级岗位名称，用'|'连接表示OR查询
        const childNames = categoryList.value
          .filter(c => c.parentId === videoSearchParentCategory.value)
          .map(c => c.name)
        if (childNames.length > 0) {
          params.tag = childNames.join('|')
        }
      }
    } else if (searchType.value === 'category') {
      // 按分类：使用 categoryId 参数
      if (videoSearchCategory.value) {
        params.categoryId = videoSearchCategory.value
      }
    }
    
    const res = await getVideoList(params)
    let videos = res.rows
    
    // 过滤掉已经添加的视频
    const roleVideoIds = roleVideos.value.map(v => v.id)
    availableVideos.value = videos.filter(v => !roleVideoIds.includes(v.id))
  } finally {
    availableLoading.value = false
  }
}

const handleVideoSelectionChange = (selection) => {
  selectedVideoIds.value = selection.map(v => v.id)
}

const handleAvailableSelectionChange = (selection) => {
  selectedAvailableVideos.value = selection
}

const removeVideo = async (videoId) => {
  await ElMessageBox.confirm('确定删除该视频权限？', '提示', { type: 'warning' })
  await removeRoleVideo(currentRole.value.id, videoId)
  ElMessage.success('删除成功')
  await loadRoleVideos()
  await loadAvailableVideos()
  loadRoles() // 更新视频数量
}

const batchRemoveVideos = async () => {
  if (selectedVideoIds.value.length === 0) {
    ElMessage.warning('请选择要删除的视频')
    return
  }
  await ElMessageBox.confirm(`确定删除选中的 ${selectedVideoIds.value.length} 个视频权限？`, '提示', { type: 'warning' })
  await batchRemoveRoleVideos(currentRole.value.id, selectedVideoIds.value)
  ElMessage.success('删除成功')
  selectedVideoIds.value = []
  await loadRoleVideos()
  await loadAvailableVideos()
  loadRoles() // 更新视频数量
}

const addSelectedVideos = async () => {
  if (selectedAvailableVideos.value.length === 0) {
    ElMessage.warning('请选择要添加的视频')
    return
  }
  const videoIds = selectedAvailableVideos.value.map(v => v.id)
  await addRoleVideos(currentRole.value.id, videoIds)
  ElMessage.success(`已添加 ${videoIds.length} 个视频`)
  selectedAvailableVideos.value = []
  await loadRoleVideos()
  await loadAvailableVideos()
  loadRoles() // 更新视频数量
}
</script>

<style lang="scss" scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.video-management {
  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;

    h3 {
      margin: 0;
      font-size: 16px;
    }
  }

  .current-videos, .add-videos {
    h3 {
      margin-bottom: 16px;
      font-size: 16px;
    }
  }
}
</style>
