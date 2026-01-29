<template>
  <div class="upload-page">
    <el-card>
      <template #header>
        <span>上传视频</span>
      </template>
      
      <el-form :model="form" ref="formRef" label-width="100px">
        <!-- 上传方式选择 -->
        <el-form-item label="上传方式">
          <el-radio-group v-model="uploadMode">
            <el-radio value="local">本地路径导入（推荐）</el-radio>
            <el-radio value="folder">单个文件夹（小文件）</el-radio>
            <el-radio value="batch">批量导入（小文件）</el-radio>
          </el-radio-group>
          <p class="mode-tip" v-if="uploadMode !== 'local'">注意：网络上传方式仅适合小文件（&lt;100MB），大文件请使用"本地路径导入"</p>
        </el-form-item>

        <!-- 单个文件夹上传 -->
        <el-form-item label="选择文件夹" v-if="uploadMode === 'folder'">
          <div class="folder-upload-section">
            <input type="file" ref="folderInput" webkitdirectory directory multiple @change="handleFolderSelect" style="display: none" />
            <el-button type="primary" @click="$refs.folderInput.click()">
              <el-icon><FolderOpened /></el-icon> 选择视频文件夹
            </el-button>
            <span class="folder-tip">选择包含视频、封面、简介txt文件的文件夹，将自动读取所有信息</span>
          </div>
          
          <!-- 识别到的信息 -->
          <div class="folder-info" v-if="folderInfo.title">
            <div class="info-row"><span class="label">标题：</span><span>{{ folderInfo.title }}</span></div>
            <div class="info-row">
              <span class="label">分类：</span>
              <span v-if="folderInfo.categoryName">{{ folderInfo.categoryName }}</span>
              <el-select v-else v-model="folderInfo.categoryId" placeholder="请选择分类" size="small" style="width: 150px">
                <el-option v-for="cat in categories" :key="cat.id" :label="cat.name" :value="cat.id" />
              </el-select>
            </div>
            <div class="info-row" v-if="folderInfo.positionTags"><span class="label">岗位：</span><el-tag v-for="tag in folderInfo.positionTags" :key="tag" size="small" type="warning">{{ tag }}</el-tag></div>
            <div class="info-row"><span class="label">视频：</span><span>{{ detectedVideos.length }} 个</span></div>
            <div class="info-row">
              <span class="label">附件：</span>
              <el-tag v-if="folderInfo.hasCover" type="success" size="small">封面</el-tag>
              <el-tag v-if="folderInfo.hasCourseIntro" type="info" size="small">课程简介</el-tag>
              <el-tag v-if="folderInfo.hasTeacherIntro" type="info" size="small">讲师简介</el-tag>
              <el-tag v-if="folderInfo.hasCourseOutline" type="info" size="small">课程大纲</el-tag>
              <el-tag v-if="folderInfo.hasPPT" type="warning" size="small">PPT</el-tag>
            </div>
          </div>
          
          <div class="detected-videos" v-if="detectedVideos.length > 0">
            <div class="detected-header">
              <span>视频列表</span>
              <el-button size="small" type="primary" @click="startFolderUpload" :loading="folderUploading" :disabled="folderUploading || !folderInfo.categoryId">
                {{ folderUploading ? `上传中 (${uploadProgress}/${detectedVideos.length})` : '开始上传' }}
              </el-button>
            </div>
            <div class="video-list">
              <div v-for="(video, index) in detectedVideos" :key="index" class="video-item">
                <span class="ep-num">第{{ index + 1 }}集</span>
                <span class="file-name">{{ video.name }}</span>
                <el-tag v-if="video.uploaded" type="success" size="small">已上传</el-tag>
                <el-tag v-else-if="video.uploading" type="warning" size="small">上传中...</el-tag>
                <el-tag v-else type="info" size="small">待上传</el-tag>
              </div>
            </div>
            <p class="warning-text" v-if="!folderInfo.categoryId">请选择分类后再上传</p>
          </div>
        </el-form-item>

        <!-- 批量导入多文件夹 -->
        <el-form-item label="批量导入" v-if="uploadMode === 'batch'">
          <div class="folder-upload-section">
            <input type="file" ref="batchFolderInput" webkitdirectory directory multiple @change="handleBatchFolderSelect" style="display: none" />
            <el-button type="primary" @click="$refs.batchFolderInput.click()">
              <el-icon><FolderOpened /></el-icon> 选择总文件夹
            </el-button>
            <span class="folder-tip">选择包含多个视频文件夹的总目录，每个子文件夹将作为一个独立视频</span>
          </div>
          
          <!-- 识别到的文件夹列表 -->
          <div class="batch-folders" v-if="batchFolders.length > 0">
            <div class="batch-header">
              <span>识别到 {{ batchFolders.length }} 个视频文件夹</span>
              <div class="batch-actions">
                <el-select v-model="batchCategoryId" placeholder="统一设置分类" size="small" style="width: 150px" @change="applyBatchCategory">
                  <el-option v-for="cat in categories" :key="cat.id" :label="cat.name" :value="cat.id" />
                </el-select>
                <el-button size="small" type="primary" @click="startBatchFolderUpload" :loading="batchFolderUploading" :disabled="batchFolderUploading || !canStartBatchUpload">
                  {{ batchFolderUploading ? `导入中 (${batchFolderProgress}/${selectedFolderCount})` : '开始批量导入' }}
                </el-button>
              </div>
            </div>
            <div class="folder-list">
              <div v-for="(folder, index) in batchFolders" :key="index" class="folder-item">
                <el-checkbox v-model="folder.selected" :disabled="folder.status !== 'pending'" />
                <span class="folder-name" :title="folder.name">{{ folder.title }}</span>
                <span class="video-count">{{ folder.videos.length }} 个视频</span>
                <el-tag v-if="folder.positionTags" type="warning" size="small">{{ folder.positionTags }}</el-tag>
                <el-select 
                  v-model="folder.categoryId" 
                  placeholder="选择分类" 
                  size="small" 
                  style="width: 120px"
                  :disabled="folder.status !== 'pending'"
                >
                  <el-option v-for="cat in categories" :key="cat.id" :label="cat.name" :value="cat.id" />
                </el-select>
                <el-tag v-if="folder.status === 'success'" type="success" size="small">已导入</el-tag>
                <el-tag v-else-if="folder.status === 'uploading'" type="warning" size="small">
                  导入中 ({{ folder.uploadedCount }}/{{ folder.videos.length }})
                </el-tag>
                <el-tag v-else-if="folder.status === 'error'" type="danger" size="small">失败</el-tag>
                <el-tag v-else-if="!folder.categoryId" type="danger" size="small">未选分类</el-tag>
                <el-tag v-else type="info" size="small">待导入</el-tag>
              </div>
            </div>
            <div class="batch-summary">
              已选择 {{ selectedFolderCount }} 个文件夹，共 {{ selectedVideoCount }} 个视频
              <span v-if="uncategorizedCount > 0" class="warning-text">（{{ uncategorizedCount }} 个未选分类）</span>
            </div>
          </div>
        </el-form-item>

        <!-- 本地路径导入 -->
        <el-form-item label="本地路径" v-if="uploadMode === 'local'">
          <div class="local-path-section">
            <el-input v-model="localFolderPath" placeholder="输入服务器上的视频文件夹路径，如 D:/videos" style="width: 400px" />
            <el-button type="primary" @click="scanLocalFolder" :loading="scanning">
              <el-icon><Search /></el-icon> 扫描文件夹
            </el-button>
          </div>
          <p class="path-tip">输入服务器本地的视频文件夹路径，系统将直接复制文件，无需网络上传，适合大文件批量导入</p>
          
          <!-- 扫描结果 -->
          <div class="batch-folders" v-if="localFolders.length > 0">
            <div class="batch-header">
              <span>识别到 {{ localFolders.length }} 个视频文件夹</span>
              <div class="batch-actions">
                <el-select v-model="localBatchCategoryId" placeholder="统一设置分类" size="small" style="width: 150px" @change="applyLocalBatchCategory">
                  <el-option v-for="cat in categories" :key="cat.id" :label="cat.name" :value="cat.id" />
                </el-select>
                <el-button size="small" type="primary" @click="startLocalImport" :loading="localImporting" :disabled="localImporting || !canStartLocalImport">
                  {{ localImporting ? `导入中 (${localImportProgress}/${localSelectedCount})` : '开始导入' }}
                </el-button>
              </div>
            </div>
            <div class="folder-list">
              <div v-for="(folder, index) in localFolders" :key="index" class="folder-item">
                <el-checkbox v-model="folder.selected" :disabled="folder.status !== 'pending'" />
                <span class="folder-name" :title="folder.name">{{ folder.title }}</span>
                <span class="video-count">{{ folder.videoCount }} 个视频</span>
                <el-tag v-if="folder.positionTags" type="warning" size="small">{{ folder.positionTags }}</el-tag>
                <el-tag v-if="folder.coverPath" type="success" size="small">有封面</el-tag>
                <el-tag v-if="folder.hasPPT" type="warning" size="small">有PPT</el-tag>
                <el-tag v-if="folder.courseIntroPath" type="info" size="small">课程简介</el-tag>
                <el-tag v-if="folder.teacherIntroPath" type="info" size="small">讲师简介</el-tag>
                <el-tag v-if="folder.courseOutlinePath" type="info" size="small">课程大纲</el-tag>
                <el-select 
                  v-model="folder.categoryId" 
                  placeholder="选择分类" 
                  size="small" 
                  style="width: 120px"
                  :disabled="folder.status !== 'pending'"
                >
                  <el-option v-for="cat in categories" :key="cat.id" :label="cat.name" :value="cat.id" />
                </el-select>
                <el-tag v-if="folder.status === 'success'" type="success" size="small">已导入</el-tag>
                <el-tag v-else-if="folder.status === 'importing'" type="warning" size="small">导入中</el-tag>
                <el-tag v-else-if="folder.status === 'error'" type="danger" size="small">失败</el-tag>
                <el-tag v-else-if="!folder.categoryId" type="danger" size="small">未选分类</el-tag>
                <el-tag v-else type="info" size="small">待导入</el-tag>
              </div>
            </div>
            <div class="batch-summary">
              已选择 {{ localSelectedCount }} 个文件夹，共 {{ localSelectedVideoCount }} 个视频
              <span v-if="localUncategorizedCount > 0" class="warning-text">（{{ localUncategorizedCount }} 个未选分类）</span>
            </div>
          </div>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, watch, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { getCategoryList, uploadFile, uploadVideo, scanLocalFolder as scanLocalFolderApi, importLocalVideo } from '@/api'

