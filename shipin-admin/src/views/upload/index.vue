<template>
  <div class="upload-page">
    <el-card>
      <template #header>
        <span>视频导入（本地路径引用）</span>
      </template>
      
      <el-form :model="form" ref="formRef" label-width="100px">
        <!-- 上传方式选择 -->
        <el-form-item label="上传方式">
          <el-radio-group v-model="uploadMode">
            <el-radio value="local">本地路径导入（推荐）</el-radio>
            <el-radio value="folder">单个文件夹</el-radio>
            <el-radio value="batch">批量导入</el-radio>
          </el-radio-group>
          <p class="mode-tip" v-if="uploadMode !== 'local'">注意：上传后将使用路径引用（不复制文件），适合所有文件大小</p>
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
            
            <!-- 手动选择岗位（支持多选） -->
            <div class="info-row">
              <span class="label">岗位标签：</span>
              <div style="flex: 1;">
                <div style="margin-bottom: 8px; color: #666; font-size: 12px;">
                  可以手动添加多个岗位（自动识别：{{ folderInfo.positionTags ? folderInfo.positionTags.join(', ') : '无' }}）
                </div>
                <div v-for="(posGroup, index) in folderInfo.positionGroups" :key="index" style="display: flex; gap: 8px; margin-bottom: 8px; align-items: center;">
                  <el-select v-model="posGroup.parentId" placeholder="父级岗位" size="small" style="flex: 1; min-width: 150px;" @change="() => handleFolderPositionParentChange(index)">
                    <el-option v-for="cat in parentPositions" :key="cat.id" :label="cat.name" :value="cat.id" />
                  </el-select>
                  <el-select v-model="posGroup.childIds" placeholder="子级岗位（可多选）" multiple size="small" style="flex: 2; min-width: 250px;">
                    <el-option v-for="cat in getFolderChildPositions(posGroup.parentId)" :key="cat.id" :label="cat.name" :value="cat.id" />
                  </el-select>
                  <el-button type="danger" size="small" @click="removeFolderPositionGroup(index)" :disabled="folderInfo.positionGroups.length === 1">
                    <el-icon><Delete /></el-icon>
                  </el-button>
                </div>
                <el-button type="primary" size="small" @click="addFolderPositionGroup">
                  <el-icon><Plus /></el-icon>
                  添加岗位组
                </el-button>
                <div v-if="computedFolderTags" style="margin-top: 8px; padding: 8px; background: #f5f7fa; border-radius: 4px; font-size: 12px;">
                  <span style="color: #666;">预览标签：</span>
                  <el-tag v-for="(tag, idx) in computedFolderTags.split('+')" :key="idx" size="small" style="margin-left: 4px;">{{ tag }}</el-tag>
                </div>
              </div>
            </div>
            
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
              <el-button size="small" type="primary" @click="startFolderUpload" :loading="folderUploading" :disabled="folderUploading">
                {{ folderUploading ? `处理中 (${uploadProgress}/${detectedVideos.length})` : '开始处理' }}
              </el-button>
            </div>
            <div class="video-list">
              <div v-for="(video, index) in detectedVideos" :key="index" class="video-item">
                <span class="ep-num">第{{ index + 1 }}集</span>
                <span class="file-name">{{ video.name }}</span>
                <el-tag v-if="video.processed" type="success" size="small">已处理</el-tag>
                <el-tag v-else-if="video.processing" type="warning" size="small">处理中...</el-tag>
                <el-tag v-else type="info" size="small">待处理</el-tag>
              </div>
            </div>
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
                <el-select v-model="batchCourseCategoryId" placeholder="统一课程分类" size="small" style="width: 150px" @change="applyBatchCourseCategory">
                  <el-option v-for="cat in courseCategories" :key="cat.id" :label="cat.name" :value="cat.id" />
                </el-select>
                <el-select v-model="batchPositionParentId" placeholder="统一父级岗位" size="small" style="width: 150px" @change="applyBatchPositionParent">
                  <el-option v-for="cat in parentPositions" :key="cat.id" :label="cat.name" :value="cat.id" />
                </el-select>
                <el-select v-model="batchPositionChildId" placeholder="统一子级岗位" size="small" style="width: 150px" @change="applyBatchPositionChild">
                  <el-option v-for="cat in getChildPositions(batchPositionParentId)" :key="cat.id" :label="cat.name" :value="cat.id" />
                </el-select>
                <el-button size="small" type="primary" @click="startBatchFolderUpload" :loading="batchFolderUploading" :disabled="batchFolderUploading || !canStartBatchUpload">
                  {{ batchFolderUploading ? `处理中 (${batchFolderProgress}/${selectedFolderCount})` : '开始批量处理' }}
                </el-button>
              </div>
            </div>
            <div class="folder-list">
              <div v-for="(folder, index) in batchFolders" :key="index" class="folder-item">
                <el-checkbox v-model="folder.selected" :disabled="folder.status !== 'pending'" />
                <span class="folder-name" :title="folder.name">{{ folder.title }}</span>
                <span class="video-count">{{ folder.videos.length }} 个视频</span>
                <el-tag v-if="folder.positionTags" type="warning" size="small">{{ folder.positionTags }}</el-tag>
                <el-select v-model="folder.courseCategoryId" placeholder="课程分类" size="small" style="width: 120px" :disabled="folder.status !== 'pending'">
                  <el-option v-for="cat in courseCategories" :key="cat.id" :label="cat.name" :value="cat.id" />
                </el-select>
                <el-button size="small" @click="openPositionDialog(folder)" :disabled="folder.status !== 'pending'">
                  编辑岗位
                </el-button>
                <el-tag v-if="folder.status === 'success'" type="success" size="small">已处理</el-tag>
                <el-tag v-else-if="folder.status === 'processing'" type="warning" size="small">
                  处理中 ({{ folder.processedCount }}/{{ folder.videos.length }})
                </el-tag>
                <el-tag v-else-if="folder.status === 'error'" type="danger" size="small">失败</el-tag>
                <el-tag v-else-if="!folder.courseCategoryId && !folder.positionTags" type="danger" size="small">未选分类/岗位</el-tag>
                <el-tag v-else type="info" size="small">待处理</el-tag>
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
          <p class="path-tip">输入服务器本地的视频文件夹路径，系统将使用路径引用（不复制文件），适合大文件批量导入</p>
          
          <!-- 扫描结果 -->
          <div class="batch-folders" v-if="localFolders.length > 0">
            <div class="batch-header">
              <span>识别到 {{ localFolders.length }} 个视频文件夹</span>
              <div class="batch-actions">
                <el-select v-model="localBatchCourseCategoryId" placeholder="统一课程分类" size="small" style="width: 150px" @change="applyLocalBatchCourseCategory">
                  <el-option v-for="cat in courseCategories" :key="cat.id" :label="cat.name" :value="cat.id" />
                </el-select>
                <el-select v-model="localBatchPositionParentId" placeholder="统一父级岗位" size="small" style="width: 150px" @change="applyLocalBatchPositionParent">
                  <el-option v-for="cat in parentPositions" :key="cat.id" :label="cat.name" :value="cat.id" />
                </el-select>
                <el-select v-model="localBatchPositionChildId" placeholder="统一子级岗位" size="small" style="width: 150px" @change="applyLocalBatchPositionChild">
                  <el-option v-for="cat in getChildPositions(localBatchPositionParentId)" :key="cat.id" :label="cat.name" :value="cat.id" />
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
                <el-select v-model="folder.courseCategoryId" placeholder="课程分类" size="small" style="width: 120px" :disabled="folder.status !== 'pending'">
                  <el-option v-for="cat in courseCategories" :key="cat.id" :label="cat.name" :value="cat.id" />
                </el-select>
                <el-button size="small" @click="openPositionDialog(folder)" :disabled="folder.status !== 'pending'">
                  编辑岗位
                </el-button>
                <el-tag v-if="folder.status === 'success'" type="success" size="small">已导入</el-tag>
                <el-tag v-else-if="folder.status === 'importing'" type="warning" size="small">导入中</el-tag>
                <el-tag v-else-if="folder.status === 'error'" type="danger" size="small">失败</el-tag>
                <el-tag v-else-if="!folder.courseCategoryId && !folder.positionTags" type="danger" size="small">未选分类/岗位</el-tag>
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

    <!-- 岗位编辑弹窗 -->
    <el-dialog v-model="positionDialogVisible" title="编辑岗位标签" width="600px">
      <div style="margin-bottom: 12px; color: #666; font-size: 13px;">
        可以选择多个父岗位，每个父岗位下可以选择多个子岗位
      </div>
      <div v-for="(posGroup, index) in currentFolderPositionGroups" :key="index" style="display: flex; gap: 8px; margin-bottom: 12px; align-items: center;">
        <el-select v-model="posGroup.parentId" placeholder="选择父级岗位" clearable style="flex: 1; min-width: 150px;" @change="() => handleDialogPositionParentChange(index)">
          <el-option v-for="cat in parentPositions" :key="cat.id" :label="cat.name" :value="cat.id" />
        </el-select>
        <el-select v-model="posGroup.childIds" placeholder="选择子级岗位（可多选）" multiple clearable style="flex: 2; min-width: 250px;">
          <el-option v-for="cat in getChildPositions(posGroup.parentId)" :key="cat.id" :label="cat.name" :value="cat.id" />
        </el-select>
        <el-button type="danger" size="small" @click="removeDialogPositionGroup(index)" :disabled="currentFolderPositionGroups.length === 1">
          <el-icon><Delete /></el-icon>
        </el-button>
      </div>
      <el-button type="primary" size="small" @click="addDialogPositionGroup">
        <el-icon><Plus /></el-icon>
        添加岗位组
      </el-button>
      <div v-if="computedDialogTags" style="margin-top: 16px; padding: 12px; background: #f5f7fa; border-radius: 4px; font-size: 13px;">
        <span style="color: #666;">预览标签：</span>
        <el-tag v-for="(tag, idx) in computedDialogTags.split('+')" :key="idx" size="small" style="margin-left: 4px;">{{ tag }}</el-tag>
      </div>
      <template #footer>
        <el-button @click="positionDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="savePositionDialog">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { Delete, Plus, FolderOpened, Search } from '@element-plus/icons-vue'
