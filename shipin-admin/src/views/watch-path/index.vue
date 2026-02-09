<template>
  <div class="page">
    <el-card class="card" shadow="never">
      <template #header>
        <div class="card-header">
          <span>监控导入（路径管理）</span>
          <div class="actions">
            <el-button type="danger" plain :disabled="!selectedPaths.length" @click="batchRemove">批量删除</el-button>
            <el-button type="primary" @click="openAddDialog">新增</el-button>
            <el-button type="success" @click="scanNow" :loading="scanning">立即扫描并导入</el-button>
          </div>
        </div>
      </template>

      <div class="paths">
        <el-table v-if="form.rootPaths.length" :data="pathRows" size="small" stripe border class="path-table" @selection-change="onSelectionChange">
          <el-table-column type="selection" width="44" align="center" />
          <el-table-column type="index" label="#" width="60" align="center" />
          <el-table-column prop="path" label="监控目录" min-width="560" show-overflow-tooltip />
          <el-table-column label="操作" width="140" fixed="right" align="center">
            <template #default="scope">
              <el-space :size="10">
                <el-button type="primary" plain size="small" @click="openEditDialog(scope.row.path)">编辑</el-button>
                <el-button type="danger" plain size="small" @click="removePath(scope.row.path)">删除</el-button>
              </el-space>
            </template>
          </el-table-column>
        </el-table>
        <div v-else class="empty">暂无监控目录，请点击右上角“新增”</div>

      </div>
    </el-card>

    <el-dialog v-model="addDialogVisible" :title="dialogMode === 'edit' ? '编辑监控目录' : '新增监控目录'" width="640px">
      <el-form label-width="120px" :model="addForm">
        <el-form-item label="监控目录">
          <el-input v-model="addForm.path" placeholder="例如：D:/视频（目录下每个子文件夹视为一个课程）" />
        </el-form-item>
        <el-form-item label="启用监控">
          <el-switch v-model="addForm.enabled" />
        </el-form-item>
        <el-form-item label="扫描间隔(秒)">
          <el-input-number v-model="addForm.scanIntervalSeconds" :min="5" :max="3600" />
        </el-form-item>
        <el-form-item label="稳定判定(秒)">
          <el-input-number v-model="addForm.stableSeconds" :min="10" :max="7200" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="addDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmAdd" :loading="saving">确定</el-button>
      </template>
    </el-dialog>

    <el-card class="card" shadow="never">
      <template #header>
        <div class="card-header">
          <span>最近处理记录</span>
          <div class="actions">
            <el-button type="danger" plain size="small" @click="clearLatest" :loading="clearing">一键清除</el-button>
          </div>
        </div>
      </template>

      <el-table :data="latest" size="small" stripe border style="width: 100%" v-loading="loading">
        <el-table-column prop="folderPath" label="课程文件夹" min-width="360" show-overflow-tooltip />
        <el-table-column prop="status" label="状态" width="120">
          <template #default="scope">
            <el-tag :type="statusType(scope.row.status)">{{ statusText(scope.row.status) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="videoId" label="视频ID" width="100" />
        <el-table-column prop="stableSince" label="稳定开始" width="170">
          <template #default="scope">{{ formatTime(scope.row.stableSince) }}</template>
        </el-table-column>
        <el-table-column prop="lastSeenAt" label="最后发现" width="170">
          <template #default="scope">{{ formatTime(scope.row.lastSeenAt) }}</template>
        </el-table-column>
        <el-table-column prop="lastError" label="失败原因" min-width="220" show-overflow-tooltip />
        <el-table-column label="操作" width="120" fixed="right" align="center">
          <template #default="scope">
            <el-button
              v-if="scope.row.status === 'FAILED' || scope.row.status === 'SKIPPED'"
              type="primary"
              link
              @click="retry(scope.row.folderPath)"
            >
              重试
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="table-footer">
        <div class="table-footer-left">显示 {{ latest.length }} / {{ totalCount }} 条</div>
        <div class="table-footer-right">
          <el-pagination
            v-model:current-page="latestPage"
            v-model:page-size="latestPageSize"
            :total="totalCount"
            :page-sizes="[20, 50, 100, 200]"
            layout="total, sizes, prev, pager, next, jumper"
            small
            background
            @size-change="onLatestPageSizeChange"
            @current-change="onLatestPageChange"
          />
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onBeforeUnmount, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getWatchConfig, updateWatchConfig, getWatchStatus, watchScanNow, watchRetry, watchClearState } from '@/api'

const loading = ref(false)
const saving = ref(false)
const scanning = ref(false)
const clearing = ref(false)

const addDialogVisible = ref(false)
const dialogMode = ref('add')
const editingOldPath = ref('')
const selectedPaths = ref([])
const addForm = reactive({
  path: '',
  enabled: false,
  scanIntervalSeconds: 30,
  stableSeconds: 60
})

const form = reactive({
  enabled: false,
  rootPaths: [],
  scanIntervalSeconds: 30,
  stableSeconds: 60
})

const latest = ref([])
const totalCount = ref(0)
const pollTimer = ref(null)
const latestPage = ref(1)
const latestPageSize = ref(50)

const pathRows = computed(() => (Array.isArray(form.rootPaths) ? form.rootPaths : []).map(p => ({ path: p })))

const onSelectionChange = (rows) => {
  selectedPaths.value = (Array.isArray(rows) ? rows : []).map(r => r.path).filter(Boolean)
}

const openAddDialog = () => {
  dialogMode.value = 'add'
  editingOldPath.value = ''
  addForm.path = ''
  addForm.enabled = !!form.enabled
  addForm.scanIntervalSeconds = form.scanIntervalSeconds || 30
  addForm.stableSeconds = form.stableSeconds || 60
  addDialogVisible.value = true
}

const openEditDialog = (path) => {
  dialogMode.value = 'edit'
  editingOldPath.value = (path || '').trim()
  addForm.path = (path || '').trim()
  addForm.enabled = !!form.enabled
  addForm.scanIntervalSeconds = form.scanIntervalSeconds || 30
  addForm.stableSeconds = form.stableSeconds || 60
  addDialogVisible.value = true
}

const statusType = (s) => {
  if (s === 'DONE') return 'success'
  if (s === 'PROCESSING') return 'warning'
  if (s === 'FAILED') return 'danger'
  if (s === 'SKIPPED') return 'info'
  return 'info'
}

const statusText = (s) => {
  if (s === 'DONE') return '已完成'
  if (s === 'PENDING') return '待处理'
  if (s === 'PROCESSING') return '处理中'
  if (s === 'FAILED') return '失败'
  if (s === 'SKIPPED') return '已跳过'
  return s || ''
}

const formatTime = (ts) => {
  if (!ts || ts <= 0) return ''
  const d = new Date(ts)
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
}

const loadAll = async () => {
  loading.value = true
  try {
    const st = await getWatchStatus({ page: latestPage.value, pageSize: latestPageSize.value })
    const cfg = st?.config ? st.config : await getWatchConfig()

    if (cfg) {
      const list = Array.isArray(cfg.rootPaths) ? cfg.rootPaths.filter(Boolean) : []
      const legacy = (cfg.rootPath || '').trim()
      const merged = list.length ? list : (legacy ? [legacy] : [])

      form.enabled = !!cfg.enabled
      if (merged.length > 0) {
        form.rootPaths = merged
      }
      form.scanIntervalSeconds = cfg.scanIntervalSeconds || 30
      form.stableSeconds = cfg.stableSeconds || 60
    }

    totalCount.value = Number.isFinite(st?.total) ? st.total : (Array.isArray(st?.latest) ? st.latest.length : 0)
    latest.value = Array.isArray(st?.latest) ? st.latest : []
  } catch (e) {
    ElMessage.error(e.msg || '加载失败')
  } finally {
    loading.value = false
  }
}

const refreshLatestSilent = async () => {
  try {
    const st = await getWatchStatus({ page: latestPage.value, pageSize: latestPageSize.value })
    totalCount.value = Number.isFinite(st?.total) ? st.total : totalCount.value
    latest.value = Array.isArray(st?.latest) ? st.latest : []
  } catch (e) {
    // 静默刷新不打扰用户
  }
}

const onLatestPageChange = async (p) => {
  latestPage.value = p
  await loadAll()
}

const onLatestPageSizeChange = async (ps) => {
  latestPageSize.value = ps
  latestPage.value = 1
  await loadAll()
}

const startPolling = () => {
  if (pollTimer.value) return
  pollTimer.value = setInterval(async () => {
    if (addDialogVisible.value) return
    await refreshLatestSilent()
  }, 5000)
}

const stopPolling = () => {
  if (pollTimer.value) {
    clearInterval(pollTimer.value)
    pollTimer.value = null
  }
}

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms))

