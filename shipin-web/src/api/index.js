import axios from 'axios'
import { ElMessage } from 'element-plus'
import router from '@/router'

const http = axios.create({
  baseURL: '/api',
  timeout: 30000
})

http.interceptors.request.use(config => {
  const token = sessionStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

http.interceptors.response.use(
  res => {
    if (res.data.code === 200) {
      return res.data.data
    }
    // 静默请求不弹出错误
    if (!res.config.silent) {
      ElMessage.error(res.data.msg || '请求失败')
    }
    return Promise.reject(res.data)
  },
  err => {
    if (err.response?.status === 401) {
      sessionStorage.removeItem('token')
      router.push('/login')
    } else if (err.response?.status === 403) {
      // 账号被禁用
      ElMessage.error(err.response?.data?.msg || '账号已被禁用')
      sessionStorage.removeItem('token')
      router.push('/login')
    }
    // 静默请求不弹出错误
    if (!err.config?.silent) {
      ElMessage.error(err.response?.data?.msg || '网络错误')
    }
    return Promise.reject(err)
  }
)

// 认证
export const login = data => http.post('/auth/login', data)
export const register = data => http.post('/auth/register', data)

// 用户
export const getUserInfo = id => http.get(`/user/info/${id}`)
export const getMe = () => http.get('/user/me')
export const getUserVideos = (id, params) => http.get(`/user/videos/${id}`, { params })
export const followUser = id => http.post(`/user/follow/${id}`)
export const unfollowUser = id => http.delete(`/user/follow/${id}`)
export const updateUserInfo = data => http.put('/user/update', data)
export const updatePassword = (oldPassword, newPassword) => http.put('/user/password', null, { params: { oldPassword, newPassword } })

// 视频
export const getVideoList = params => http.get('/video/list', { params })
export const getVideoDetail = (id, params) => http.get(`/video/detail/${id}`, { params })
export const searchVideo = params => http.get('/video/search', { params })
export const uploadVideo = data => http.post('/video/upload', data)
export const likeVideo = id => http.post(`/video/like/${id}`)
export const collectVideo = (id, favoriteId) => http.post(`/video/collect/${id}`, null, { params: { favoriteId } })
export const getVideoHistory = videoId => http.get(`/video/history/${videoId}`, { silent: true })
export const saveVideoHistory = (videoId, progress, episode) => http.post(`/video/history/${videoId}`, null, { params: { progress, episode }, silent: true })
export const getHistoryList = params => http.get('/video/history', { params })
export const deleteVideoHistory = id => http.delete(`/video/history/${id}`)

// 评论
export const getComments = (videoId, params) => http.get(`/comment/list/${videoId}`, { params })
export const addComment = data => http.post('/comment', data)
export const deleteComment = id => http.delete(`/comment/${id}`)

// 分类
export const getCategories = () => http.get('/category/list')

// 文件上传
export const uploadFile = (file, type = 'image') => {
  const formData = new FormData()
  formData.append('file', file)
  return http.post(`/file/${type}`, formData)
}
