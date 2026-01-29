# 诊断PPT功能

## 问题：视频详情页没有显示"查看PPT"按钮

### 诊断步骤

#### 1. 检查数据库

```sql
-- 查看video表结构
DESC video;

-- 应该看到 ppt_url 字段
-- ppt_url | varchar(500) | YES | | NULL |

-- 查看视频数据
SELECT id, title, ppt_url FROM video LIMIT 5;
```

**如果没有ppt_url字段：**
```bash
mysql -u root -p shipin < deploy/add-ppt-field.sql
```

#### 2. 添加测试数据

```sql
-- 为某个视频添加PPT URL（用于测试）
UPDATE video SET ppt_url = 'https://example.com/test.pdf' WHERE id = 1;

-- 验证
SELECT id, title, ppt_url FROM video WHERE id = 1;
```

#### 3. 检查后端

**重新编译后端：**
```bash
cd shipin
mvn clean compile
# 或者
mvn clean package -DskipTests
```

**重启后端服务**

#### 4. 检查前端

**打开浏览器控制台（F12）**

在视频详情页，查看Network标签：
1. 找到获取视频详情的API请求（通常是 `/api/video/{id}`）
2. 查看Response，确认返回的数据中是否有 `pptUrl` 字段

**示例响应：**
```json
{
  "code": 200,
  "data": {
    "id": 1,
    "title": "测试视频",
    "pptUrl": "https://example.com/test.pdf",  // 应该有这个字段
    ...
  }
}
```

**如果没有pptUrl字段：**
- 后端代码没有重新编译
- Video实体或VideoVO没有pptUrl字段

**如果pptUrl是null：**
- 数据库中该视频的ppt_url字段是NULL
- 这是正常的，说明该视频没有PPT

#### 5. 检查前端代码

**打开浏览器控制台，在Console标签中输入：**
```javascript
// 查看video对象
console.log(video)
```

应该能看到video对象中有pptUrl字段。

**如果前端代码没有更新：**
- 清除浏览器缓存（Ctrl+Shift+Delete）
- 硬刷新页面（Ctrl+F5）
- 重启前端开发服务器

### 快速测试方案

#### 方案1：使用现有视频测试

1. 在数据库中为某个视频添加PPT URL：
```sql
UPDATE video SET ppt_url = 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' WHERE id = 1;
```

2. 刷新视频详情页，应该看到"查看PPT"按钮

#### 方案2：上传新视频测试

1. 在视频文件夹中放入PPT文件：
```
测试视频/
├── 视频.mp4
└── 课件.pdf
```

2. 使用后台管理的"单个文件夹"上传方式上传

3. 系统应该自动识别并上传PPT

4. 在视频详情页应该看到"查看PPT"按钮

### 常见问题

#### Q1: 按钮不显示
**原因：**
- 视频的ppt_url字段是NULL
- 前端代码没有更新
- 后端没有返回pptUrl字段

**解决：**
1. 检查数据库中该视频的ppt_url是否有值
2. 检查API响应中是否有pptUrl字段
3. 清除浏览器缓存并刷新

#### Q2: 点击按钮没反应
**原因：**
- pptUrl是空字符串或无效URL

**解决：**
检查pptUrl的值是否是有效的URL

#### Q3: 后端编译后仍然没有pptUrl字段
**原因：**
- Video.java或VideoVO.java没有添加pptUrl字段
- 使用了旧的jar包

**解决：**
1. 确认Video.java和VideoVO.java中有pptUrl字段及getter/setter
2. 删除target目录：`rm -rf target`
3. 重新编译：`mvn clean package`
4. 重启服务

### 验证清单

- [ ] 数据库有ppt_url字段
- [ ] 某个视频的ppt_url不为NULL
- [ ] Video.java有pptUrl字段
- [ ] VideoVO.java有pptUrl字段
- [ ] 后端已重新编译
- [ ] 后端服务已重启
- [ ] API响应中有pptUrl字段
- [ ] 前端代码已更新
- [ ] 浏览器缓存已清除
- [ ] 视频详情页显示"查看PPT"按钮

### 调试命令

```bash
# 1. 检查数据库
mysql -u root -p shipin < deploy/test-ppt-data.sql

# 2. 重新编译后端
cd shipin
mvn clean package -DskipTests

# 3. 检查编译后的类文件
jar -tf target/shipin-0.0.1-SNAPSHOT.jar | grep Video.class

# 4. 重启后端服务
# Windows: 停止并重新运行
# Linux: systemctl restart shipin
```

### 如果还是不行

请提供以下信息：
1. 数据库中video表的ppt_url字段值
2. API响应的完整JSON
3. 浏览器控制台的错误信息
4. 后端日志