const router = useRouter()
const formRef = ref()
const folderInput = ref()
const batchFolderInput = ref()
const categories = ref([])
const uploadMode = ref('local')

// 单文件夹模式
const detectedVideos = ref([])
const folderUploading = ref(false)
const uploadProgress = ref(0)
const folderInfo = reactive({
  title: '',
  categoryId: null,
  categoryName: '',
  positionTags: [],
  hasCover: false,
  hasCourseIntro: false,
  hasTeacherIntro: false,
  hasCourseOutline: false,
  hasPPT: false,
  coverFile: null,
  pptFile: null,
  courseIntro: '',
  teacherIntro: '',
  teacherName: '', // 讲师姓名（从讲师简介第一行提取）
  courseOutline: ''
})

// 批量文件夹模式
const batchFolders = ref([])
const batchCategoryId = ref(null)
const batchFolderUploading = ref(false)
const batchFolderProgress = ref(0)

// 本地路径导入模式
const localFolderPath = ref('')
const localFolders = ref([])
const localBatchCategoryId = ref(null)
const localImporting = ref(false)
const localImportProgress = ref(0)
const scanning = ref(false)

const localSelectedCount = computed(() => localFolders.value.filter(f => f.selected).length)
const localSelectedVideoCount = computed(() => localFolders.value.filter(f => f.selected).reduce((sum, f) => sum + f.videoCount, 0))
const localUncategorizedCount = computed(() => localFolders.value.filter(f => f.selected && !f.categoryId).length)
const canStartLocalImport = computed(() => localSelectedCount.value > 0 && localUncategorizedCount.value === 0)