const saveConfig = async () => {
  saving.value = true
  try {
    await updateWatchConfig({
      enabled: form.enabled,
      rootPaths: form.rootPaths,
      scanIntervalSeconds: form.scanIntervalSeconds,
      stableSeconds: form.stableSeconds
    })
    ElMessage.success('保存成功')
    await loadAll()
  } catch (e) {
    ElMessage.error(e.msg || '保存失败')
  } finally {
    saving.value = false
  }
}

const scanNow = async () => {
  scanning.value = true
  try {
    latestPage.value = 1
    const before = latest.value?.[0]?.lastSeenAt || 0
    await watchScanNow()
    ElMessage.success('已触发扫描')

    // 轮询一小段时间，让“立即扫描”能看到最新处理记录变化
    const start = Date.now()
    const timeoutMs = 15000
    while (Date.now() - start < timeoutMs) {
      await refreshLatestSilent()
      const after = latest.value?.[0]?.lastSeenAt || 0
      if (after && after !== before) break
      await sleep(800)
    }
  } catch (e) {
    ElMessage.error(e.msg || '触发失败')
  } finally {
    scanning.value = false
  }
}

const retry = async (path) => {
  try {
    await watchRetry(path)
    ElMessage.success('已提交重试')
    await loadAll()
  } catch (e) {
    ElMessage.error(e.msg || '重试失败')
  }
}