import { getCategoryList, uploadFile, scanLocalFolder as scanLocalFolderApi, importLocalVideo, getServerConfig } from '@/api'

const router = useRouter()
const formRef = ref()
const folderInput = ref()
const batchFolderInput = ref()
const categories = ref([])
const courseCategories = ref([])
const parentPositions = ref([])
const uploadMode = ref('local')
const serverUploadPath = ref('')

// 单文件夹模式
const detectedVideos = ref([])
const folderUploading = ref(false)
const uploadProgress = ref(0)
const folderInfo = reactive({
  title: '',
  categoryId: null,
  categoryName: '',
  positionTags: [],
  positionGroups: [{ parentId: null, childIds: [] }], // 新增：支持多岗位组
  hasCover: false,
  hasCourseIntro: false,
  hasTeacherIntro: false,
  hasCourseOutline: false,
  hasPPT: false,
  coverFile: null,
  pptFile: null,
  courseIntro: '',
  teacherIntro: '',
  teacherName: '',
  courseOutline: ''
})

// 计算单个文件夹的最终 tags
const computedFolderTags = computed(() => {
  const allTags = []
  folderInfo.positionGroups.forEach(group => {
    if (group.parentId) {
      const parent = parentPositions.value.find(c => c.id === group.parentId)
      if (parent) {
        if (group.childIds && group.childIds.length > 0) {
          group.childIds.forEach(childId => {
            const child = categories.value.find(c => c.id === childId)
            if (child) {
              allTags.push(child.name)
            }
          })
        } else {
          allTags.push(parent.name)
        }
      }
    }
  })
  return allTags.join('+')
})

