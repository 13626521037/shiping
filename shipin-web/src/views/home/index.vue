<template>
  <div class="home">
    <!-- 分类筛选区域 -->
    <div class="filter-section">
      <!-- 第一行：按分类 -->
      <div class="filter-row">
        <div 
          class="filter-tab" 
          :class="{ active: filterType === 'category' }"
          @click="switchFilterType('category')"
        >
          按分类
        </div>
        <div class="filter-items">
          <div 
            v-for="cat in categoryList" 
            :key="cat.id"
            class="filter-item"
            :class="{ active: filterType === 'category' && categoryId === cat.id }"
            @click="selectCategory(cat.id)"
          >
            {{ cat.name }}
          </div>
        </div>
      </div>
      
      <!-- 第二行：按岗位（一级岗位） -->
      <div class="filter-row">
        <div 
          class="filter-tab" 
          :class="{ active: filterType === 'position' }"
          @click="switchFilterType('position')"
        >
          按岗位
        </div>
        <div class="filter-items">
          <div 
            v-for="pos in positionParentList" 
            :key="pos.id"
            class="filter-item"
            :class="{ active: filterType === 'position' && selectedParentId === pos.id }"
            @click="selectParentPosition(pos.id)"
          >
            {{ pos.name }}
          </div>
        </div>
      </div>

      <!-- 第三行：二级岗位（仅按岗位模式且有子岗位时显示） -->
      <div class="filter-row children-row" v-if="filterType === 'position' && positionChildrenList.length > 0">
        <div class="filter-label"></div>
        <div class="filter-items">
          <div 
            v-for="child in positionChildrenList" 
            :key="child.id"
            class="filter-item"
            :class="{ active: selectedTag === child.name }"
            @click="selectChildPosition(child.id)"
          >
            {{ child.name }}
          </div>
        </div>
      </div>
    </div>

    <!-- 排序Tab -->
    <div class="sort-bar">
      <div 
        class="sort-item" 
        :class="{ active: orderBy === 'new' }"
        @click="selectOrder('new')"
      >
        <el-icon><Clock /></el-icon>
        最新
      </div>
      <div 
        class="sort-item" 
        :class="{ active: orderBy === 'hot' }"
        @click="selectOrder('hot')"
      >
        <el-icon><TrendCharts /></el-icon>
        最热
      </div>
      <div 
        class="sort-item" 
        :class="{ active: orderBy === 'like' }"
        @click="selectOrder('like')"
      >
        <el-icon><Pointer /></el-icon>
        最多点赞
      </div>
    </div>

    <!-- 视频列表 -->
    <div class="video-grid" v-loading="loading">
      <VideoCard v-for="video in videos" :key="video.id" :video="video" class="video-card-item" />
    </div>

    <!-- 分页 -->
    <div class="pagination" v-if="total > 0">
      <el-pagination
        v-model:current-page="pageNum"
        :page-size="pageSize"
        :total="total"
        layout="prev, pager, next"
        @current-change="loadVideos"
      />
    </div>

    <el-empty v-if="!loading && videos.length === 0" description="暂无视频" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { getVideoList, getCategories } from '@/api'
import VideoCard from '@/components/VideoCard.vue'

const loading = ref(false)
const videos = ref([])
const categories = ref([])
const categoryId = ref(null)
const selectedParentId = ref(null)
const selectedTag = ref(null) // 岗位标签筛选
const orderBy = ref('new')
const pageNum = ref(1)
const pageSize = ref(20)
const total = ref(0)
const filterType = ref('category')

// 按分类列表（id < 100，一级结构）
const categoryList = computed(() => 
  categories.value.filter(c => c.id < 100).sort((a, b) => a.sort - b.sort)
)

// 按岗位的一级列表（id >= 100 且 parent_id = 0）
const positionParentList = computed(() => 
  categories.value.filter(c => c.id >= 100 && (c.parentId === 0 || c.parentId === null))
    .sort((a, b) => a.sort - b.sort)
)

// 当前选中一级岗位下的二级岗位列表
const positionChildrenList = computed(() => {
  if (!selectedParentId.value) return []
  return categories.value.filter(c => c.parentId === selectedParentId.value)
    .sort((a, b) => a.sort - b.sort)
})

onMounted(async () => {
  categories.value = await getCategories()
  // 初始不选中任何分类，显示所有视频
  loadVideos()
})

const switchFilterType = (type) => {
  filterType.value = type
  // 切换类型时清空选择
  categoryId.value = null
  selectedParentId.value = null
  selectedTag.value = null
  pageNum.value = 1
  loadVideos()
}

// 按分类选择（点击已选中的可取消）
const selectCategory = (id) => {
  filterType.value = 'category'
  selectedParentId.value = null
  selectedTag.value = null
  // 如果点击的是已选中的，则取消选择
  if (categoryId.value === id) {
    categoryId.value = null
  } else {
    categoryId.value = id
  }
  pageNum.value = 1
  loadVideos()
}

