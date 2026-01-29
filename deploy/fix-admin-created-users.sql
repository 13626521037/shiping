-- 修复管理员创建的用户，将他们设置为受限用户
-- 这个脚本会将所有 is_restricted 为 NULL 或 0 的用户（除了ID=1的超级管理员）设置为受限用户

-- 查看当前用户状态
SELECT id, username, nickname, is_restricted, role_id 
FROM sys_user 
WHERE id > 1;

-- 将所有非超级管理员的用户设置为受限用户
UPDATE sys_user 
SET is_restricted = 1 
WHERE id > 1 AND (is_restricted IS NULL OR is_restricted = 0);

-- 为没有角色的用户分配默认角色
UPDATE sys_user 
SET role_id = 1 
WHERE id > 1 AND role_id IS NULL;

-- 验证修改结果
SELECT id, username, nickname, is_restricted, role_id 
FROM sys_user 
WHERE id > 1;
