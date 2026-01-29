<template>
  <div class="settings-page">
    <el-card>
      <template #header><span>个人设置</span></template>
      
      <el-tabs v-model="activeTab">
        <el-tab-pane label="基本信息" name="info">
          <el-form :model="userForm" label-width="80px" style="max-width: 500px">
            <el-form-item label="头像">
              <div class="avatar-upload">
                <el-avatar :size="80" :src="userForm.avatar" />
                <el-upload
                  :show-file-list="false"
                  :before-upload="beforeAvatarUpload"
                  :http-request="uploadAvatar"
                  accept=".jpg,.jpeg,.png,.gif"
                >
                  <el-button size="small" style="margin-left: 16px">更换头像</el-button>
                </el-upload>
              </div>
            </el-form-item>
            <el-form-item label="昵称">
              <el-input v-model="userForm.nickname" />
            </el-form-item>
            <el-form-item label="性别">
              <el-radio-group v-model="userForm.gender">
                <el-radio :value="0">保密</el-radio>
                <el-radio :value="1">男</el-radio>
                <el-radio :value="2">女</el-radio>
              </el-radio-group>
            </el-form-item>
            <el-form-item label="邮箱">
              <el-input v-model="userForm.email" />
            </el-form-item>
            <el-form-item label="手机">
              <el-input v-model="userForm.phone" />
            </el-form-item>
            <el-form-item label="个性签名">
              <el-input v-model="userForm.signature" type="textarea" :rows="3" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="saveUserInfo" :loading="saving">保存修改</el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>

        <el-tab-pane label="修改密码" name="password">
          <el-form :model="pwdForm" :rules="pwdRules" ref="pwdFormRef" label-width="100px" style="max-width: 400px">
            <el-form-item label="原密码" prop="oldPassword">
              <el-input v-model="pwdForm.oldPassword" type="password" show-password />
            </el-form-item>
            <el-form-item label="新密码" prop="newPassword">
              <el-input v-model="pwdForm.newPassword" type="password" show-password />
            </el-form-item>
            <el-form-item label="确认新密码" prop="confirmPassword">
              <el-input v-model="pwdForm.confirmPassword" type="password" show-password />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="changePassword" :loading="changingPwd">修改密码</el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'
import { getMe, updateUserInfo, updatePassword, uploadFile } from '@/api'

const userStore = useUserStore()
const activeTab = ref('info')
const saving = ref(false)
const changingPwd = ref(false)
const pwdFormRef = ref()

const userForm = reactive({
  nickname: '',
  avatar: '',
  email: '',
  phone: '',
  gender: 0,
  signature: ''
})

const pwdForm = reactive({
  oldPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const validateConfirm = (rule, value, callback) => {
  if (value !== pwdForm.newPassword) callback(new Error('两次密码不一致'))
  else callback()
}

const pwdRules = {
  oldPassword: [{ required: true, message: '请输入原密码', trigger: 'blur' }],
  newPassword: [
    { required: true, message: '请输入新密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度6-20位', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请确认新密码', trigger: 'blur' },
    { validator: validateConfirm, trigger: 'blur' }
  ]
}

onMounted(async () => {
  const user = await getMe()
  Object.assign(userForm, {
    nickname: user.nickname || '',
    avatar: user.avatar || '',
    email: user.email || '',
    phone: user.phone || '',
    gender: user.gender || 0,
    signature: user.signature || ''
  })
})

const beforeAvatarUpload = (file) => {
  const isImage = file.type.startsWith('image/')
  if (!isImage) { ElMessage.error('请上传图片文件'); return false }
  if (file.size > 2 * 1024 * 1024) { ElMessage.error('图片大小不能超过2MB'); return false }
  return true
}

const uploadAvatar = async ({ file }) => {
  try {
    userForm.avatar = await uploadFile(file, 'image')
    // 上传后自动保存到数据库
    await updateUserInfo({ avatar: userForm.avatar })
    userStore.setUser({ ...userStore.user, avatar: userForm.avatar })
    ElMessage.success('头像更新成功')
  } catch (e) {
    ElMessage.error('头像上传失败')
  }
}

const saveUserInfo = async () => {
  saving.value = true
  try {
    await updateUserInfo(userForm)
    userStore.setUser({ ...userStore.user, ...userForm })
    ElMessage.success('保存成功')
  } finally {
    saving.value = false
  }
}

const changePassword = async () => {
  await pwdFormRef.value.validate()
  changingPwd.value = true
  try {
    await updatePassword(pwdForm.oldPassword, pwdForm.newPassword)
    ElMessage.success('密码修改成功')
    pwdForm.oldPassword = ''
    pwdForm.newPassword = ''
    pwdForm.confirmPassword = ''
  } finally {
    changingPwd.value = false
  }
}
</script>

<style lang="scss" scoped>
.settings-page {
  max-width: 800px;
  margin: 0 auto;
}

.avatar-upload {
  display: flex;
  align-items: center;
}
</style>
