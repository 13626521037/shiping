import axios from 'axios'
import { ElMessage } from 'element-plus'
import router from '@/router'

const http = axios.create({ baseURL: '/api/admin', timeout: 30000 })

http.interceptors.request.use(config => {
  const token = sessionStorage.getItem('admin_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

http.interceptors.response.use(
  res => {
    if (res.data.code === 200) return res.data.data
    if (res.data.code === 401) {
      sessionStorage.removeItem('admin_token')
      router.push('/login')
      return Promise.reject(res.data)
    }
    ElMessage.error(res.data.msg || '请求失败')
    return Promise.reject(res.data)
  },
  err => {
    if (err.response?.status === 401 || err.response?.data?.code === 401) {
      sessionStorage.removeItem('admin_token')
      router.push('/login')
    } else {
      ElMessage.error(err.response?.data?.msg || '网络错误')
    }
    return Promise.reject(err)
  }
)

export const login = data => http.post('/login', data)
export const getDashboard = () => http.get('/dashboard')

// 管理员管理
export const getAdminList = () => http.get('/admin/list')
export const addAdmin = data => http.post('/admin', data)
export const updateAdmin = data => http.put('/admin', data)
export const deleteAdmin = id => http.delete(`/admin/${id}`)

// 用户管理
export const getUserList = params => http.get('/user/list', { params })
export const updateUserStatus = (id, status) => http.put(`/user/${id}/status`, null, { params: { status } })
export const updateUser = data => http.put('/user', data)
export const deleteUser = id => http.delete(`/user/${id}`)
export const addUser = data => http.post('/user', data)

// 视频管理
export const getVideoList = params => http.get('/video/list', { params })
export const updateVideoStatus = (id, status) => http.put(`/video/${id}/status`, null, { params: { status } })
export const updateVideo = data => http.put('/video', data)
export const deleteVideo = id => http.delete(`/video/${id}`)
export const batchDeleteVideo = videoIds => http.delete('/video/batch', { data: videoIds })

// 评论管理
export const getCommentList = params => http.get('/comment/list', { params })
export const deleteComment = id => http.delete(`/comment/${id}`)

// 分类管理
export const getCategoryList = () => http.get('/category/list')
export const addCategory = data => http.post('/category', data)
export const updateCategory = data => http.put('/category', data)
export const deleteCategory = id => http.delete(`/category/${id}`)
export const batchDeleteCategory = ids => http.delete('/category/batch', { data: ids })

// 文件上传（通过 admin 接口，走代理）
export const uploadFile = async (file, type) => {
  const formData = new FormData()
  formData.append('file', file)
  return http.post(`/file/${type}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    timeout: 0
  })
}

// 视频上传
export const uploadVideo = data => http.post('/video/upload', data)

// 本地路径导入
export const scanLocalFolder = path => http.post('/video/scan-folder', { path })
export const importLocalVideo = data => http.post('/video/import-local', data, { timeout: 0 }) // 无超时限制
export const scanAndImportRoot = path => http.post('/video/scan-import-root', { path }, { timeout: 0 })

// 监控导入（路径管理）
export const getWatchConfig = () => http.get('/watch/config')
export const updateWatchConfig = data => http.post('/watch/config', data)
export const getWatchStatus = (params) => http.get('/watch/status', { params })
export const watchScanNow = () => http.post('/watch/scan')
export const watchRetry = path => http.post('/watch/retry', { path })
export const watchClearState = () => http.delete('/watch/state')

// 视频权限管理
export const setVideoPermission = (videoId, needPermission) => 
  http.post(`/video-permission/video/${videoId}/status`, null, { params: { needPermission } })
export const setVideoVisibility = (videoId, visibilityMode) => 
  http.post(`/video-permission/video/${videoId}/visibility`, null, { params: { visibilityMode } })
export const getUserVideoPermissions = userId => http.get(`/video-permission/user/${userId}`)
export const getUserVisibleVideos = userId => http.get(`/video-permission/user/${userId}/visible-videos`)
export const setUserVideoPermissions = (userId, videoIds) => http.post(`/video-permission/user/${userId}`, videoIds)
export const grantUserVideoPermissions = (userId, videoIds) => http.post(`/video-permission/user/${userId}/grant`, videoIds)
export const addUserVisibleVideos = (userId, videoIds) => http.post(`/video-permission/user/${userId}/add-visible-videos`, videoIds)
export const revokeUserVideoPermission = (userId, videoId) => http.delete(`/video-permission/user/${userId}/video/${videoId}`)
export const getVideoUsers = videoId => http.get(`/video-permission/video/${videoId}/users`)

// 角色管理
export const getRoleList = () => http.get('/role/list')
export const createRole = data => http.post('/role/create', data)
export const cloneRole = data => http.post('/role/clone', data)
export const updateRole = data => http.put('/role/update', data)
export const deleteRole = id => http.delete(`/role/${id}`)
export const getRoleVideos = roleId => http.get(`/role/${roleId}/videos`)
export const addRoleVideos = (roleId, videoIds) => http.post(`/role/${roleId}/videos`, videoIds)
export const removeRoleVideo = (roleId, videoId) => http.delete(`/role/${roleId}/videos/${videoId}`)
export const batchRemoveRoleVideos = (roleId, videoIds) => http.delete(`/role/${roleId}/videos/batch`, { data: videoIds })

// 用户角色管理
export const getUserRoles = userId => http.get(`/user/${userId}/roles`)
export const setUserRoles = (userId, roleIds) => http.post(`/user/${userId}/roles`, roleIds)

// 服务器配置
export const getServerConfig = () => http.get('/config/server')