const clearLatest = async () => {
  try {
    await ElMessageBox.confirm('确定要清空最近处理记录吗？', '提示', {
      type: 'warning',
      confirmButtonText: '清空',
      cancelButtonText: '取消'
    })
  } catch (e) {
    return
  }

  clearing.value = true
  try {
    await watchClearState()
    ElMessage.success('已清空')
    await loadAll()
  } catch (e) {
    ElMessage.error(e.msg || '清空失败')
  } finally {
    clearing.value = false
  }
}

const confirmAdd = async () => {
  const p = (addForm.path || '').trim()
  if (!p) {
    ElMessage.warning('请输入目录路径')
    return
  }
  const oldPath = (editingOldPath.value || '').trim()
  if (dialogMode.value === 'edit') {
    if (!oldPath) {
      ElMessage.error('编辑失败：未找到原路径')
      return
    }
    if (p !== oldPath && form.rootPaths.includes(p)) {
      ElMessage.warning('该路径已存在')
      return
    }
    const idx = form.rootPaths.findIndex(x => x === oldPath)
    if (idx === -1) {
      ElMessage.error('编辑失败：未找到原路径')
      return
    }
    form.rootPaths.splice(idx, 1, p)
  } else {
    if (form.rootPaths.includes(p)) {
      ElMessage.warning('该路径已存在')
      return
    }
    form.rootPaths.push(p)
  }
  form.enabled = !!addForm.enabled
  form.scanIntervalSeconds = addForm.scanIntervalSeconds || 30
  form.stableSeconds = addForm.stableSeconds || 60

  saving.value = true
  try {
    await updateWatchConfig({
      enabled: form.enabled,
      rootPaths: form.rootPaths,
      scanIntervalSeconds: form.scanIntervalSeconds,
      stableSeconds: form.stableSeconds
    })
    ElMessage.success('保存成功')
    addDialogVisible.value = false
    editingOldPath.value = ''
    dialogMode.value = 'add'
    await loadAll()
  } catch (e) {
    if (dialogMode.value === 'edit') {
      if (oldPath) {
        const idx = form.rootPaths.findIndex(x => x === p)
        if (idx !== -1) form.rootPaths.splice(idx, 1, oldPath)
      }
    } else {
      form.rootPaths = form.rootPaths.filter(x => x !== p)
    }
    ElMessage.error(e.msg || '保存失败')
  } finally {
    saving.value = false
  }
}

const removePath = (p) => {
  form.rootPaths = form.rootPaths.filter(x => x !== p)
  saveConfig()
}

const batchRemove = async () => {
  const paths = Array.isArray(selectedPaths.value) ? selectedPaths.value.filter(Boolean) : []
  if (!paths.length) return

  try {
    await ElMessageBox.confirm(`确定要删除选中的 ${paths.length} 条监控目录吗？`, '提示', {
      type: 'warning',
      confirmButtonText: '删除',
      cancelButtonText: '取消'
    })
  } catch (e) {
    return
  }

  form.rootPaths = form.rootPaths.filter(x => !paths.includes(x))
  selectedPaths.value = []
  saveConfig()
}

onMounted(() => {
  loadAll()
  startPolling()
})

onBeforeUnmount(() => {
  stopPolling()
})
</script>

<style scoped>
.page {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.card {
  border-radius: 10px;
}
.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.actions {
  display: flex;
  gap: 8px;
}
.paths {
  width: 100%;
}
.path-table {
  margin-top: 10px;
}
.empty {
  margin-top: 8px;
  color: #909399;
}
.table-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 10px;
  color: #909399;
  font-size: 12px;
}
.table-footer-left {
  padding-left: 2px;
}
.table-footer-right {
  display: flex;
  align-items: center;
  justify-content: flex-end;
}
</style>