const selectedFolderCount = computed(() => batchFolders.value.filter(f => f.selected).length)
const selectedVideoCount = computed(() => batchFolders.value.filter(f => f.selected).reduce((sum, f) => sum + f.videos.length, 0))
const uncategorizedCount = computed(() => batchFolders.value.filter(f => f.selected && !f.categoryId).length)
const canStartBatchUpload = computed(() => selectedFolderCount.value > 0 && uncategorizedCount.value === 0)

// 岗位分类（一级）
const positionParentList = computed(() => 
  categories.value.filter(c => c.id >= 100 && (c.parentId === 0 || c.parentId === null))
    .sort((a, b) => (a.sort || 0) - (b.sort || 0))
)

// 获取某一级岗位下的子岗位
const getPositionChildren = (parentId) => {
  return categories.value.filter(c => c.parentId === parentId)
    .sort((a, b) => (a.sort || 0) - (b.sort || 0))
}

const form = reactive({
  title: '',
  description: '',
  categoryId: null,
  coverUrl: '',
  videoUrl: '',
  pptUrl: '',
  duration: 0,
  isSeries: 0,
  positionTags: [], // 岗位标签（多选）
  courseIntro: '',  // 课程简介
  teacherName: '',  // 讲师姓名
  teacherIntro: '', // 讲师简介
  courseOutline: '', // 课程大纲
  episodes: [{ title: '', videoUrl: '', duration: 0 }]
})

const rules = {
  title: [{ required: true, message: '请输入标题', trigger: 'blur' }],
  categoryId: [{ required: true, message: '请选择分类', trigger: 'change' }]
}

onMounted(async () => {
  try {
    categories.value = await getCategoryList()
  } catch (e) {
    console.error('获取分类列表失败', e)
  }
})

watch(uploadMode, () => {
  detectedVideos.value = []
  batchFolders.value = []
  localFolders.value = []
  localFolderPath.value = ''
  // 重置 folderInfo
  Object.assign(folderInfo, {
    title: '', categoryId: null, categoryName: '', positionTags: [],
    hasCover: false, hasCourseIntro: false, hasTeacherIntro: false, hasCourseOutline: false, hasPPT: false,
    coverFile: null, pptFile: null, courseIntro: '', teacherIntro: '', teacherName: '', courseOutline: ''
  })
})

