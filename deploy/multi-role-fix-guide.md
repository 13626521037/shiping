# 多角色系统修复指南

## 问题说明

后端报错：`Unknown column 'is_admin' in 'field list'`

**原因**：
- 代码中的 `User.java` 实体类已经移除了 `roleId` 和 `isAdmin` 字段
- 但数据库中的 `sys_user` 表可能还保留着这些字段
- MyBatis-Plus 会自动映射所有数据库字段，导致查询时包含了不存在的字段

## 解决方案

### 步骤 1：检查数据库状态

执行 `deploy/check-multi-role-status.sql` 脚本，查看：
- `role` 表是否有 `is_admin` 字段
- `user_role` 表是否已创建
- `sys_user` 表是否还有 `role_id` 和 `is_admin` 字段

### 步骤 2：清理旧字段

执行 `deploy/cleanup-old-user-fields.sql` 脚本，删除 `sys_user` 表中的：
- `role_id` 字段
- `is_admin` 字段

这个脚本会自动检查字段是否存在，如果存在才删除，不会报错。

### 步骤 3：验证数据完整性

执行以下 SQL 检查是否有用户没有角色：

```sql
SELECT u.id, u.username, u.nickname, u.is_restricted
FROM sys_user u
WHERE u.deleted = 0
AND NOT EXISTS (SELECT 1 FROM user_role ur WHERE ur.user_id = u.id);
```

如果有用户没有角色，可以手动为他们分配默认角色：

```sql
-- 为没有角色的用户分配默认角色（ID=1）
INSERT INTO user_role (user_id, role_id)
SELECT u.id, 1
FROM sys_user u
WHERE u.deleted = 0
AND NOT EXISTS (SELECT 1 FROM user_role ur WHERE ur.user_id = u.id);
```

### 步骤 4：重启后端服务

清理完数据库字段后，重启后端服务即可。

## 数据库表结构说明

### role 表
- `id`: 角色ID
- `name`: 角色名称
- `description`: 角色描述
- `is_admin`: 是否是管理员角色（0-否，1-是）
- `create_time`: 创建时间
- `update_time`: 更新时间
- `deleted`: 逻辑删除标记

### user_role 表（多对多关联表）
- `id`: 主键
- `user_id`: 用户ID
- `role_id`: 角色ID
- `create_time`: 创建时间
- 唯一索引：`uk_user_role (user_id, role_id)`

### role_video_permission 表
- `id`: 主键
- `role_id`: 角色ID
- `video_id`: 视频ID
- `create_time`: 创建时间
- 唯一索引：`uk_role_video (role_id, video_id)`

## 功能说明

1. **用户可以拥有多个角色**：通过 `user_role` 表关联
2. **角色可以标识为管理员角色**：`role.is_admin = 1`
3. **管理员登录判断**：如果用户拥有任意一个管理员角色，就可以登录后台管理系统
4. **视频权限合并**：用户的视频权限 = 所有角色的视频权限的并集
5. **受限用户**：新注册用户和管理员添加的用户默认为受限用户（`is_restricted = 1`）

## 常见问题

### Q1: 为什么要删除 sys_user 表的 role_id 和 is_admin 字段？

A: 在多角色系统中：
- 用户可以拥有多个角色，单个 `role_id` 字段无法满足需求
- 是否是管理员由角色决定（`role.is_admin`），而不是用户本身
- 使用 `user_role` 表实现多对多关系更灵活

### Q2: 如何为用户分配多个角色？

A: 使用后台管理系统的用户管理页面：
1. 点击用户列表中的"编辑"按钮
2. 在"角色"下拉框中选择多个角色（支持多选）
3. 点击"确定"保存

或者直接操作数据库：
```sql
-- 为用户ID=1分配角色ID=2和3
INSERT INTO user_role (user_id, role_id) VALUES (1, 2), (1, 3);
```

### Q3: 如何创建管理员角色？

A: 使用后台管理系统的角色管理页面：
1. 点击"添加角色"
2. 填写角色名称和描述
3. 勾选"是否管理员"选项
4. 点击"确定"保存

或者直接操作数据库：
```sql
INSERT INTO role (name, description, is_admin) 
VALUES ('系统管理员', '拥有所有权限的管理员', 1);
```
