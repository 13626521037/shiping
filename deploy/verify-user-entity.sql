-- 验证 sys_user 表结构是否正确

-- 查看 sys_user 表的所有字段
SHOW COLUMNS FROM sys_user;

-- 确认 role_id 和 is_admin 字段不存在
SELECT COUNT(*) as role_id_exists
FROM INFORMATION_SCHEMA.COLUMNS 
WHERE TABLE_SCHEMA = DATABASE() 
AND TABLE_NAME = 'sys_user' 
AND COLUMN_NAME = 'role_id';

SELECT COUNT(*) as is_admin_exists
FROM INFORMATION_SCHEMA.COLUMNS 
WHERE TABLE_SCHEMA = DATABASE() 
AND TABLE_NAME = 'sys_user' 
AND COLUMN_NAME = 'is_admin';

-- 如果上面两个查询都返回 0，说明字段已经删除
-- 如果返回 1，说明字段还存在，需要执行清理脚本