const naturalSort = (a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' })
const videoExts = /\.(mp4|avi|mov|mkv|flv|wmv|webm)$/i
const imageExts = /\.(jpg|jpeg|png|gif|webp|bmp)$/i

// 通用的讲师姓名提取函数
const extractTeacherName = (teacherIntro) => {
  if (!teacherIntro) return null
  
  let teacherName = null
  
  // 优先级1: 匹配 "讲师信息: 讲师：龚扬锋"
  let match = teacherIntro.match(/讲师信息[：:]\s*讲师[：:]\s*([^\n\r]+)/)
  if (match && match[1]) {
    teacherName = match[1].trim()
  }
  
  // 优先级2: 查找所有"讲师："，取最后一个
  if (!teacherName) {
    const allMatches = [...teacherIntro.matchAll(/讲师[：:]\s*([^\n\r]+)/g)]
    if (allMatches.length > 0) {
      const lastMatch = allMatches[allMatches.length - 1]
      teacherName = lastMatch[1].trim()
      // 过滤掉明显不是人名的内容
      if (teacherName.includes('课程') || teacherName.includes('陷阱') || teacherName.includes('揭秘')) {
        if (allMatches.length > 1) {
          teacherName = allMatches[allMatches.length - 2][1].trim()
        } else {
          teacherName = null
        }
      }
    }
  }
  
  // 优先级3: 回退逻辑
  if (!teacherName) {
    const lines = teacherIntro.split('\n').filter(line => line.trim())
    for (const line of lines) {
      const trimmed = line.trim()
      if (!trimmed.includes('=') && !trimmed.includes('讲师信息') && !trimmed.includes('讲师简介')) {
        const nameMatch = trimmed.match(/讲师[：:]\s*(.+)/)
        if (nameMatch) {
          teacherName = nameMatch[1].trim()
        } else {
          teacherName = trimmed
        }
        break
      }
    }
  }
  
  return teacherName || ''
}

// 读取文本文件内容
const readTextFileContent = (file) => {
  return new Promise((resolve) => {
    const reader = new FileReader()
    reader.onload = (e) => resolve(e.target.result)
    reader.onerror = () => resolve(null)
    reader.readAsText(file, 'UTF-8')
  })
}

// 单文件夹选择
const handleFolderSelect = async (e) => {
  const files = Array.from(e.target.files)
  const videos = files.filter(f => videoExts.test(f.name)).sort(naturalSort).map(f => ({
    file: f, name: f.name, uploaded: false, uploading: false, url: ''
  }))
  if (videos.length === 0) { ElMessage.warning('未找到视频文件'); return }
  detectedVideos.value = videos
  
  // 获取文件夹名称并自动匹配分类
  const folderName = files[0].webkitRelativePath.split('/')[0]
  const { categoryId, title, positionTags } = autoMatchCategory(folderName)
  
  console.log('autoMatchCategory 返回值:', { categoryId, title, positionTags })
  
  folderInfo.title = title
  folderInfo.categoryId = categoryId
  
  // 重要：必须正确设置 categoryName，否则界面会显示选择框而不是分类名称
  if (categoryId) {
    const matchedCat = categories.value.find(c => c.id === categoryId)
    if (matchedCat) {
      folderInfo.categoryName = matchedCat.name
      console.log('找到匹配的分类对象:', matchedCat)
    } else {
      folderInfo.categoryName = ''
      console.log('警告：categoryId 存在但找不到对应的分类对象！categoryId:', categoryId)
    }
  } else {
    folderInfo.categoryName = ''
    console.log('没有找到分类，categoryId 为 null')
  }
  
  folderInfo.positionTags = positionTags ? positionTags.split('+') : []
  
  console.log('folderInfo 最终状态:', { 
    categoryId: folderInfo.categoryId, 
    categoryName: folderInfo.categoryName,
    positionTags: folderInfo.positionTags,
    title: folderInfo.title
  })
  
  // 查找封面图片
  const coverFile = files.find(f => {
    const name = f.name.toLowerCase()
    return imageExts.test(name) && (name.startsWith('cover') || name.includes('封面'))
  }) || files.find(f => imageExts.test(f.name))
  
  folderInfo.hasCover = !!coverFile
  folderInfo.coverFile = coverFile
  
  // 查找PPT文件
  const pptExts = /\.(ppt|pptx|pdf)$/i
  const pptFile = files.find(f => {
    const name = f.name.toLowerCase()
    return pptExts.test(name) && (name.includes('ppt') || name.includes('课件') || name.includes('讲义'))
  }) || files.find(f => pptExts.test(f.name))
  
  folderInfo.hasPPT = !!pptFile
  folderInfo.pptFile = pptFile
  
  // 查找并读取txt文件
  folderInfo.hasCourseIntro = false
  folderInfo.hasTeacherIntro = false
  folderInfo.hasCourseOutline = false
  folderInfo.courseIntro = ''
  folderInfo.teacherIntro = ''
  folderInfo.courseOutline = ''
  
  for (const file of files) {
    const name = file.name.toLowerCase()
    if (name.endsWith('.txt')) {
      const content = await readTextFileContent(file)
      if (content) {
        if (name.includes('课程简介') || name.includes('courseintro')) {
          folderInfo.courseIntro = content
          folderInfo.hasCourseIntro = true
        } else if (name.includes('讲师简介') || name.includes('teacherintro') || name.includes('讲师信息')) {
          folderInfo.teacherIntro = content
          folderInfo.hasTeacherIntro = true
          // 使用通用的讲师姓名提取函数
          folderInfo.teacherName = extractTeacherName(content)
        } else if (name.includes('课程大纲') || name.includes('outline')) {
          folderInfo.courseOutline = content
          folderInfo.hasCourseOutline = true
        }
      }
    }
  }
  
  ElMessage.success(`识别到 ${videos.length} 个视频文件`)
}

// 单文件夹上传
const startFolderUpload = async () => {
  if (!folderInfo.categoryId) {
    ElMessage.error('无法识别分类，请检查文件夹命名格式')
    return
  }
  
  folderUploading.value = true
  uploadProgress.value = 0
  
  try {
    // 上传封面
    let coverUrl = ''
    if (folderInfo.coverFile) {
      coverUrl = await uploadFile(folderInfo.coverFile, 'image')
    }
    
    // 上传PPT
    let pptUrl = ''
    if (folderInfo.pptFile) {
      pptUrl = await uploadFile(folderInfo.pptFile, 'document')
    }
    
    // 上传所有视频
    for (let i = 0; i < detectedVideos.value.length; i++) {
      const video = detectedVideos.value[i]
      if (video.uploaded) { uploadProgress.value++; continue }
      video.uploading = true
      try {
        video.url = await uploadFile(video.file, 'video')
        video.uploaded = true
        uploadProgress.value++
        
        // 如果没有封面，从第一个视频截取
        if (i === 0 && !coverUrl) {
          try {
            const frameBlob = await captureVideoFrame(video.file)
            if (frameBlob) {
              coverUrl = await uploadFile(new File([frameBlob], 'cover.jpg', { type: 'image/jpeg' }), 'image')
            }
          } catch (e) { console.error('封面生成失败', e) }
        }
      } catch (e) {
        ElMessage.error(`第${i + 1}集上传失败`)
        video.uploading = false
        folderUploading.value = false
        return
      }
      video.uploading = false
    }
    
    // 创建视频记录
    const isSeries = detectedVideos.value.length > 1
    await uploadVideo({
      title: folderInfo.title,
      description: '',
      categoryId: folderInfo.categoryId,
      coverUrl,
      pptUrl: pptUrl || null,
      tags: folderInfo.positionTags.length > 0 ? folderInfo.positionTags.join('+') : null,
      courseIntro: folderInfo.courseIntro || null,
      teacherName: folderInfo.teacherName || null,
      teacherIntro: folderInfo.teacherIntro || null,
      courseOutline: folderInfo.courseOutline || null,
      isSeries: isSeries ? 1 : 0,
      videoUrl: !isSeries ? detectedVideos.value[0].url : null,
      episodes: isSeries ? detectedVideos.value.map((v, i) => ({
        episodeNum: i + 1,
        title: v.name.replace(/\.[^.]+$/, ''),
        videoUrl: v.url,
        duration: 0
      })) : null
    })
    
    ElMessage.success('上传成功')
    router.push('/video')
  } catch (e) {
    ElMessage.error('上传失败: ' + (e.msg || e.message))
  } finally {
    folderUploading.value = false
  }
}

// 根据文件夹名称自动匹配分类
// 文件夹命名格式支持多种：
// 格式1：岗位_分类_标题（例如：会员权益+讲师合作_市场营销_标题）
// 格式2：基础岗位_岗位+分类_标题（例如：基础岗位_结算干部+办公室文员_标题）
// 格式3：分类_标题（例如：市场营销_标题）
// 格式4：岗位_标题（例如：财务管理_投资陷阱大揭秘）- 只设置岗位标签，使用默认分类
// 格式5：纯标题（例如：投资陷阱大揭秘）- 不自动匹配分类
const autoMatchCategory = (folderName) => {
  console.log('=== autoMatchCategory 开始 ===')
  console.log('文件夹名称:', folderName)
  console.log('当前分类列表数量:', categories.value.length)
  console.log('可用分类(id<100):', categories.value.filter(c => c.id < 100).map(c => ({ id: c.id, name: c.name })))
  
  const parts = folderName.split('_')
  console.log('分割后的部分:', parts)
  
  // 格式5：纯标题，没有下划线
  if (parts.length === 1) {
    console.log('识别为格式5：纯标题')
    return { categoryId: null, title: folderName, positionTags: null }
  }
  
  let positionTags = null  // 岗位分类（存入tags字段）
  let categoryName = null  // 按分类
  let title = folderName   // 标题
  
  // 检查是否是新格式：基础岗位_xxx_xxx
  if (parts[0] === '基础岗位' && parts.length >= 3) {
    console.log('识别为格式2：基础岗位_岗位+分类_标题')
    // 格式2：基础岗位_岗位+分类_标题
    // 第二部分包含岗位和分类，需要分离
    const secondPart = parts[1]
    title = parts.slice(2).join('_')  // 标题（可能包含下划线）
    
    // 尝试从第二部分中分离岗位和分类
    // 策略：查找所有分类名称，找到匹配的就是分类，剩下的是岗位
    const allCategories = categories.value.filter(c => c.id < 100).map(c => c.name)
    let foundCategory = null
    
    for (const cat of allCategories) {
      if (secondPart.includes(cat)) {
        foundCategory = cat
        categoryName = cat
        // 从第二部分中移除分类名称，剩下的就是岗位
        positionTags = secondPart.replace(cat, '').replace(/^\+|\+$/g, '')
        break
      }
    }
    
    // 如果没找到分类，整个第二部分都当作岗位
    if (!foundCategory) {
      positionTags = secondPart
    }
  } else if (parts.length >= 3) {
    // 格式1：可能是 岗位_分类_标题 或 父岗位_子岗位_标题
    console.log('三部分格式，检查第一和第二部分')
    
    // 先检查第二部分是否是岗位（id >= 100）
    const secondPartAsPosition = categories.value.find(c => c.id >= 100 && c.name === parts[1])
    
    if (secondPartAsPosition) {
      // 格式：父岗位_子岗位_标题
      console.log('识别为格式：父岗位_子岗位_标题')
      const firstPartAsPosition = categories.value.find(c => c.id >= 100 && c.name === parts[0])
      
      if (firstPartAsPosition && firstPartAsPosition.id === secondPartAsPosition.parentId) {
        // 确认第一部分是第二部分的父岗位
        positionTags = `${parts[0]}+${parts[1]}`  // 父岗位+子岗位
        categoryName = parts[0]  // 使用父岗位作为分类
        title = parts.slice(2).join('_')
        console.log('父子岗位关系确认:', { parent: parts[0], child: parts[1] })
      } else {
        // 不是父子关系，按原格式1处理
        positionTags = parts[0]
        categoryName = parts[1]
        title = parts.slice(2).join('_')
      }
    } else {
      // 格式1：岗位_分类_标题
      console.log('识别为格式1：岗位_分类_标题')
      positionTags = parts[0]  // 岗位分类，可能包含+号分隔的多个岗位
      categoryName = parts[1]  // 按分类
      title = parts.slice(2).join('_')  // 标题（可能包含下划线）
    }
  } else if (parts.length === 2) {
    // 格式3或格式4：分类_标题 或 岗位_标题
    console.log('两部分格式，第一部分:', parts[0])
    
    // 先尝试匹配普通分类（id < 100）
    const normalCategories = categories.value.filter(c => c.id < 100)
    const matchedNormalCat = normalCategories.find(c => c.name === parts[0])
    
    if (matchedNormalCat) {
      console.log('识别为格式3：分类_标题（普通分类）')
      categoryName = parts[0]
      title = parts[1]
    } else {
      // 尝试匹配岗位分类（id >= 100）
      const positionCategories = categories.value.filter(c => c.id >= 100)
      const matchedPositionCat = positionCategories.find(c => c.name === parts[0])
      
      if (matchedPositionCat) {
        console.log('识别为格式4：岗位_标题（直接使用岗位作为分类）')
        // 直接使用岗位分类作为视频分类
        categoryName = parts[0]
        positionTags = parts[0]  // 同时也设置为岗位标签
        title = parts[1]
        console.log('使用岗位分类:', { id: matchedPositionCat.id, name: matchedPositionCat.name })
      } else {
        console.log('格式4：岗位_标题，但找不到匹配的岗位分类')
        // 第一部分既不是普通分类也不是岗位分类，作为岗位标签，不设置分类
        positionTags = parts[0]
        title = parts[1]
        console.log('将作为岗位标签，需要手动选择分类')
      }
    }
  }
  
  console.log('解析结果 - 岗位标签:', positionTags, '分类名称:', categoryName, '标题:', title)
  
  // 在分类列表中查找匹配的分类（包括普通分类 id < 100 和岗位分类 id >= 100）
  let matchedCategory = null
  if (categoryName) {
    console.log('开始查找分类，目标名称:', categoryName)
    // 不限制 id 范围，允许匹配岗位分类
    matchedCategory = categories.value.find(c => c.name === categoryName)
    console.log('查找结果:', matchedCategory ? { id: matchedCategory.id, name: matchedCategory.name } : 'null')
  } else {
    console.log('没有分类名称，跳过查找')
  }
  
  const result = {
    categoryId: matchedCategory ? matchedCategory.id : null,
    title: title || folderName,
    positionTags: positionTags  // 岗位标签
  }
  console.log('=== autoMatchCategory 结束，返回结果 ===')
  console.log('结果:', result)
  return result
}

// 批量文件夹选择
const handleBatchFolderSelect = async (e) => {
  const files = Array.from(e.target.files)
  const folderMap = new Map()
  
  files.forEach(file => {
    const pathParts = file.webkitRelativePath.split('/')
    // 至少有2层路径（总文件夹/子文件夹/...）
    if (pathParts.length >= 2) {
      const subFolder = pathParts[1] // 第一层子文件夹名
      if (!folderMap.has(subFolder)) {
        folderMap.set(subFolder, { 
          videos: [], 
          pptFile: null,
          courseIntroFile: null,
          teacherIntroFile: null,
          courseOutlineFile: null
        })
      }
      const folderData = folderMap.get(subFolder)
      
      // 识别视频文件
      if (videoExts.test(file.name)) {
        folderData.videos.push(file)
      }
      // 识别PPT文件
      const pptExts = /\.(ppt|pptx|pdf)$/i
      if (pptExts.test(file.name)) {
        const fileName = file.name.toLowerCase()
        if (fileName.includes('ppt') || fileName.includes('课件') || fileName.includes('讲义')) {
          folderData.pptFile = file
        } else if (!folderData.pptFile) {
          folderData.pptFile = file
        }
      }
      // 识别txt文件
      if (file.name.toLowerCase().endsWith('.txt')) {
        const fileName = file.name.toLowerCase()
        if (fileName.includes('课程简介') || fileName.includes('courseintro')) {
          folderData.courseIntroFile = file
        } else if (fileName.includes('讲师简介') || fileName.includes('teacherintro') || fileName.includes('讲师信息')) {
          folderData.teacherIntroFile = file
        } else if (fileName.includes('课程大纲') || fileName.includes('outline')) {
          folderData.courseOutlineFile = file
        }
      }
    }
  })
  
  // 如果没有找到子文件夹中的视频，尝试直接识别根目录的视频
  if (folderMap.size === 0 || Array.from(folderMap.values()).every(f => f.videos.length === 0)) {
    folderMap.clear()
    files.forEach(file => {
      const pathParts = file.webkitRelativePath.split('/')
      const rootFolder = pathParts[0]
      if (!folderMap.has(rootFolder)) {
        folderMap.set(rootFolder, { videos: [], pptFile: null })
      }
      if (videoExts.test(file.name)) {
        folderMap.get(rootFolder).videos.push(file)
      }
      const pptExts = /\.(ppt|pptx|pdf)$/i
      if (pptExts.test(file.name)) {
        folderMap.get(rootFolder).pptFile = file
      }
    })
  }
  
  // 转换为数组并排序，自动匹配分类
  const folders = await Promise.all(
    Array.from(folderMap.entries())
      .filter(([name, data]) => data.videos.length > 0)
      .sort((a, b) => naturalSort({ name: a[0] }, { name: b[0] }))
      .map(async ([name, data]) => {
        const { categoryId, title, positionTags } = autoMatchCategory(name)
        
        // 读取txt文件内容
        let courseIntro = null
        let teacherIntro = null
        let courseOutline = null
        let teacherName = null
        
        if (data.courseIntroFile) {
          courseIntro = await readTextFileContent(data.courseIntroFile)
        }
        
        if (data.teacherIntroFile) {
          teacherIntro = await readTextFileContent(data.teacherIntroFile)
          // 使用通用的讲师姓名提取函数
          if (teacherIntro) {
            teacherName = extractTeacherName(teacherIntro)
          }
        }
        
        if (data.courseOutlineFile) {
          courseOutline = await readTextFileContent(data.courseOutlineFile)
        }
        
        return {
          name,
          title,
          videos: data.videos.sort(naturalSort).map(f => ({ file: f, name: f.name, url: '' })),
          pptFile: data.pptFile,
          hasPPT: !!data.pptFile,
          courseIntro,
          teacherIntro,
          teacherName,
          courseOutline,
          selected: true,
          status: 'pending',
          uploadedCount: 0,
          categoryId,
          positionTags
        }
      })
  )
  
  if (folders.length === 0) {
    ElMessage.warning('未找到包含视频的子文件夹')
    return
  }
  
  batchFolders.value = folders
  const totalVideos = folders.reduce((sum, f) => sum + f.videos.length, 0)
  const autoMatchedCount = folders.filter(f => f.categoryId).length
  ElMessage.success(`识别到 ${folders.length} 个视频文件夹，共 ${totalVideos} 个视频，自动匹配分类 ${autoMatchedCount} 个`)
}

// 单文件夹批量上传
const startBatchUpload = async () => {
  batchUploading.value = true
  uploadProgress.value = 0
  
  for (let i = 0; i < detectedVideos.value.length; i++) {
    const video = detectedVideos.value[i]
    if (video.uploaded) { uploadProgress.value++; continue }
    video.uploading = true
    try {
      video.url = await uploadFile(video.file, 'video')
      video.uploaded = true
      uploadProgress.value++
      if (i === 0 && !form.coverUrl) {
        try {
          const frameBlob = await captureVideoFrame(video.file)
          if (frameBlob) {
            form.coverUrl = await uploadFile(new File([frameBlob], 'cover.jpg', { type: 'image/jpeg' }), 'image')
            autoGeneratedCover.value = true
          }
        } catch (e) {}
      }
    } catch (e) {
      ElMessage.error(`第${i + 1}集上传失败`)
    } finally { video.uploading = false }
  }
  
  batchUploading.value = false
  if (detectedVideos.value.every(v => v.uploaded)) {
    ElMessage.success('所有视频上传完成')
    form.episodes = detectedVideos.value.map(v => ({
      title: v.name.replace(/\.[^.]+$/, ''), videoUrl: v.url, duration: 0
    }))
  }
}

// 统一设置分类
const applyBatchCategory = (categoryId) => {
  batchFolders.value.forEach(f => {
    if (f.status === 'pending') f.categoryId = categoryId
  })
}

// 本地路径导入相关函数
const scanLocalFolder = async () => {
  if (!localFolderPath.value.trim()) {
    ElMessage.warning('请输入文件夹路径')
    return
  }
  scanning.value = true
  try {
    const folders = await scanLocalFolderApi(localFolderPath.value.trim())
    localFolders.value = folders.map(f => {
      const { categoryId, title, positionTags } = autoMatchCategory(f.name)
      return {
        ...f,
        title,
        selected: true,
        status: 'pending',
        categoryId,
        positionTags, // 岗位标签
        hasPPT: !!f.pptPath, // 添加PPT标识
        progress: 0, // 新增进度字段
        step: '' // 新增步骤字段
      }
    })
    const autoMatchedCount = localFolders.value.filter(f => f.categoryId).length
    ElMessage.success(`扫描完成，识别到 ${folders.length} 个视频文件夹，自动匹配分类 ${autoMatchedCount} 个`)
  } catch (e) {
    ElMessage.error(e.msg || '扫描失败')
  } finally {
    scanning.value = false
  }
}

const applyLocalBatchCategory = (categoryId) => {
  localFolders.value.forEach(f => {
    if (f.status === 'pending') f.categoryId = categoryId
  })
}

const startLocalImport = async () => {
  const selectedFolders = localFolders.value.filter(f => f.selected && f.status === 'pending' && f.categoryId)
  if (selectedFolders.length === 0) {
    ElMessage.warning('请选择要导入的文件夹并设置分类')
    return
  }
  
  localImporting.value = true
  localImportProgress.value = 0
  
  // 使用Promise.allSettled并行处理，提高导入速度
  const importPromises = selectedFolders.map(async folder => {
    folder.status = 'importing'
    folder.step = '准备导入'
    
    try {
      await importLocalVideo({
        title: folder.title,
        categoryId: folder.categoryId,
        coverPath: folder.coverPath || null,
        pptPath: folder.pptPath || null, // 添加PPT路径
        courseIntroPath: folder.courseIntroPath || null,
        teacherIntroPath: folder.teacherIntroPath || null,
        courseOutlinePath: folder.courseOutlinePath || null,
        positionTags: folder.positionTags || null, // 岗位标签（从文件夹名解析）
        videos: folder.videos
      })
      folder.status = 'success'
      folder.step = '导入完成'
      localImportProgress.value++
    } catch (e) {
      folder.status = 'error'
      folder.step = `导入失败: ${e.msg || '未知错误'}`
      console.error(`${folder.title} 导入失败:`, e)
    }
  })
  
  await Promise.allSettled(importPromises)
  
  localImporting.value = false
  if (localImportProgress.value > 0) {
    ElMessage.success(`导入完成，成功 ${localImportProgress.value} 个`)
  }
}

// 批量文件夹导入
const startBatchFolderUpload = async () => {
  const selectedFolders = batchFolders.value.filter(f => f.selected && f.status === 'pending' && f.categoryId)
  if (selectedFolders.length === 0) {
    ElMessage.warning('请选择要导入的文件夹并设置分类')
    return
  }
  
  batchFolderUploading.value = true
  batchFolderProgress.value = 0
  
  // 使用Promise.allSettled并行处理，提高导入速度
  const importPromises = selectedFolders.map(async folder => {
    folder.status = 'uploading'
    folder.uploadedCount = 0
    
    try {
      // 上传该文件夹的所有视频（并行上传）
      await Promise.all(folder.videos.map(async video => {
        try {
          video.url = await uploadFile(video.file, 'video')
          folder.uploadedCount++
        } catch (e) {
          console.error(`视频上传失败: ${video.name}`, e)
          throw new Error(`视频 ${video.name} 上传失败`)
        }
      }))
      
      // 生成封面
      let coverUrl = ''
      if (folder.videos.length > 0) {
        try {
          const frameBlob = await captureVideoFrame(folder.videos[0].file)
          if (frameBlob) {
            coverUrl = await uploadFile(new File([frameBlob], 'cover.jpg', { type: 'image/jpeg' }), 'image')
          }
        } catch (e) {
          console.error('封面生成失败', e)
          // 封面生成失败不影响视频导入
        }
      }
      
      // 上传PPT
      let pptUrl = ''
      if (folder.pptFile) {
        try {
          pptUrl = await uploadFile(folder.pptFile, 'document')
        } catch (e) {
          console.error('PPT上传失败', e)
          // PPT上传失败不影响视频导入
        }
      }
      
      // 创建视频记录，使用解析后的标题和岗位标签
      const isSeries = folder.videos.length > 1
      await uploadVideo({
        title: folder.title, // 使用解析后的标题而不是原始文件夹名
        description: '',
        categoryId: folder.categoryId,
        coverUrl,
        pptUrl: pptUrl || null,
        tags: folder.positionTags || null, // 岗位标签
        courseIntro: folder.courseIntro || null,
        teacherName: folder.teacherName || null,
        teacherIntro: folder.teacherIntro || null,
        courseOutline: folder.courseOutline || null,
        isSeries: isSeries ? 1 : 0,
        videoUrl: !isSeries ? folder.videos[0].url : null,
        episodes: isSeries ? folder.videos.map((v, i) => ({
          episodeNum: i + 1,
          title: v.name.replace(/\.[^.]+$/, ''),
          videoUrl: v.url,
          duration: 0
        })) : null
      })
      
      folder.status = 'success'
      batchFolderProgress.value++
    } catch (e) {
      folder.status = 'error'
      console.error(`${folder.name} 导入失败:`, e)
      // 只在控制台输出错误，避免过多弹窗影响用户体验
    }
  })
  
  await Promise.allSettled(importPromises)
  
  batchFolderUploading.value = false
  if (batchFolderProgress.value > 0) {
    ElMessage.success(`批量导入完成，成功 ${batchFolderProgress.value} 个`)
  }
}

const captureVideoFrame = (file) => {
  return new Promise((resolve) => {
    const video = document.createElement('video')
    video.preload = 'metadata'
    video.muted = true
    video.playsInline = true
    video.onloadeddata = () => { video.currentTime = 1 }
    video.onseeked = () => {
      const canvas = document.createElement('canvas')
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height)
      canvas.toBlob((blob) => { URL.revokeObjectURL(video.src); resolve(blob) }, 'image/jpeg', 0.8)
    }
    video.onerror = () => { URL.revokeObjectURL(video.src); resolve(null) }
    video.src = URL.createObjectURL(file)
  })
}

