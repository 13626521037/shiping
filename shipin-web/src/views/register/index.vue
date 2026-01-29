<template>
  <div class="register-page">
    <div class="register-card">
      <h2>注册</h2>
      <p class="register-tip">创建账号，开始你的视频之旅</p>
      <el-form :model="form" :rules="rules" ref="formRef" @submit.prevent="handleSubmit">
        <!-- 头像上传 -->
        <el-form-item>
          <div class="avatar-upload-wrapper">
            <el-upload
              class="avatar-uploader"
              :show-file-list="false"
              :before-upload="beforeAvatarUpload"
              :http-request="uploadAvatar"
              accept=".jpg,.jpeg,.png,.gif"
            >
              <el-avatar :size="80" :src="form.avatar || defaultAvatar">
                <template #default>
                  <el-icon size="30"><Plus /></el-icon>
                </template>
              </el-avatar>
              <div class="upload-tip">点击上传头像</div>
            </el-upload>
          </div>
        </el-form-item>

        <el-form-item prop="username">
          <el-input v-model="form.username" placeholder="用户名 (4-20位)" prefix-icon="User" size="large" />
        </el-form-item>
        <el-form-item prop="nickname">
          <el-input v-model="form.nickname" placeholder="昵称" prefix-icon="UserFilled" size="large" />
        </el-form-item>
        <el-form-item prop="password">
          <el-input v-model="form.password" type="password" placeholder="密码 (6-20位)" prefix-icon="Lock" show-password size="large" />
        </el-form-item>
        <el-form-item prop="confirmPassword">
          <el-input v-model="form.confirmPassword" type="password" placeholder="确认密码" prefix-icon="Lock" show-password size="large" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" native-type="submit" :loading="loading" size="large" style="width: 100%">
            注册
          </el-button>
        </el-form-item>
      </el-form>
      <div class="footer">
        已有账号？<router-link to="/login">立即登录</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { register, uploadFile } from '@/api'

const router = useRouter()
const formRef = ref()
const loading = ref(false)
const defaultAvatar = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MCIgaGVpZ2h0PSI4MCIgdmlld0JveD0iMCAwIDgwIDgwIj48cmVjdCB3aWR0aD0iODAiIGhlaWdodD0iODAiIGZpbGw9IiNlMGUwZTAiLz48dGV4dCB4PSI1MCUiIHk9IjUwJSIgZG9taW5hbnQtYmFzZWxpbmU9Im1pZGRsZSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzk5OSIgZm9udC1zaXplPSIxNCI+5aS05YOPPC90ZXh0Pjwvc3ZnPg=='

const form = reactive({
  username: '',
  nickname: '',
  password: '',
  confirmPassword: '',
  avatar: ''
})

const validateConfirm = (rule, value, callback) => {
  if (value !== form.password) {
    callback(new Error('两次密码不一致'))
  } else {
    callback()
  }
}

const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 4, max: 20, message: '长度4-20位', trigger: 'blur' }
  ],
  nickname: [{ required: true, message: '请输入昵称', trigger: 'blur' }],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '长度6-20位', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请确认密码', trigger: 'blur' },
    { validator: validateConfirm, trigger: 'blur' }
  ]
}

const beforeAvatarUpload = (file) => {
  const isImage = file.type.startsWith('image/')
  if (!isImage) {
    ElMessage.error('请上传图片文件')
    return false
  }
  if (file.size > 2 * 1024 * 1024) {
    ElMessage.error('图片大小不能超过2MB')
    return false
  }
  return true
}

const uploadAvatar = async ({ file }) => {
  try {
    form.avatar = await uploadFile(file, 'image')
    ElMessage.success('头像上传成功')
  } catch (e) {
    ElMessage.error('头像上传失败')
  }
}

const handleSubmit = async () => {
  await formRef.value.validate()
  loading.value = true
  try {
    await register({
      username: form.username,
      nickname: form.nickname,
      password: form.password,
      avatar: form.avatar
    })
    ElMessage.success('注册成功，请登录')
    router.push('/login')
  } finally {
    loading.value = false
  }
}
</script>

<style lang="scss" scoped>
.register-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f5f5f5;
}

.register-card {
  width: 380px;
  padding: 40px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);

  h2 {
    text-align: center;
    margin-bottom: 8px;
    color: #333;
    font-size: 24px;
  }

  .register-tip {
    text-align: center;
    color: #999;
    font-size: 14px;
    margin-bottom: 24px;
  }

  .avatar-upload-wrapper {
    width: 100%;
    display: flex;
    justify-content: center;

    .avatar-uploader {
      text-align: center;
      cursor: pointer;

      .el-avatar {
        border: 2px dashed #ddd;
        transition: border-color 0.2s;

        &:hover {
          border-color: #00a1d6;
        }
      }

      .upload-tip {
        margin-top: 8px;
        font-size: 12px;
        color: #999;
      }
    }
  }

  .footer {
    text-align: center;
    color: #999;
    font-size: 14px;
    margin-top: 20px;

    a {
      color: #00a1d6;
    }
  }
}
</style>
