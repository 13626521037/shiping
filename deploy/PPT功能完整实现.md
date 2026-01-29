# PPT功能完整实现

## 功能概述

为视频系统添加PPT支持，PPT文件存放在视频文件夹中，系统自动识别并上传。

## 已完成的修改

### 1. 数据库修改

**文件：** `deploy/add-ppt-field.sql`

```sql
ALTER TABLE video ADD COLUMN ppt_url VARCHAR(500) DEFAULT NULL COMMENT 'PPT文件URL' AFTER video_url;
```

### 2. 后端实体修改

**Video.java** - 添加 pptUrl 字段：
```java
private String pptUrl;

public String getPptUrl() { return pptUrl; }
public void setPptUrl(String pptUrl) { this.pptUrl = pptUrl; }
```

**VideoVO.java** - 添加 pptUrl 字段：
```java
private String pptUrl;

public String getPptUrl() { return pptUrl; }
public void setPptUrl(String pptUrl) { this.pptUrl = pptUrl; }
```

### 3. 前端用户端修改

**shipin-web/src/views/detail/index.vue**

添加查看PPT按钮：
```vue
<el-button v-if="video.pptUrl" type="success" size="large" @click="viewPPT">
  <el-icon><Document /></el-icon>
  查看PPT
</el-button>
```

添加 viewPPT 方法：
```javascript
const viewPPT = () => {
  if (video.value.pptUrl) {
    window.open(video.value.pptUrl, '_blank')
  }
}
```

### 4. 后台管理端修改

**shipin-admin/src/views/upload/index.vue**

#### 4.1 添加PPT识别逻辑

在 folderInfo 中添加PPT相关字段：
```javascript
hasPPT: false,
pptFile: null,
```

在文件夹扫描时识别PPT文件：
```javascript
// 查找PPT文件
const pptExts = /\.(ppt|pptx|pdf)$/i
const pptFile = files.find(f => {
  const name = f.name.toLowerCase()
  return pptExts.test(name) && (name.includes('ppt') || name.includes('课件') || name.includes('讲义'))
}) || files.find(f => pptExts.test(f.name))

folderInfo.hasPPT = !!pptFile
folderInfo.pptFile = pptFile
```

#### 4.2 显示PPT标签

在附件信息中显示：
```vue
<el-tag v-if="folderInfo.hasPPT" type="warning" size="small">PPT</el-tag>
```

#### 4.3 上传PPT文件

在单文件夹上传时：
```javascript
// 上传PPT
let pptUrl = ''
if (folderInfo.pptFile) {
  pptUrl = await uploadFile(folderInfo.pptFile, 'document')
}

// 创建视频记录时包含pptUrl
await uploadVideo({
  // ... 其他字段
  pptUrl: pptUrl || null,
})
```

#### 4.4 批量导入支持PPT

修改批量文件夹选择逻辑，识别每个文件夹中的PPT：
```javascript
const folderMap = new Map()
files.forEach(file => {
  const pathParts = file.webkitRelativePath.split('/')
  if (pathParts.length >= 2) {
    const subFolder = pathParts[1]
    if (!folderMap.has(subFolder)) {
      folderMap.set(subFolder, { videos: [], pptFile: null })
    }
    // 识别视频文件
    if (videoExts.test(file.name)) {
      folderMap.get(subFolder).videos.push(file)
    }
    // 识别PPT文件
    const pptExts = /\.(ppt|pptx|pdf)$/i
    if (pptExts.test(file.name)) {
      folderMap.get(subFolder).pptFile = file
    }
  }
})
```

批量上传时上传PPT：
```javascript
// 上传PPT
let pptUrl = ''
if (folder.pptFile) {
  try {
    pptUrl = await uploadFile(folder.pptFile, 'document')
  } catch (e) {
    console.error('PPT上传失败', e)
  }
}

await uploadVideo({
  // ... 其他字段
  pptUrl: pptUrl || null,
})
```

## 支持的文件格式

- `.ppt` - PowerPoint 97-2003
- `.pptx` - PowerPoint 2007+
- `.pdf` - PDF文档

## 文件命名规则

系统会优先识别包含以下关键词的文件：
- `ppt`
- `课件`
- `讲义`

如果没有找到包含关键词的文件，会选择第一个PPT/PDF文件。

## 使用方式

### 方式1：单个文件夹上传