// 批量文件夹模式
const batchFolders = ref([])
const batchCourseCategoryId = ref(null)
const batchPositionParentId = ref(null)
const batchPositionChildId = ref(null)
const batchFolderUploading = ref(false)
const batchFolderProgress = ref(0)

// 本地路径导入模式
const localFolderPath = ref('')
const localFolders = ref([])
const localBatchCourseCategoryId = ref(null)
const localBatchPositionParentId = ref(null)
const localBatchPositionChildId = ref(null)
const localImporting = ref(false)
const localImportProgress = ref(0)
const scanning = ref(false)

// 岗位编辑弹窗相关
const positionDialogVisible = ref(false)
const currentEditingFolder = ref(null)
const currentFolderPositionGroups = ref([{ parentId: null, childIds: [] }])

// 计算弹窗中的 tags
const computedDialogTags = computed(() => {
  const allTags = []
  currentFolderPositionGroups.value.forEach(group => {
    if (group.parentId) {
      const parent = parentPositions.value.find(c => c.id === group.parentId)
      if (parent) {
        if (group.childIds && group.childIds.length > 0) {
          group.childIds.forEach(childId => {
            const child = categories.value.find(c => c.id === childId)
            if (child) {
              allTags.push(child.name)
            }
          })
        } else {
          allTags.push(parent.name)
        }
      }
    }
  })
  return allTags.join('+')
})

const localSelectedCount = computed(() => localFolders.value.filter(f => f.selected).length)
const localSelectedVideoCount = computed(() => localFolders.value.filter(f => f.selected).reduce((sum, f) => sum + f.videoCount, 0))
const localUncategorizedCount = computed(() => localFolders.value.filter(f => f.selected && !f.courseCategoryId && !f.positionTags).length)
const canStartLocalImport = computed(() => localSelectedCount.value > 0) // 放宽条件：不再要求必须有分类

const selectedFolderCount = computed(() => batchFolders.value.filter(f => f.selected).length)
const selectedVideoCount = computed(() => batchFolders.value.filter(f => f.selected).reduce((sum, f) => sum + f.videos.length, 0))
const uncategorizedCount = computed(() => batchFolders.value.filter(f => f.selected && !f.courseCategoryId && !f.positionTags).length)
const canStartBatchUpload = computed(() => selectedFolderCount.value > 0) // 放宽条件：不再要求必须有分类

const form = reactive({})

const ensureCategoriesLoaded = async () => {
  if (categories.value.length > 0) return
  categories.value = await getCategoryList()
  courseCategories.value = categories.value.filter(c => c.id != null && c.id < 100)
  parentPositions.value = categories.value.filter(c => c.id != null && c.id >= 100 && (c.parentId == null || c.parentId === 0))
}

onMounted(async () => {
  try {
    categories.value = await getCategoryList()
    courseCategories.value = categories.value.filter(c => c.id != null && c.id < 100)
    parentPositions.value = categories.value.filter(c => c.id != null && c.id >= 100 && (c.parentId == null || c.parentId === 0))
    // 获取服务器配置
    const config = await getServerConfig()
    serverUploadPath.value = config.uploadPath
  } catch (e) {
    console.error('获取配置失败', e)
    // 不影响页面渲染，使用默认路径回退
    serverUploadPath.value = serverUploadPath.value || 'D:/upload'
  }
})

watch(uploadMode, () => {
  detectedVideos.value = []
  batchFolders.value = []
  localFolders.value = []
  localFolderPath.value = ''
  batchCourseCategoryId.value = null
  batchPositionParentId.value = null
  batchPositionChildId.value = null
  localBatchCourseCategoryId.value = null
  localBatchPositionParentId.value = null
  localBatchPositionChildId.value = null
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

const normalizeTagNameForMatch = (name) => {
  if (!name) return ''
  return name
    .replace(/（[^）]*）/g, '')
    .replace(/\([^)]*\)/g, '')
    .replace(/\[[^\]]*\]/g, '')
    .replace(/[\s]+/g, '')
    .trim()
}

