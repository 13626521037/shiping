<template>
  <div class="page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>用户管理</span>
          <el-button type="success" @click="openAddUserDialog">添加用户</el-button>
        </div>
      </template>

      <div class="toolbar">
        <div class="search-box">
          <el-input v-model="keyword" placeholder="搜索用户" clearable style="width: 200px" @keyup.enter="loadUsers" />
          <el-select v-model="status" placeholder="状态" clearable style="width: 120px" @change="loadUsers">
            <el-option label="正常" :value="1" /><el-option label="禁用" :value="0" />
          </el-select>
          <el-button type="primary" @click="loadUsers">搜索</el-button>
        </div>
      </div>
        <el-table :data="userList" v-loading="loading">
          <el-table-column type="index" label="序号" width="80" :index="(index) => (pageNum - 1) * pageSize + index + 1" />
          <el-table-column label="头像" width="80">
            <template #default="{ row }">
              <el-avatar :size="40" :src="row.avatar && row.avatar !== '/default-avatar.png' ? row.avatar : undefined">
                {{ row.nickname ? row.nickname.charAt(0) : row.username.charAt(0) }}
              </el-avatar>
            </template>
          </el-table-column>
          <el-table-column prop="username" label="用户名" />
          <el-table-column prop="nickname" label="昵称" />
          <el-table-column prop="email" label="邮箱" />
          <el-table-column label="权限类型" width="120">
            <template #default="{ row }">
              <el-tag :type="row.isRestricted === 1 ? 'warning' : 'success'" size="small">
                {{ row.isRestricted === 1 ? '受限用户' : '普通用户' }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column label="角色" width="200">
            <template #default="{ row }">
              <el-tag v-if="row.roleName" type="primary" size="small">{{ row.roleName }}</el-tag>
              <span v-else style="color: #999;">未分配</span>
            </template>
          </el-table-column>
          <el-table-column label="状态" width="100">
            <template #default="{ row }">
              <el-tag :type="row.status === 1 ? 'success' : 'danger'">{{ row.status === 1 ? '正常' : '禁用' }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="createTime" label="注册时间" width="180" />
          <el-table-column label="操作" width="220">
            <template #default="{ row }">
              <el-button size="small" @click="openEditUserDialog(row)">编辑</el-button>
              <el-button size="small" :type="row.status === 1 ? 'warning' : 'success'" @click="toggleUserStatus(row)">
                {{ row.status === 1 ? '禁用' : '启用' }}
              </el-button>
              <el-button size="small" type="danger" @click="handleDeleteUser(row)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
        <el-pagination v-model:current-page="pageNum" :page-size="pageSize" :total="total" layout="total, prev, pager, next" @current-change="loadUsers" style="margin-top: 20px" />
    </el-card>

    <!-- 添加用户弹窗 -->
    <el-dialog v-model="addUserDialogVisible" title="添加用户" width="500px">
      <el-form :model="addUserForm" :rules="addUserRules" ref="addUserFormRef" label-width="80px">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="addUserForm.username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="addUserForm.password" type="password" placeholder="请输入密码" show-password />
        </el-form-item>
        <el-form-item label="昵称" prop="nickname">
          <el-input v-model="addUserForm.nickname" placeholder="请输入昵称" />
        </el-form-item>
        <el-form-item label="邮箱">
          <el-input v-model="addUserForm.email" placeholder="请输入邮箱" />
        </el-form-item>
        <el-form-item label="手机">
          <el-input v-model="addUserForm.phone" placeholder="请输入手机号" />
        </el-form-item>
        <el-form-item label="性别">
          <el-radio-group v-model="addUserForm.gender">
            <el-radio :value="0">保密</el-radio>
            <el-radio :value="1">男</el-radio>
            <el-radio :value="2">女</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="addUserDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleAddUser">确定</el-button>
      </template>
    </el-dialog>

    <!-- 编辑用户弹窗 -->
    <el-dialog v-model="editUserDialogVisible" title="编辑用户" width="500px">
      <el-form :model="editUserForm" label-width="80px">
        <el-form-item label="头像">
          <div style="display: flex; align-items: center; gap: 12px;">
            <el-avatar :size="60" :src="editUserForm.avatar && editUserForm.avatar !== '/default-avatar.png' ? editUserForm.avatar : undefined">
              {{ editUserForm.nickname ? editUserForm.nickname.charAt(0) : '用' }}
            </el-avatar>
            <el-input v-model="editUserForm.avatar" placeholder="头像URL" />
          </div>
        </el-form-item>
        <el-form-item label="昵称">
          <el-input v-model="editUserForm.nickname" />
        </el-form-item>
        <el-form-item label="邮箱">
          <el-input v-model="editUserForm.email" />
        </el-form-item>
        <el-form-item label="手机">
          <el-input v-model="editUserForm.phone" />
        </el-form-item>
        <el-form-item label="性别">
          <el-radio-group v-model="editUserForm.gender">
            <el-radio :value="0">保密</el-radio>
            <el-radio :value="1">男</el-radio>
            <el-radio :value="2">女</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="状态">
          <el-radio-group v-model="editUserForm.status">
            <el-radio :value="1">正常</el-radio>
            <el-radio :value="0">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="角色">
          <el-checkbox-group v-model="editUserForm.roleIds">
            <el-checkbox v-for="role in roleList" :key="role.id" :value="role.id" :label="role.id">
              {{ role.name }}
              <el-tag v-if="role.isAdmin === 1" type="danger" size="small" style="margin-left: 8px;">管理员</el-tag>
            </el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        <el-form-item label="重置密码">
          <el-input v-model="editUserForm.password" placeholder="留空则不修改密码" show-password />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="editUserDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="saveUser">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getUserList, updateUserStatus, updateUser, deleteUser, addUser, getRoleList, getUserRoles, setUserRoles } from '@/api'

const loading = ref(false)

// 用户相关
const userList = ref([])
const total = ref(0)
const pageNum = ref(1)
const pageSize = ref(10)
const keyword = ref('')
const status = ref(null)
const addUserDialogVisible = ref(false)
const editUserDialogVisible = ref(false)
const addUserFormRef = ref()
const addUserForm = reactive({ username: '', password: '', nickname: '', email: '', phone: '', gender: 0 })
const editUserForm = reactive({ id: null, nickname: '', avatar: '', email: '', phone: '', gender: 0, status: 1, roleIds: [], password: '' })
const addUserRules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
  nickname: [{ required: true, message: '请输入昵称', trigger: 'blur' }]
}

// 角色列表
const roleList = ref([])

onMounted(async () => {
  loadUsers()
  roleList.value = await getRoleList()
})

// 用户管理方法
const loadUsers = async () => {
  loading.value = true
  try {
    const res = await getUserList({ pageNum: pageNum.value, pageSize: pageSize.value, keyword: keyword.value, status: status.value })
    userList.value = res.rows; total.value = res.total
  } finally { loading.value = false }
}

const openAddUserDialog = () => {
  Object.assign(addUserForm, { username: '', password: '', nickname: '', email: '', phone: '', gender: 0 })
  addUserDialogVisible.value = true
}

const handleAddUser = async () => {
  await addUserFormRef.value.validate()
  await addUser(addUserForm)
  ElMessage.success('添加成功')
  addUserDialogVisible.value = false
  loadUsers()
}

const openEditUserDialog = async (row) => {
  Object.assign(editUserForm, {
    id: row.id, nickname: row.nickname || '', avatar: row.avatar || '', email: row.email || '',
    phone: row.phone || '', gender: row.gender || 0, status: row.status, roleIds: [], password: ''
  })
  // 加载用户的角色列表
  try {
    const roleIds = await getUserRoles(row.id)
    editUserForm.roleIds = roleIds || []
  } catch (e) {
    editUserForm.roleIds = []
  }
  editUserDialogVisible.value = true
}

const saveUser = async () => {
  await updateUser(editUserForm)
  // 保存用户角色
  await setUserRoles(editUserForm.id, editUserForm.roleIds)
  ElMessage.success('保存成功')
  editUserDialogVisible.value = false
  loadUsers()
}

const toggleUserStatus = async (row) => {
  await updateUserStatus(row.id, row.status === 1 ? 0 : 1)
  ElMessage.success('操作成功'); loadUsers()
}

const handleDeleteUser = async (row) => {
  await ElMessageBox.confirm('确定删除该用户?', '提示', { type: 'warning' })
  await deleteUser(row.id)
  ElMessage.success('删除成功'); loadUsers()
}
</script>

<style lang="scss" scoped>
.card-header { display: flex; justify-content: space-between; align-items: center; }
.toolbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
.search-box { display: flex; gap: 10px; }
</style>