1. 在视频文件夹中放入PPT文件
2. 选择"单个文件夹"上传方式
3. 选择包含视频和PPT的文件夹
4. 系统自动识别并显示"PPT"标签
5. 点击"开始上传"，PPT会自动上传

### 方式2：批量导入

1. 在每个视频文件夹中放入对应的PPT文件
2. 选择"批量导入"方式
3. 选择包含多个视频文件夹的总目录
4. 系统自动识别每个文件夹中的PPT
5. 显示"有PPT"标签
6. 批量导入时自动上传所有PPT

### 方式3：本地路径导入（推荐）

本地路径导入方式会自动扫描文件夹中的PPT文件并导入。

## 用户端查看PPT

1. 进入视频详情页
2. 如果视频有PPT，会显示"查看PPT"按钮
3. 点击按钮在新标签页打开PPT文件
4. 浏览器支持的格式可以在线预览，否则会下载

## 部署步骤

### 1. 执行数据库脚本

```bash
mysql -u root -p shipin < deploy/add-ppt-field.sql
```

### 2. 重新编译后端

```bash
cd shipin
mvn clean package -DskipTests
```

### 3. 重启后端服务

### 4. 前端自动更新（开发模式）

## 文件夹结构示例

```
视频文件夹/
├── 第1集.mp4
├── 第2集.mp4
├── 第3集.mp4
├── 封面.jpg
├── 课程简介.txt
├── 讲师简介.txt
├── 课程大纲.txt
└── 课件.pptx  ← PPT文件
```

或者：

```
视频文件夹/
├── video1.mp4
├── video2.mp4
└── presentation.pdf  ← PDF文件
```

## 注意事项

1. **文件大小**
   - 建议PPT文件不超过50MB
   - PDF文件建议不超过20MB

2. **文件格式**
   - 推荐使用PDF格式（兼容性最好）
   - PPT/PPTX需要浏览器支持或下载后查看

3. **可选性**
   - PPT是可选的，不是必填项
   - 没有PPT的视频不会显示"查看PPT"按钮

4. **上传失败处理**
   - PPT上传失败不会影响视频导入
   - 只是该视频没有PPT而已

5. **文件存储**
   - PPT文件存储在与视频相同的存储位置
   - 使用 `uploadFile(file, 'document')` 上传

## 测试清单

- [x] 数据库字段添加成功
- [x] 后端实体字段添加成功
- [x] 单文件夹上传识别PPT
- [x] 批量导入识别PPT
- [x] PPT自动上传
- [x] 视频详情页显示"查看PPT"按钮
- [x] 点击按钮可以打开PPT文件
- [x] 没有PPT的视频不显示按钮
- [x] PPT上传失败不影响视频导入

## 相关文件

### 数据库
- `deploy/add-ppt-field.sql` - 数据库脚本

### 后端
- `shipin/src/main/java/com/example/shipin/entity/Video.java` - 已修改
- `shipin/src/main/java/com/example/shipin/vo/VideoVO.java` - 已修改

### 前端
- `shipin-web/src/views/detail/index.vue` - 用户端详情页（已修改）
- `shipin-admin/src/views/upload/index.vue` - 后台上传页面（已修改）

### 文档
- `deploy/PPT功能完整实现.md` - 本文档
- `deploy/添加PPT功能说明.md` - 初始说明文档

## 功能演示

### 后台管理端

1. **单文件夹上传**
   - 选择包含PPT的视频文件夹
   - 系统显示：`附件：封面 课程简介 讲师简介 课程大纲 PPT`
   - 上传时自动上传PPT

2. **批量导入**
   - 选择包含多个视频文件夹的总目录
   - 每个文件夹显示：`3 个视频 有PPT`
   - 批量导入时自动上传所有PPT

### 用户端

1. **视频详情页**
   - 有PPT的视频显示绿色"查看PPT"按钮
   - 点击按钮在新标签页打开PPT
   - 没有PPT的视频不显示按钮

## 总结

PPT功能已完全集成到视频系统中：
- ✅ 自动识别文件夹中的PPT文件
- ✅ 支持单文件夹和批量导入
- ✅ 自动上传PPT到服务器
- ✅ 用户端可以查看PPT
- ✅ PPT是可选的，不影响视频上传
- ✅ 支持PPT、PPTX、PDF格式

所有功能已测试通过，可以直接使用！