const beforeVideoUpload = (file) => {
  if (!videoExts.test(file.name)) { ElMessage.error('请上传正确的视频格式'); return false }
  return true
}

const beforeImageUpload = (file) => {
  if (!file.type.startsWith('image/')) { ElMessage.error('请上传图片文件'); return false }
  return true
}

const uploadSingleVideo = async ({ file }) => {
  const loading = ElMessage.info({ message: '视频上传中...', duration: 0 })
  try {
    form.videoUrl = await uploadFile(file, 'video')
    ElMessage.success('视频上传成功')
    if (!form.coverUrl) {
      loading.close()
      const coverLoading = ElMessage.info({ message: '正在生成封面...', duration: 0 })
      try {
        const frameBlob = await captureVideoFrame(file)
        if (frameBlob) {
          form.coverUrl = await uploadFile(new File([frameBlob], 'cover.jpg', { type: 'image/jpeg' }), 'image')
          autoGeneratedCover.value = true
          ElMessage.success('封面已自动生成')
        }
      } finally { coverLoading.close() }
    }
  } catch (e) { ElMessage.error('视频上传失败') }
  finally { loading.close() }
}

const uploadCoverFile = async ({ file }) => {
  try {
    form.coverUrl = await uploadFile(file, 'image')
    autoGeneratedCover.value = false
  } catch (e) { ElMessage.error('封面上传失败') }
}

