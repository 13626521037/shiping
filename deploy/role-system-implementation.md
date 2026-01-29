# 角色权限系统实现文档

## 功能概述

实现了基于角色的视频权限管理系统,主要功能包括:

1. **新用户默认无权限** - 注册后默认为受限用户,看不到任何视频
2. **角色管理** - 创建角色,为角色分配可观看的视频
3. **用户分配角色** - 在用户管理界面选择用户的角色
4. **批量删除** - 删除角色/用户可观看视频时支持批量操作
5. **权限继承** - 用户同时拥有个人权限和角色权限

## 数据库变更

### 1. 执行SQL脚本
```bash
mysql -u root -p shipin < deploy/role-system.sql
```

### 2. 新增表结构

**role表(角色表)**
- id: 角色ID
- name: 角色名称
- description: 角色描述
- create_time, update_time, deleted

**role_video_permission表(角色视频权限表)**
- id: 主键ID
- role_id: 角色ID
- video_id: 视频ID
- create_time

**user表新增字段**
- role_id: 角色ID

### 3. 默认角色
- ID=1: 普通用户(默认角色)
- ID=2: 高级用户
- ID=3: VIP用户

## 后端实现

### 1. 新增实体类
- `Role.java` - 角色实体
- `RoleVideoPermission.java` - 角色视频权限实体

### 2. 新增Mapper
- `RoleMapper.java` - 角色数据访问
- `RoleVideoPermissionMapper.java` - 角色视频权限数据访问
- `VideoMapper.java` - 新增 `getAuthorizedVideoIdsByRole()` 方法

### 3. 新增Service
- `RoleService.java` - 角色管理服务
  - getAllRoles() - 获取所有角色
  - createRole() - 创建角色
  - updateRole() - 更新角色
  - deleteRole() - 删除角色
  - getRoleVideoIds() - 获取角色的视频权限
  - addRoleVideos() - 为角色添加视频权限
  - removeRoleVideo() - 删除角色的单个视频权限
  - batchRemoveRoleVideos() - 批量删除角色的视频权限

### 4. 新增Controller
- `RoleController.java` - 角色管理接口
  - GET /api/admin/role/list - 获取所有角色
  - POST /api/admin/role/create - 创建角色
  - PUT /api/admin/role/update - 更新角色
  - DELETE /api/admin/role/{id} - 删除角色
  - GET /api/admin/role/{roleId}/videos - 获取角色的视频权限
  - POST /api/admin/role/{roleId}/videos - 为角色添加视频权限
  - DELETE /api/admin/role/{roleId}/videos/{videoId} - 删除角色的单个视频权限
  - DELETE /api/admin/role/{roleId}/videos/batch - 批量删除角色的视频权限

### 5. 修改现有代码

**User实体**
- 新增 roleId 字段

**UserVO**
- 新增 roleId, roleName 字段

**AdminUpdateUserDTO**
- 新增 roleId 字段

**UserService**
- register() - 新用户默认设置为受限用户(is_restricted=1),分配默认角色(role_id=1)
- toUserVO() - 添加角色名称

**AdminService**
- updateUser() - 支持更新用户角色

**VideoService**
- applyVisibilityFilter() - 修改可见性过滤逻辑:
  - 未登录用户: 不能看到任何视频
  - 受限用户: 只能看到个人授权视频 + 角色授权视频
  - 普通用户: 可以看到公开视频 + 个人授权视频 + 角色授权视频
- search() - 使用相同的可见性过滤逻辑

## 权限逻辑

### 视频可见性规则

1. **未登录用户**
   - 不能看到任何视频

2. **受限用户(is_restricted=1)**
   - 只能看到授权的视频
   - 授权来源: 用户个人权限 + 角色权限

3. **普通用户(is_restricted=0)**
   - 可以看到所有公开视频(visibility_mode=0)
   - 可以看到授权的视频(用户个人权限 + 角色权限)

### 权限合并
- 用户的最终权限 = 用户个人权限 ∪ 角色权限
- 两种权限取并集,去重后应用

## 前端实现(待完成)

### 1. 角色管理页面
- 角色列表
- 创建/编辑/删除角色
- 为角色分配视频权限
- 批量删除角色的视频权限

### 2. 用户管理页面修改
- 添加角色选择下拉框
- 显示用户的角色信息
- 支持修改用户角色

### 3. API接口
需要在 `shipin-admin/src/api/index.js` 中添加:
- getRoleList() - 获取角色列表
- createRole() - 创建角色
- updateRole() - 更新角色
- deleteRole() - 删除角色
- getRoleVideos() - 获取角色的视频权限
- addRoleVideos() - 为角色添加视频权限
- removeRoleVideo() - 删除角色的单个视频权限
- batchRemoveRoleVideos() - 批量删除角色的视频权限

## 测试步骤

1. **执行数据库脚本**
   ```bash
   mysql -u root -p shipin < deploy/role-system.sql
   ```

2. **重新编译后端**
   ```bash
   cd shipin
   mvnw clean package
   ```

3. **重启应用**

4. **测试新用户注册**
   - 注册新用户
   - 登录后应该看不到任何视频

5. **测试角色管理**
   - 创建新角色
   - 为角色分配视频权限
   - 为用户分配角色
   - 验证用户可以看到角色授权的视频

6. **测试批量删除**
   - 选择多个视频
   - 批量删除角色的视频权限
   - 验证权限已删除

## 注意事项

1. 现有用户会被自动设置为受限用户并分配默认角色
2. 角色权限和用户个人权限是独立的,可以同时存在
3. 删除角色时会自动删除该角色的所有视频权限
4. 未登录用户现在不能看到任何视频(之前可以看到公开视频)

## 下一步

1. 完成前端角色管理页面
2. 修改用户管理页面,添加角色选择
3. 添加批量删除功能的UI
4. 测试完整流程