const findBestTagMatch = (tagName, candidates) => {
  const rawTag = (tagName || '').trim()
  const normalizedTag = normalizeTagNameForMatch(tagName)
  if (!rawTag && !normalizedTag) return null
  
  // 1. 精确匹配原始名称
  const rawExact = rawTag ? candidates.find(c => (c.name || '').trim() === rawTag) : null
  if (rawExact) return rawExact
  
  // 2. 精确匹配规范化后的名称
  const exact = candidates.find(c => normalizeTagNameForMatch(c.name) === normalizedTag)
  if (exact) return exact
  
  // 3. 部分匹配 - 选择最相似的
  const partial = candidates.filter(c => {
    const candidateName = normalizeTagNameForMatch(c.name)
    return candidateName.includes(normalizedTag) || normalizedTag.includes(candidateName)
  })
  
  if (partial.length === 1) return partial[0]
  
  // 如果有多个部分匹配，选择最长匹配的（更精确）
  if (partial.length > 1) {
    // 优先选择完全包含 normalizedTag 的
    const fullContains = partial.filter(c => normalizeTagNameForMatch(c.name).includes(normalizedTag))
    if (fullContains.length === 1) return fullContains[0]
    
    // 如果还有多个，选择名称最短的（最接近）
    return partial.reduce((best, current) => {
      const bestLen = normalizeTagNameForMatch(best.name).length
      const currentLen = normalizeTagNameForMatch(current.name).length
      return currentLen < bestLen ? current : best
    })
  }
  
  return null
}

const getChildPositions = (parentId) => {
  if (!parentId) return []
  return categories.value.filter(c => c.parentId === parentId)
}

// 获取单个文件夹的子岗位
const getFolderChildPositions = (parentId) => {
  if (!parentId) return []
  return categories.value.filter(c => c.parentId === parentId)
}

// 添加岗位组（单个文件夹）
const addFolderPositionGroup = () => {
  folderInfo.positionGroups.push({ parentId: null, childIds: [] })
}

// 删除岗位组（单个文件夹）
const removeFolderPositionGroup = (index) => {
  if (folderInfo.positionGroups.length > 1) {
    folderInfo.positionGroups.splice(index, 1)
  }
}

// 父岗位变化时清空子岗位（单个文件夹）
const handleFolderPositionParentChange = (index) => {
  folderInfo.positionGroups[index].childIds = []
}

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
  await ensureCategoriesLoaded()
  const files = Array.from(e.target.files)
  const videos = files.filter(f => videoExts.test(f.name)).sort(naturalSort).map(f => ({
    file: f, name: f.name, processed: false, processing: false, url: ''
  }))
  if (videos.length === 0) { ElMessage.warning('未找到视频文件'); return }
  detectedVideos.value = videos
  
  // 获取文件夹名称并自动匹配分类
  const folderName = files[0].webkitRelativePath.split('/')[0]
  const { categoryId, title, positionTags } = autoMatchCategory(folderName)
  
  folderInfo.title = title
  folderInfo.categoryId = categoryId
  
  if (categoryId) {
    const matchedCat = categories.value.find(c => c.id === categoryId)
    if (matchedCat) {
      folderInfo.categoryName = matchedCat.name
    } else {
      folderInfo.categoryName = ''
    }
  } else {
    folderInfo.categoryName = ''
  }
  
  folderInfo.positionTags = positionTags ? positionTags.split('+') : []
  
  // 初始化 positionGroups：将自动识别的岗位转换为岗位组
  if (positionTags) {
    const tagParts = positionTags.split('+').map(t => t.trim()).filter(Boolean)
    const groupedByParent = new Map()
    
    tagParts.forEach(tagName => {
      // 先尝试作为子岗位查找（精确/唯一部分匹配）
      const asChild = findBestTagMatch(tagName, categories.value.filter(c => c.id >= 100 && c.parentId))
      if (asChild && asChild.parentId) {
        if (!groupedByParent.has(asChild.parentId)) {
          groupedByParent.set(asChild.parentId, [])
        }
        groupedByParent.get(asChild.parentId).push(asChild.id)
      } else {
        // 作为父岗位查找
        const asParent = findBestTagMatch(tagName, parentPositions.value)
        if (asParent) {
          if (!groupedByParent.has(asParent.id)) {
            groupedByParent.set(asParent.id, [])
          }
        }
      }
    })
    
    // 转换为 positionGroups 格式
    folderInfo.positionGroups = []
    groupedByParent.forEach((childIds, parentId) => {
      folderInfo.positionGroups.push({ parentId, childIds })
    })
    
    // 如果没有解析出任何岗位组，至少保留一个空组
    if (folderInfo.positionGroups.length === 0) {
      folderInfo.positionGroups = [{ parentId: null, childIds: [] }]
    }
  } else {
    folderInfo.positionGroups = [{ parentId: null, childIds: [] }]
  }
  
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

// 单文件夹处理（上传后转为路径引用）
const startFolderUpload = async () => {
  // 使用计算出的 tags
  const finalTags = computedFolderTags.value || null
  
  // 放宽条件：允许没有分类和岗位标签的情况
  // if (!folderInfo.categoryId && !finalTags) {
  //   ElMessage.error('请至少选择课程分类或岗位标签')
  //   return
  // }
  
  folderUploading.value = true
  uploadProgress.value = 0
  
  try {
    // 先上传所有文件到临时目录
    const uploadedFiles = []
    
    // 上传封面
    let coverPath = null
    if (folderInfo.coverFile) {
      const coverUrl = await uploadFile(folderInfo.coverFile, 'image')
      // 将上传的文件路径转换为本地路径（用于后续的路径引用）
      coverPath = convertUploadUrlToLocalPath(coverUrl)
      uploadedFiles.push(coverPath)
    }
    
    // 上传PPT
    let pptPath = null
    if (folderInfo.pptFile) {
      const pptUrl = await uploadFile(folderInfo.pptFile, 'document')
      pptPath = convertUploadUrlToLocalPath(pptUrl)
      uploadedFiles.push(pptPath)
    }
    
    // 上传所有视频
    const videoPaths = []
    for (let i = 0; i < detectedVideos.value.length; i++) {
      const video = detectedVideos.value[i]
      if (video.processed) { uploadProgress.value++; continue }
      video.processing = true
      try {
        const videoUrl = await uploadFile(video.file, 'video')
        const videoPath = convertUploadUrlToLocalPath(videoUrl)
        videoPaths.push({ name: video.name, path: videoPath })
        uploadedFiles.push(videoPath)
        video.processed = true
        uploadProgress.value++
      } catch (e) {
        ElMessage.error(`第${i + 1}集处理失败`)
        video.processing = false
        folderUploading.value = false
        return
      }
      video.processing = false
    }
    
    // 使用本地路径导入API，使用计算出的 tags
    await importLocalVideo({
      title: folderInfo.title,
      categoryId: folderInfo.categoryId,
      coverPath: coverPath,
      pptPath: pptPath,
      courseIntroPath: null,
      teacherIntroPath: null,
      courseOutlinePath: null,
      positionTags: finalTags,
      videos: videoPaths
    })
    
    ElMessage.success('处理成功，已使用路径引用')
    router.push('/video')
  } catch (e) {
    ElMessage.error('处理失败: ' + (e.msg || e.message))
  } finally {
    folderUploading.value = false
  }
}

