-- 统一账号系统：为 sys_user 表添加 is_admin 字段
-- 用户可以同时拥有管理员权限和视频观看权限

-- 1. 为 sys_user 表添加 is_admin 字段
ALTER TABLE sys_user ADD COLUMN is_admin TINYINT(1) DEFAULT 0 COMMENT '是否是管理员 0-否 1-是';

-- 2. 将现有的超级管理员（ID=1）设置为管理员
UPDATE sys_user SET is_admin = 1 WHERE id = 1;

-- 3. 查看结果
SELECT id, username, nickname, is_admin, is_restricted, role_id, status 
FROM sys_user;

-- 说明：
-- is_admin = 1: 可以登录后台管理系统
-- is_restricted = 1: 受限用户，只能看角色授权的视频
-- is_restricted = 0: 普通用户，可以看所有公开视频 + 角色授权的视频
-- role_id: 视频观看权限的角色