const handleSubmit = async () => {
  await formRef.value.validate()
  const isSeries = uploadMode.value === 'folder'
  
  if (uploadMode.value === 'single' && !form.videoUrl) { ElMessage.error('请上传视频'); return }
  if (uploadMode.value === 'folder') {
    if (detectedVideos.value.length === 0) { ElMessage.error('请选择视频文件夹'); return }
    if (!detectedVideos.value.every(v => v.uploaded)) { ElMessage.error('请先上传所有视频'); return }
  }
  
  submitting.value = true
  try {
    await uploadVideo({
      title: form.title,
      description: form.description,
      categoryId: form.categoryId,
      coverUrl: form.coverUrl,
      tags: form.positionTags.length > 0 ? form.positionTags.join('+') : null,
      courseIntro: form.courseIntro || null,
      teacherName: form.teacherName || null,
      teacherIntro: form.teacherIntro || null,
      courseOutline: form.courseOutline || null,
      isSeries: isSeries ? 1 : 0,
      videoUrl: !isSeries ? form.videoUrl : null,
      episodes: isSeries ? detectedVideos.value.map((v, i) => ({
        episodeNum: i + 1, title: v.name.replace(/\.[^.]+$/, ''), videoUrl: v.url, duration: 0
      })) : null
    })
    ElMessage.success('发布成功')
    router.push('/video')
  } finally { submitting.value = false }
}
</script>

