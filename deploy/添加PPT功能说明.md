# 添加PPT功能说明

## 已完成的修改

### 1. 数据库修改
**文件：** `deploy/add-ppt-field.sql`

添加了 `ppt_url` 字段到 video 表：
```sql
ALTER TABLE video ADD COLUMN ppt_url VARCHAR(500) DEFAULT NULL COMMENT 'PPT文件URL' AFTER video_url;
```

### 2. 后端实体修改

**Video.java** - 已添加 pptUrl 字段：
```java
private String pptUrl;

public String getPptUrl() { return pptUrl; }
public void setPptUrl(String pptUrl) { this.pptUrl = pptUrl; }
```

**VideoVO.java** - 已添加 pptUrl 字段：
```java
private String pptUrl;

public String getPptUrl() { return pptUrl; }
public void setPptUrl(String pptUrl) { this.pptUrl = pptUrl; }
```

### 3. 前端用户端修改

**shipin-web/src/views/detail/index.vue** - 已添加查看PPT按钮：
```vue
<el-button v-if="video.pptUrl" type="success" size="large" @click="viewPPT">
  <el-icon><Document /></el-icon>
  查看PPT
</el-button>
```

添加了 viewPPT 方法：
```javascript
const viewPPT = () => {
  if (video.value.pptUrl) {
    window.open(video.value.pptUrl, '_blank')
  }
}
```

### 4. 后台管理端修改

**shipin-admin/src/views/upload/index.vue** - 已添加 pptUrl 字段到 form 对象：
```javascript
pptUrl: '',
```

## 待完成的工作

### 后台上传页面添加PPT上传控件

需要在 `shipin-admin/src/views/upload/index.vue` 的表单中添加PPT上传字段。

**建议位置：** 在封面上传字段之后

**参考代码：**
```vue
<!-- PPT文件（可选） -->
<el-form-item label="PPT文件">
  <el-upload
    :action="''"
    :http-request="uploadPPTFile"
    :show-file-list="false"
    accept=".ppt,.pptx,.pdf"
  >
    <el-button :type="form.pptUrl ? 'success' : ''">
      <el-icon><Document /></el-icon>
      {{ form.pptUrl ? '已上传PPT' : '上传PPT' }}
    </el-button>
  </el-upload>
  <span class="tip">支持 PPT、PPTX、PDF 格式</span>
  <div v-if="form.pptUrl" class="file-info">
    <span>{{ form.pptUrl }}</span>
    <el-button size="small" type="danger" @click="form.pptUrl = ''">删除</el-button>
  </div>
</el-form-item>
```

**上传方法：**
```javascript
const uploadPPTFile = async ({ file }) => {
  const loading = ElMessage.info({ message: 'PPT上传中...', duration: 0 })
  try {
    form.pptUrl = await uploadFile(file, 'document')
    loading.close()
    ElMessage.success('PPT上传成功')
  } catch (e) {
    loading.close()
    ElMessage.error('PPT上传失败')
  }
}
```

**提交时包含pptUrl：**
在 `submitForm` 方法中，确保提交数据包含 `pptUrl` 字段：
```javascript
await uploadVideo({
  title: form.title,
  description: form.description,
  categoryId: form.categoryId,
  coverUrl: form.coverUrl,
  videoUrl: !isSeries ? form.videoUrl : null,
  pptUrl: form.pptUrl || null,  // 添加这一行
  // ... 其他字段
})
```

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

### 4. 前端无需重新编译
前端修改会自动热更新（开发模式）或需要重新构建（生产模式）

## 功能说明

### 用户端
- 在视频详情页，如果视频有PPT，会显示"查看PPT"按钮
- 点击按钮会在新标签页打开PPT文件
- 支持在线预览（如果浏览器支持该格式）或下载

### 后台管理端
- 上传视频时可以选择上传PPT文件
- 支持 PPT、PPTX、PDF 格式
- PPT是可选的，不是必填项
- 可以随时删除或更换PPT

## 注意事项

1. **文件大小限制**
   - 建议PPT文件不超过50MB
   - 可以在后端配置文件中调整上传大小限制

2. **文件存储**
   - PPT文件存储在与视频相同的存储位置
   - 确保存储空间足够

3. **文件格式**
   - 推荐使用PDF格式（兼容性最好）
   - PPT/PPTX需要浏览器支持或下载后查看

4. **安全性**
   - 上传的文件会经过后端验证
   - 只允许指定格式的文件上传

## 测试清单

- [ ] 数据库字段添加成功
- [ ] 后端实体字段添加成功
- [ ] 上传视频时可以上传PPT
- [ ] 视频详情页显示"查看PPT"按钮
- [ ] 点击按钮可以打开PPT文件
- [ ] 没有PPT的视频不显示按钮
- [ ] 可以删除或更换PPT

## 相关文件

- `deploy/add-ppt-field.sql` - 数据库脚本
- `shipin/src/main/java/com/example/shipin/entity/Video.java` - 已修改
- `shipin/src/main/java/com/example/shipin/vo/VideoVO.java` - 已修改
- `shipin-web/src/views/detail/index.vue` - 已修改
- `shipin-admin/src/views/upload/index.vue` - 部分修改（需要添加上传控件）
- `deploy/添加PPT功能说明.md` - 本文档
