# PPT上传功能问题诊断和修复

## 问题现象
本地路径导入视频时，PPT文件没有显示，可能没有上传成功。

## 诊断步骤

### 1. 检查数据库字段
运行以下SQL确认video表有ppt_url字段：
```sql
SHOW COLUMNS FROM video LIKE 'ppt_url';
```

如果没有结果，运行：
```sql
ALTER TABLE video ADD COLUMN ppt_url VARCHAR(500) DEFAULT NULL COMMENT 'PPT文件URL';
```

### 2. 检查后端代码是否已编译
确认以下文件的修改已经编译到jar包中：
- `AdminController.java` - 添加了 `/api/admin/file/document` 接口
- `FileService.java` - 添加了 `uploadDocument()` 和 `copyDocumentFromLocal()` 方法
- `VideoService.java` - `upload()` 方法中有 `video.setPptUrl(dto.getPptUrl())`

**重新编译命令：**
```bash
cd shipin
mvnw.cmd clean package -DskipTests
```

### 3. 检查前端代码
确认前端已经更新：
- `shipin-admin/src/views/upload/index.vue` 
  - `scanLocalFolder` 函数中有 `hasPPT: !!f.pptPath`
  - `startLocalImport` 函数中有 `pptPath: folder.pptPath || null`

**刷新浏览器缓存：** Ctrl+F5

### 4. 检查文件上传目录
确认服务器上存在目录：
```
D:/shipin-server/upload/document/
```

如果不存在，创建该目录。

### 5. 测试上传流程

#### 测试1：检查扫描结果
1. 在本地路径导入页面输入路径
2. 点击"扫描文件夹"
3. 打开浏览器开发者工具 -> Network
4. 查看 `/api/admin/video/scan-folder` 接口返回的数据
5. 确认返回的JSON中包含 `pptPath` 字段

示例返回数据：
```json
{
  "code": 200,
  "data": [
    {
      "name": "视频文件夹名称",
      "path": "D:/videos/视频文件夹",
      "pptPath": "D:/videos/视频文件夹/课件.pptx",  // 应该有这个字段
      "coverPath": "D:/videos/视频文件夹/封面.jpg",
      "videos": [...]
    }
  ]
}
```

#### 测试2：检查导入请求
1. 选择文件夹并点击"开始导入"
2. 在Network中查看 `/api/admin/video/import-local` 请求
3. 查看Request Payload，确认包含 `pptPath` 字段

示例请求数据：
```json
{
  "title": "视频标题",
  "categoryId": 1,
  "coverPath": "D:/videos/封面.jpg",
  "pptPath": "D:/videos/课件.pptx",  // 应该有这个字段
  "videos": [...]
}
```

#### 测试3：检查数据库
导入完成后，运行SQL查询：
```sql
SELECT id, title, ppt_url, create_time
FROM video
ORDER BY create_time DESC
LIMIT 1;
```

如果 `ppt_url` 为 NULL，说明后端没有正确保存。

### 6. 查看后端日志
检查后端控制台日志，查找：
```
使用文件夹中的PPT: /upload/document/xxxxx.pptx
```

如果没有这条日志，说明：
- pptPath 参数没有传递到后端
- 或者 pptPath 为空

如果有这条日志但数据库中没有，说明：
- VideoService.upload 方法没有正确保存
- 或者后端代码没有重新编译

## 常见问题和解决方案

### 问题1：数据库没有ppt_url字段
**解决方案：** 运行 `deploy/add-ppt-field.sql`

### 问题2：后端代码没有重新编译
**解决方案：** 
1. 停止后端服务
2. 重新编译：`cd shipin && mvnw.cmd clean package -DskipTests`
3. 复制新的jar包到部署目录
4. 重启后端服务

### 问题3：前端缓存问题
**解决方案：** 按 Ctrl+F5 强制刷新浏览器

### 问题4：文件复制失败
**解决方案：** 
1. 检查PPT文件路径是否正确
2. 检查服务器是否有权限访问该路径
3. 检查 `D:/shipin-server/upload/document/` 目录是否存在且有写权限

### 问题5：PPT文件格式不支持
**解决方案：** 
确认文件扩展名是 `.ppt`、`.pptx` 或 `.pdf`

## 验证修复

修复后，按以下步骤验证：

1. **扫描文件夹**
   - 应该看到"有PPT"标签

2. **导入视频**
   - 导入成功后，在视频列表中应该能看到视频

3. **查看视频详情**
   - 在用户端打开视频详情页
   - 应该看到"查看PPT"按钮
   - 点击按钮应该能打开PPT文件

4. **数据库验证**
   ```sql
   SELECT id, title, ppt_url FROM video WHERE ppt_url IS NOT NULL;
   ```
   应该能看到刚导入的视频的ppt_url

## 完整的修复流程

1. 运行 `deploy/add-ppt-field.sql` 添加数据库字段
2. 重新编译后端代码
3. 重启后端服务
4. 刷新前端页面（Ctrl+F5）
5. 重新扫描和导入视频
6. 验证PPT功能是否正常