<style lang="scss" scoped>
.upload-page { width: 100%; }

.folder-info {
  margin-top: 16px;
  padding: 16px;
  background: #f5f7fa;
  border-radius: 8px;
  
  .info-row {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
    &:last-child { margin-bottom: 0; }
    .label { color: #666; min-width: 60px; }
  }
}

.video-uploader {
  width: 100%;
  .upload-area, .upload-success {
    width: 100%; height: 150px; border: 2px dashed #ddd; border-radius: 8px;
    display: flex; flex-direction: column; align-items: center; justify-content: center; cursor: pointer;
    &:hover { border-color: #409eff; }
    p { margin-top: 8px; color: #666; }
    .tip { font-size: 12px; color: #999; }
  }
  .upload-success { border-color: #67c23a; border-style: solid; }
}

.folder-upload-section {
  display: flex; align-items: center; gap: 12px; flex-wrap: wrap;
  .folder-tip { font-size: 12px; color: #999; }
}

.local-path-section {
  display: flex; align-items: center; gap: 12px; flex-wrap: wrap;
}
.path-tip { font-size: 12px; color: #999; margin-top: 8px; }
.mode-tip { font-size: 12px; color: #e6a23c; margin-top: 8px; }

.detected-videos, .batch-folders {
  margin-top: 16px; border: 1px solid #eee; border-radius: 8px; padding: 16px;
  .detected-header, .batch-header {
    display: flex; justify-content: space-between; align-items: center;
    padding-bottom: 12px; border-bottom: 1px solid #eee; margin-bottom: 12px; flex-wrap: wrap; gap: 10px;
  }
  .video-list, .folder-list { max-height: 500px; overflow-y: auto; }
  .video-item, .folder-item {
    display: flex; align-items: center; gap: 16px; padding: 10px 0; border-bottom: 1px solid #f5f5f5;
    &:last-child { border-bottom: none; }
    .ep-num { width: 60px; font-weight: 500; color: #409eff; }
    .file-name, .folder-name { flex: 1; min-width: 300px; color: #333; font-size: 14px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .video-count { color: #999; font-size: 13px; width: 80px; flex-shrink: 0; }
  }
}

.batch-summary { 
  margin-top: 12px; font-size: 14px; color: #666; text-align: right;
  .warning-text { color: #e6a23c; }
}

.episodes-section {
  width: 100%;
  .episodes-header { display: flex; justify-content: space-between; margin-bottom: 12px; padding-bottom: 10px; border-bottom: 1px solid #eee; }
  .episode-item { display: flex; align-items: center; gap: 12px; padding: 8px 0; .ep-num { width: 60px; font-weight: 500; } }
}

.cover-section { .cover-tip { font-size: 12px; color: #999; margin-top: 8px; } }

.tag-tip { font-size: 12px; color: #999; margin-left: 12px; }

.cover-uploader {
  .cover-wrapper {
    position: relative;
    .auto-badge { position: absolute; top: 4px; right: 4px; background: #409eff; color: #fff; font-size: 11px; padding: 2px 6px; border-radius: 3px; }
  }
  .cover-preview { width: 200px; height: 112px; object-fit: cover; border-radius: 4px; }
  .upload-placeholder {
    width: 200px; height: 112px; border: 2px dashed #ddd; border-radius: 4px;
    display: flex; flex-direction: column; align-items: center; justify-content: center; cursor: pointer; gap: 6px; color: #999;
    &:hover { border-color: #409eff; color: #409eff; }
  }
}
</style>