// 按岗位选择一级岗位（点击已选中的可取消）
const selectParentPosition = (id) => {
  filterType.value = 'position'
  categoryId.value = null // 按岗位时不使用categoryId
  // 如果点击的是已选中的，则取消选择
  if (selectedParentId.value === id) {
    selectedParentId.value = null
    selectedTag.value = null
    console.log('取消选择父岗位')
  } else {
    selectedParentId.value = id
    // 选择父岗位时,不设置selectedTag,让loadVideos处理
    selectedTag.value = null
    const parent = positionParentList.value.find(p => p.id === id)
    console.log('选择父岗位:', parent?.name, '将查询所有子岗位')
  }
  pageNum.value = 1
  loadVideos()
}

// 按岗位选择二级岗位（点击已选中的可取消）
const selectChildPosition = (id) => {
  // 如果点击的是已选中的，则取消选择（回到一级岗位）
  const currentChild = positionChildrenList.value.find(c => c.id === id)
  if (selectedTag.value === currentChild?.name) {
    // 回到一级岗位，清空selectedTag让loadVideos查询所有子岗位
    selectedTag.value = null
    console.log('取消选择子岗位，回到父岗位，将查询所有子岗位')
  } else {
    // 选择二级岗位，传递子岗位名称
    selectedTag.value = currentChild ? currentChild.name : null
    console.log('选择子岗位:', currentChild?.name, 'selectedTag:', selectedTag.value)
  }
  pageNum.value = 1
  loadVideos()
}

const selectOrder = (order) => {
  orderBy.value = order
  pageNum.value = 1
  loadVideos()
}

const loadVideos = async () => {
  loading.value = true
  try {
    // 如果选择了父岗位但没有选择子岗位,需要匹配该父岗位下所有子岗位
    let tagToSearch = selectedTag.value
    
    if (filterType.value === 'position' && selectedParentId.value && !selectedTag.value) {
      // 选择了父岗位,获取所有子岗位名称,用'|'连接表示OR查询
      const childNames = positionChildrenList.value.map(c => c.name)
      if (childNames.length > 0) {
        tagToSearch = childNames.join('|') // 用|分隔,后端需要支持OR查询
      } else {
        // 如果没有子岗位，使用父岗位名称
        const parent = positionParentList.value.find(p => p.id === selectedParentId.value)
        tagToSearch = parent ? parent.name : null
      }
    }
    
    const params = {
      pageNum: pageNum.value,
      pageSize: pageSize.value,
      categoryId: categoryId.value,
      tag: tagToSearch, // 岗位标签筛选
      orderBy: orderBy.value
    }
    console.log('加载视频列表，参数:', params)
    const res = await getVideoList(params)
    console.log('视频列表结果:', res)
    videos.value = res.rows
    total.value = res.total
  } finally {
    loading.value = false
  }
}
</script>

<style lang="scss" scoped>
.home {
  .filter-section {
    background: #fff;
    border-radius: 8px;
    padding: 16px 20px;
    margin-bottom: 16px;
  }

  .filter-row {
    display: flex;
    align-items: flex-start;
    padding: 12px 0;
    border-bottom: 1px solid #f0f0f0;

    &:last-child {
      border-bottom: none;
    }

    &.children-row {
      background: #fafafa;
      margin: 0 -20px;
      padding: 12px 20px;
      border-bottom: none;
    }
  }

  .filter-tab {
    width: 70px;
    flex-shrink: 0;
    font-size: 14px;
    font-weight: 500;
    color: #666;
    padding: 6px 0;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover { color: #00a1d6; }
    &.active { color: #00a1d6; }
  }

  .filter-label {
    width: 70px;
    flex-shrink: 0;
  }

  .filter-items {
    flex: 1;
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .filter-item {
    padding: 6px 16px;
    font-size: 14px;
    color: #666;
    cursor: pointer;
    white-space: nowrap;
    transition: all 0.2s ease;
    border-radius: 4px;

    &:hover { 
      color: #00a1d6;
      background: #e6f7ff;
    }

    &.active {
      color: #fff;
      background: #00a1d6;
    }
  }

  // 子分类样式优化
  .children-row {
    .filter-item {
      background: #fff;
      border: 1px solid #e0e0e0;
      font-weight: 500;

      &:hover {
        color: #00a1d6;
        background: #e6f7ff;
        border-color: #00a1d6;
      }

      &.active {
        color: #fff;
        background: #00a1d6;
        border-color: #00a1d6;
        font-weight: 600;
      }
    }
  }

  .sort-bar {
    display: flex;
    gap: 24px;
    margin-bottom: 20px;
    padding: 0 4px;

    .sort-item {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 14px;
      color: #999;
      cursor: pointer;
      padding: 6px 0;
      border-bottom: 2px solid transparent;
      transition: all 0.2s ease;

      &:hover { color: #00a1d6; }
      &.active { color: #00a1d6; border-bottom-color: #00a1d6; }
    }
  }

  .video-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 20px;
    min-height: 200px;
    
    .video-card-item {
      animation: fadeIn 0.3s ease;
    }
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .pagination {
    margin-top: 30px;
    display: flex;
    justify-content: center;
  }
}
</style>