// 批量文件夹选择
const handleBatchFolderSelect = async (e) => {
  await ensureCategoriesLoaded()
  const files = Array.from(e.target.files)
  const folderMap = new Map()
  
  files.forEach(file => {
    const pathParts = file.webkitRelativePath.split('/')
    if (pathParts.length >= 2) {
      const subFolder = pathParts[1]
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
      
      if (videoExts.test(file.name)) {
        folderData.videos.push(file)
      }
      const pptExts = /\.(ppt|pptx|pdf)$/i
      if (pptExts.test(file.name)) {
        const fileName = file.name.toLowerCase()
        if (fileName.includes('ppt') || fileName.includes('课件') || fileName.includes('讲义')) {
          folderData.pptFile = file
        } else if (!folderData.pptFile) {
          folderData.pptFile = file
        }
      }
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
  
  // 转换为数组并排序，自动匹配分类
  const folders = await Promise.all(
    Array.from(folderMap.entries())
      .filter(([name, data]) => data.videos.length > 0)
      .sort((a, b) => naturalSort({ name: a[0] }, { name: b[0] }))
      .map(async ([name, data]) => {
        const { categoryId, title, positionTags, positionParentId, positionChildId } = autoMatchCategory(name)
        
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
          processedCount: 0,
          courseCategoryId: categoryId,
          positionTags,
          positionParentId: positionParentId || null,
          positionChildId: positionChildId || null,
          positionGroups: [] // 新增：支持多岗位组
        }
      })
  )
  
  if (folders.length === 0) {
    ElMessage.warning('未找到包含视频的子文件夹')
    return
  }
  
  batchFolders.value = folders
  const totalVideos = folders.reduce((sum, f) => sum + f.videos.length, 0)
  const autoMatchedCount = folders.filter(f => f.courseCategoryId).length
  ElMessage.success(`识别到 ${folders.length} 个视频文件夹，共 ${totalVideos} 个视频，自动匹配分类 ${autoMatchedCount} 个`)
}

// 统一设置分类
const applyBatchCategory = (categoryId) => {
  batchFolders.value.forEach(f => {
    if (f.status === 'pending') f.courseCategoryId = categoryId
  })
}

const applyBatchCourseCategory = (categoryId) => {
  applyBatchCategory(categoryId)
}

const applyBatchPositionParent = (parentId) => {
  batchFolders.value.forEach(f => {
    if (f.status !== 'pending') return
    // 更新为使用 positionGroups
    f.positionGroups = [{ parentId, childIds: [] }]
    f.positionTags = parentId ? (parentPositions.value.find(c => c.id === parentId)?.name || null) : null
  })
}

const applyBatchPositionChild = (childId) => {
  if (!batchPositionParentId.value) {
    ElMessage.warning('请先选择父级岗位')
    return
  }
  batchFolders.value.forEach(f => {
    if (f.status !== 'pending') return
    // 更新为使用 positionGroups
    f.positionGroups = [{ parentId: batchPositionParentId.value, childIds: [childId] }]
    const child = categories.value.find(c => c.id === childId)
    f.positionTags = child ? child.name : null
  })
}

// 批量文件夹处理
const startBatchFolderUpload = async () => {
  const selectedFolders = batchFolders.value.filter(f => f.selected && f.status === 'pending') // 放宽条件：不再要求必须有分类或岗位
  if (selectedFolders.length === 0) {
    ElMessage.warning('请选择要处理的文件夹')
    return
  }
  
  batchFolderUploading.value = true
  batchFolderProgress.value = 0
  
  const importPromises = selectedFolders.map(async folder => {
    folder.status = 'processing'
    folder.processedCount = 0
    
    try {
      // 上传该文件夹的所有视频
      const videoPaths = []
      await Promise.all(folder.videos.map(async video => {
        try {
          const videoUrl = await uploadFile(video.file, 'video')
          const videoPath = convertUploadUrlToLocalPath(videoUrl)
          videoPaths.push({ name: video.name, path: videoPath })
          folder.processedCount++
        } catch (e) {
          console.error(`视频处理失败: ${video.name}`, e)
          throw new Error(`视频 ${video.name} 处理失败`)
        }
      }))
      
      // 处理PPT
      let pptPath = null
      if (folder.pptFile) {
        try {
          const pptUrl = await uploadFile(folder.pptFile, 'document')
          pptPath = convertUploadUrlToLocalPath(pptUrl)
        } catch (e) {
          console.error('PPT处理失败', e)
        }
      }
      
      // 使用本地路径导入API
      await importLocalVideo({
        title: folder.title,
        categoryId: folder.courseCategoryId,
        coverPath: null,
        pptPath: pptPath,
        courseIntroPath: null,
        teacherIntroPath: null,
        courseOutlinePath: null,
        positionTags: folder.positionTags || null,
        videos: videoPaths
      })
      
      folder.status = 'success'
      batchFolderProgress.value++
    } catch (e) {
      folder.status = 'error'
      console.error(`${folder.name} 处理失败:`, e)
    }
  })
  
  await Promise.allSettled(importPromises)
  
  batchFolderUploading.value = false
  if (batchFolderProgress.value > 0) {
    ElMessage.success(`批量处理完成，成功 ${batchFolderProgress.value} 个`)
  }
}

// 将上传URL转换为本地路径（用于路径引用）
const convertUploadUrlToLocalPath = (uploadUrl) => {
  // uploadUrl 格式: /upload/video/xxxxx.mp4
  // 需要转换为服务器本地路径
  // 这里需要根据你的服务器配置调整路径
  const relativePath = uploadUrl.replace('/upload/', '')
  return `${getServerUploadPath()}/${relativePath}`
}

// 获取服务器上传路径（需要与后端配置一致）
const getServerUploadPath = () => {
  return serverUploadPath.value || 'D:/upload' // 回退到默认路径
}

// 根据文件夹名称自动匹配分类
const autoMatchCategory = (folderName) => {
  const normalizeTags = (s) => {
    if (!s) return null
    return s
      .replace(/[\s]+/g, '')
      .replace(/[＋]/g, '+')
      .replace(/[|｜]/g, '+')
      .replace(/[，、,]/g, '+')
      .replace(/\++/g, '+')
      .replace(/^\+|\+$/g, '')
  }

  const cleanedFolderName = (folderName || '')
    .trim()
    .replace(/[\s]+/g, ' ')
    .replace(/[（(\[]\s*\d+\s*集\s*[）)\]]\s*$/u, '')

  // 格式1：岗位1+岗位2+岗位3_标题（包含下划线和加号）
  if (cleanedFolderName.includes('_') && cleanedFolderName.includes('+')) {
    const parts = cleanedFolderName.split('_')
    if (parts.length === 2 && parts[0].includes('+')) {
      // 第一部分包含多个岗位，第二部分是标题
      const positionTags = normalizeTags(parts[0])
      const title = parts[1]
      
      // 尝试识别第一个岗位的父子关系
      const tagParts = parts[0].split('+').map(p => p.trim()).filter(Boolean)
      let positionParentId = null
      let positionChildId = null
      
      if (tagParts.length > 0) {
        const firstTag = tagParts[0]
        const firstAsParent = findBestTagMatch(firstTag, categories.value.filter(c => c.id >= 100 && (c.parentId == null || c.parentId === 0)))
        if (firstAsParent) {
          positionParentId = firstAsParent.id
        } else {
          const firstAsChild = findBestTagMatch(firstTag, categories.value.filter(c => c.id >= 100 && c.parentId != null && c.parentId !== 0))
          if (firstAsChild) {
            positionChildId = firstAsChild.id
            positionParentId = firstAsChild.parentId
          }
        }
      }
      
      return {
        categoryId: null,
        title,
        positionTags,
        positionParentId,
        positionChildId
      }
    }
  }

  // 格式2：岗位1+岗位2+标题（不包含下划线，只有加号）
  if (!cleanedFolderName.includes('_') && cleanedFolderName.includes('+')) {
    const plusParts = cleanedFolderName.split('+').map(p => p.trim()).filter(Boolean)
    if (plusParts.length >= 2) {
      const title = plusParts[plusParts.length - 1]
      const tagParts = plusParts.slice(0, -1)
      const positionTags = normalizeTags(tagParts.join('+'))
      let positionParentId = null
      let positionChildId = null

      const firstTag = tagParts[0]
      const firstAsParent = findBestTagMatch(firstTag, categories.value.filter(c => c.id >= 100 && (c.parentId == null || c.parentId === 0)))
      if (firstAsParent) {
        positionParentId = firstAsParent.id
      } else {
        const firstAsChild = findBestTagMatch(firstTag, categories.value.filter(c => c.id >= 100 && c.parentId != null && c.parentId !== 0))
        if (firstAsChild) {
          positionChildId = firstAsChild.id
          positionParentId = firstAsChild.parentId
        }
      }

      return {
        categoryId: null,
        title,
        positionTags,
        positionParentId,
        positionChildId
      }
    }
  }

  const parts = cleanedFolderName.split('_')
  
  if (parts.length === 1) {
    return { categoryId: null, title: cleanedFolderName, positionTags: null, positionParentId: null, positionChildId: null }
  }
  
  let positionTags = null
  let categoryName = null
  let title = cleanedFolderName
  let positionParentId = null
  let positionChildId = null

  const firstPartAsParentPosition = findBestTagMatch(parts[0], categories.value.filter(c => c.id >= 100 && (c.parentId == null || c.parentId === 0)))
  if (firstPartAsParentPosition && parts.length >= 3) {
    positionParentId = firstPartAsParentPosition.id
    positionTags = normalizeTags(parts[1])
    title = parts.slice(2).join('_')

    const firstChildName = (positionTags || '').split('+').filter(Boolean)[0]
    if (firstChildName) {
      const matchedChild = findBestTagMatch(firstChildName, categories.value.filter(c => c.id >= 100 && c.parentId === positionParentId))
      if (matchedChild) {
        positionChildId = matchedChild.id
      }
    }
  }

  if (!categoryName && !positionParentId && parts.length === 2) {
    const firstPartAsChildPosition = findBestTagMatch(parts[0], categories.value.filter(c => c.id >= 100 && c.parentId != null && c.parentId !== 0))
    if (firstPartAsChildPosition) {
      positionParentId = firstPartAsChildPosition.parentId
      positionChildId = firstPartAsChildPosition.id
      positionTags = normalizeTags(firstPartAsChildPosition.name)
      title = parts[1]
    }
  }

  const firstPartAsNormalCategory = categories.value.find(c => c.id < 100 && c.name === parts[0])
  if (!positionParentId && firstPartAsNormalCategory && parts.length >= 3) {
    categoryName = parts[0]
    positionTags = normalizeTags(parts[1])
    title = parts.slice(2).join('_')
  }
  
  if (!categoryName && parts[0] === '基础岗位' && parts.length >= 3) {
    const secondPart = parts[1]
    title = parts.slice(2).join('_')
    
    const allCategories = categories.value.filter(c => c.id < 100).map(c => c.name)
    let foundCategory = null
    
    for (const cat of allCategories) {
      if (secondPart.includes(cat)) {
        foundCategory = cat
        categoryName = cat
        positionTags = normalizeTags(secondPart.replace(cat, ''))
        break
      }
    }
    
    if (!foundCategory) {
      positionTags = normalizeTags(secondPart)
    }
  } else if (!categoryName && parts.length >= 3) {
    // 优先检查第一部分是否是课程分类（id < 100）
    const firstPartAsNormalCat = categories.value.find(c => c.id < 100 && c.name === parts[0])
    
    if (firstPartAsNormalCat) {
      // 第一部分是课程分类，第二部分是岗位标签
      categoryName = parts[0]
      positionTags = normalizeTags(parts[1])
      title = parts.slice(2).join('_')
    } else {
      // 第一部分不是课程分类，检查是否是岗位
      const secondPartAsPosition = categories.value.find(c => c.id >= 100 && c.name === parts[1])
      
      if (secondPartAsPosition) {
        const firstPartAsPosition = categories.value.find(c => c.id >= 100 && c.name === parts[0])
        
        if (firstPartAsPosition && firstPartAsPosition.id === secondPartAsPosition.parentId) {
          positionTags = normalizeTags(`${parts[0]}+${parts[1]}`)
          categoryName = parts[0]
          title = parts.slice(2).join('_')
        } else {
          positionTags = normalizeTags(parts[0])
          categoryName = parts[1]
          title = parts.slice(2).join('_')
        }
      } else {
        positionTags = normalizeTags(parts[0])
        categoryName = parts[1]
        title = parts.slice(2).join('_')
      }
    }
  } else if (!categoryName && parts.length === 2) {
    const matchedNormal = categories.value.find(c => c.id < 100 && c.name === parts[0])
    
    if (matchedNormal) {
      categoryName = parts[0]
      title = parts[1]
    } else {
      const matchedPosition = categories.value.find(c => c.id >= 100 && c.name === parts[0])
      
      if (matchedPosition) {
        // 第一部分是岗位，不设置 categoryName
        positionTags = normalizeTags(parts[0])
        title = parts[1]
      } else {
        positionTags = normalizeTags(parts[0])
        title = parts[1]
      }
    }
  }
  
  let matchedCategory = null
  if (categoryName) {
    matchedCategory = categories.value.find(c => c.name === categoryName)
  }
  
  return {
    categoryId: matchedCategory ? matchedCategory.id : null,
    title: title || cleanedFolderName,
    positionTags: positionTags,
    positionParentId,
    positionChildId
  }
}

// 本地路径导入相关函数
const scanLocalFolder = async () => {
  if (!localFolderPath.value.trim()) {
    ElMessage.warning('请输入文件夹路径')
    return
  }
  await ensureCategoriesLoaded()
  scanning.value = true
  try {
    const folders = await scanLocalFolderApi(localFolderPath.value.trim())
    localFolders.value = folders.map(f => {
      const { categoryId, title, positionTags, positionParentId, positionChildId } = autoMatchCategory(f.name)
      return {
        ...f,
        title,
        selected: true,
        status: 'pending',
        courseCategoryId: categoryId,
        positionTags,
        positionParentId: positionParentId || null,
        positionChildId: positionChildId || null,
        positionGroups: [], // 新增：支持多岗位组
        hasPPT: !!f.pptPath,
        progress: 0,
        step: ''
      }
    })
    const autoMatchedCount = localFolders.value.filter(f => f.courseCategoryId).length
    ElMessage.success(`扫描完成，识别到 ${folders.length} 个视频文件夹，自动匹配分类 ${autoMatchedCount} 个`)
  } catch (e) {
    ElMessage.error(e.msg || '扫描失败')
  } finally {
    scanning.value = false
  }
}

const applyLocalBatchCourseCategory = (categoryId) => {
  localFolders.value.forEach(f => {
    if (f.status === 'pending') f.courseCategoryId = categoryId
  })
}

const applyLocalBatchPositionParent = (parentId) => {
  localFolders.value.forEach(f => {
    if (f.status !== 'pending') return
    // 更新为使用 positionGroups
    f.positionGroups = [{ parentId, childIds: [] }]
    f.positionTags = parentId ? (parentPositions.value.find(c => c.id === parentId)?.name || null) : null
  })
}

const applyLocalBatchPositionChild = (childId) => {
  if (!localBatchPositionParentId.value) {
    ElMessage.warning('请先选择父级岗位')
    return
  }
  localFolders.value.forEach(f => {
    if (f.status !== 'pending') return
    // 更新为使用 positionGroups
    f.positionGroups = [{ parentId: localBatchPositionParentId.value, childIds: [childId] }]
    const child = categories.value.find(c => c.id === childId)
    f.positionTags = child ? child.name : null
  })
}

const getErrMsg = (e) => {
  if (e?.msg) return e.msg
  if (e?.error?.msg) return e.error.msg
  if (e?.data?.msg) return e.data.msg
  if (e?.message && typeof e.message === 'string') return e.message
  const data = e?.response?.data
  if (typeof data === 'string') return data
  if (data?.msg) return data.msg
  try { return JSON.stringify(data || e) } catch { return '未知错误' }
}

// 打开岗位编辑弹窗
const openPositionDialog = (folder) => {
  if (!folder) return
  if (categories.value.length === 0) {
    ensureCategoriesLoaded().then(() => openPositionDialog(folder))
    return
  }
  currentEditingFolder.value = folder
  
  // 初始化 positionGroups（如果不存在）
  if (!folder.positionGroups || folder.positionGroups.length === 0) {
    // 尝试从现有的 positionTags 解析
    if (folder.positionTags) {
      const tagParts = folder.positionTags.split('+').map(t => t.trim()).filter(Boolean)
      const groupedByParent = new Map()
      
      tagParts.forEach(tagName => {
        // 先尝试作为子岗位查找（精确/唯一部分匹配）
        const asChild = findBestTagMatch(tagName, categories.value.filter(c => c.id >= 100 && c.parentId))
        if (asChild && asChild.parentId) {
          if (!groupedByParent.has(asChild.parentId)) {
            groupedByParent.set(asChild.parentId, [])
          }
          groupedByParent.get(asChild.parentId).push(asChild.id)
        } else {
          // 作为父岗位查找
          const asParent = findBestTagMatch(tagName, parentPositions.value)
          if (asParent) {
            if (!groupedByParent.has(asParent.id)) {
              groupedByParent.set(asParent.id, [])
            }
          }
        }
      })
      
      // 转换为 positionGroups 格式
      folder.positionGroups = []
      groupedByParent.forEach((childIds, parentId) => {
        folder.positionGroups.push({ parentId, childIds })
      })
      
      // 如果没有解析出任何岗位组，至少保留一个空组
      if (folder.positionGroups.length === 0) {
        folder.positionGroups = [{ parentId: null, childIds: [] }]
      }
    } else {
      folder.positionGroups = [{ parentId: null, childIds: [] }]
    }
  }
  
  // 深拷贝到弹窗的编辑数组
  currentFolderPositionGroups.value = JSON.parse(JSON.stringify(folder.positionGroups))
  positionDialogVisible.value = true
}

// 添加岗位组（弹窗）
const addDialogPositionGroup = () => {
  currentFolderPositionGroups.value.push({ parentId: null, childIds: [] })
}

// 删除岗位组（弹窗）
const removeDialogPositionGroup = (index) => {
  if (currentFolderPositionGroups.value.length > 1) {
    currentFolderPositionGroups.value.splice(index, 1)
  }
}

// 父岗位变化时清空子岗位（弹窗）
const handleDialogPositionParentChange = (index) => {
  currentFolderPositionGroups.value[index].childIds = []
}

// 保存岗位编辑
const savePositionDialog = () => {
  if (currentEditingFolder.value) {
    // 保存 positionGroups
    currentEditingFolder.value.positionGroups = JSON.parse(JSON.stringify(currentFolderPositionGroups.value))
    // 更新 positionTags
    currentEditingFolder.value.positionTags = computedDialogTags.value || null
  }
  positionDialogVisible.value = false
  currentEditingFolder.value = null
}

const startLocalImport = async () => {
  const selectedFolders = localFolders.value.filter(f => f.selected && f.status === 'pending') // 放宽条件：不再要求必须有分类或岗位
  if (selectedFolders.length === 0) {
    ElMessage.warning('请选择要导入的文件夹')
    return
  }
  
  localImporting.value = true
  localImportProgress.value = 0
  
  const importPromises = selectedFolders.map(async folder => {
    folder.status = 'importing'
    folder.step = '准备导入'
    
    try {
      await importLocalVideo({
        title: folder.title,
        categoryId: folder.courseCategoryId,
        coverPath: folder.coverPath || null,
        pptPath: folder.pptPath || null,
        courseIntroPath: folder.courseIntroPath || null,
        teacherIntroPath: folder.teacherIntroPath || null,
        courseOutlinePath: folder.courseOutlinePath || null,
        positionTags: folder.positionTags || null,
        videos: folder.videos
      })
      folder.status = 'success'
      folder.step = '导入完成'
      localImportProgress.value++
    } catch (e) {
      folder.status = 'error'
      const msg = getErrMsg(e)
      folder.step = `导入失败: ${msg}`
      console.error(`${folder.title} 导入失败: ${msg}`, e)
    }
  })
  
  await Promise.allSettled(importPromises)
  
  localImporting.value = false
  if (localImportProgress.value > 0) {
    ElMessage.success(`导入完成，成功 ${localImportProgress.value} 个`)
  }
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
  .batch-actions {
    display: flex; gap: 10px; align-items: center;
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
</style>
