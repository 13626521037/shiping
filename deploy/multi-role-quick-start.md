# 多角色系统快速启动指南

## 已完成的修改

### 后端修改 ✅
1. ✅ 修复了 `AdminController.java` 文件结构（用户角色管理方法已移到类内部）
2. ✅ 从 `User.java` 实体类中移除了 `roleId` 和 `isAdmin` 字段
3. ✅ 修复了 `UserService.java`（添加了 `UserRoleMapper` 注入和导入）
4. ✅ 修复了 `AdminService.java`（移除了对已删除字段的引用）
5. ✅ 修复了 `AdminUpdateUserDTO.java`（移除了 `roleId` 和 `isAdmin` 字段）
6. ✅ 修复了 `UserVO.java`（移除了 `roleId` 字段，保留 `roleName`）
7. ✅ 创建了 `Role.java`、`UserRole.java`、`RoleVideoPermission.java` 实体类
8. ✅ 创建了 `RoleMapper.java`、`UserRoleMapper.java`、`RoleVideoPermissionMapper.java`
9. ✅ 创建了 `RoleService.java` 和 `RoleController.java`
10. ✅ 修改了 `VideoService.java` 支持多角色权限合并

### 前端修改 ✅
1. ✅ 创建了角色管理页面 `shipin-admin/src/views/role/index.vue`
2. ✅ 修改了用户管理页面 `shipin-admin/src/views/user/index.vue`（支持多角色选择）
3. ✅ 添加了角色管理 API 到 `shipin-admin/src/api/index.js`
4. ✅ 添加了角色管理菜单到 `shipin-admin/src/layout/index.vue`
5. ✅ 添加了路由配置到 `shipin-admin/src/router/index.js`

### 数据库修改 ✅
1. ✅ `role` 表已添加 `is_admin` 字段
2. ✅ `user_role` 表已创建（多对多关联表）
3. ✅ `role_video_permission` 表已创建
4. ✅ `sys_user` 表已移除 `role_id` 和 `is_admin` 字段（根据你的截图确认）

## 下一步操作

### 1. 重新构建后端项目

在 IntelliJ IDEA 中：
- 点击菜单 `Build` → `Rebuild Project`
- 等待构建完成

### 2. 重启后端服务

停止当前运行的后端服务，然后重新启动。

### 3. 验证功能

#### 3.1 检查后端是否正常启动
查看后端日志，确认没有错误信息。

#### 3.2 登录后台管理系统
使用管理员账号登录后台管理系统。

#### 3.3 访问角色管理页面
在后台管理系统左侧菜单中，点击"角色管理"。

#### 3.4 创建测试角色
1. 点击"添加角色"按钮
2. 填写角色信息：
   - 角色名称：测试角色
   - 角色描述：用于测试的角色
   - 是否管理员：否
3. 点击"确定"保存

#### 3.5 为角色分配视频权限
1. 在角色列表中，点击"配置视频"按钮
2. 选择该角色可以观看的视频
3. 点击"确定"保存

#### 3.6 为用户分配角色
1. 进入"用户管理"页面
2. 点击某个用户的"编辑"按钮
3. 在"角色"下拉框中选择一个或多个角色（支持多选）
4. 点击"确定"保存

#### 3.7 测试视频权限
1. 使用该用户账号登录前台网站
2. 查看首页，应该只能看到该用户所有角色的视频权限的并集

#### 3.8 测试管理员登录
1. 创建一个管理员角色（勾选"是否管理员"）
2. 为某个用户分配这个管理员角色
3. 使用该用户账号登录后台管理系统
4. 应该能够成功登录

## 功能说明

### 多角色系统特性
1. **用户可以拥有多个角色**：通过 `user_role` 表实现多对多关系
2. **角色可以标识为管理员角色**：`role.is_admin = 1`
3. **管理员登录判断**：如果用户拥有任意一个管理员角色，就可以登录后台管理系统
4. **视频权限合并**：用户的视频权限 = 所有角色的视频权限的并集
5. **受限用户**：新注册用户和管理员添加的用户默认为受限用户（`is_restricted = 1`）

### 权限控制逻辑
- **未登录用户**：看不到任何视频
- **受限用户（无角色）**：看不到任何视频
- **受限用户（有角色）**：只能看到角色权限范围内的视频
- **非受限用户**：可以看到所有视频
- **管理员角色用户**：可以登录后台管理系统

## 数据库表结构

### role 表
```sql
CREATE TABLE role (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50) NOT NULL COMMENT '角色名称',
    description VARCHAR(200) COMMENT '角色描述',
    is_admin TINYINT(1) DEFAULT 0 COMMENT '是否是管理员角色 0-否 1-是',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP,
    update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted TINYINT(1) DEFAULT 0
);
```

### user_role 表
```sql
CREATE TABLE user_role (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL COMMENT '用户ID',
    role_id BIGINT NOT NULL COMMENT '角色ID',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uk_user_role (user_id, role_id)
);
```

### role_video_permission 表
```sql
CREATE TABLE role_video_permission (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    role_id BIGINT NOT NULL COMMENT '角色ID',
    video_id BIGINT NOT NULL COMMENT '视频ID',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uk_role_video (role_id, video_id)
);
```

## 常见问题

### Q1: 后端启动报错 "Unknown column 'is_admin' in 'field list'"
**原因**：项目没有重新编译，还在使用旧的 class 文件。
**解决**：在 IDE 中执行 `Build` → `Rebuild Project`，然后重启后端服务。

### Q2: 用户管理页面看不到角色下拉框
**原因**：前端代码没有更新或浏览器缓存。
**解决**：清除浏览器缓存，刷新页面。

### Q3: 角色管理菜单看不到
**原因**：路由配置没有生效或前端代码没有更新。
**解决**：检查 `shipin-admin/src/router/index.js` 和 `shipin-admin/src/layout/index.vue` 是否已更新。

### Q4: 用户配置了角色但还是看不到视频
**原因**：
1. 角色没有配置视频权限
2. 用户是受限用户但没有分配角色
3. 后端权限逻辑有问题

**解决**：
1. 检查角色是否配置了视频权限
2. 检查用户是否分配了角色
3. 查看后端日志排查问题

## 测试清单

- [ ] 后端项目重新构建成功
- [ ] 后端服务启动成功，无错误日志
- [ ] 能够访问角色管理页面
- [ ] 能够创建新角色
- [ ] 能够为角色配置视频权限
- [ ] 能够为用户分配多个角色
- [ ] 用户只能看到角色权限范围内的视频
- [ ] 拥有管理员角色的用户可以登录后台管理系统
- [ ] 视频权限合并逻辑正确（多个角色的权限并集）

## 完成！

如果所有测试都通过，说明多角色系统已经成功部署！
