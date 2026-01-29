-- 检查多角色系统的数据库状态

-- 1. 检查 role 表结构
SHOW COLUMNS FROM role;

-- 2. 检查 user_role 表是否存在
SHOW TABLES LIKE 'user_role';

-- 3. 检查 user_role 表结构（如果存在）
SHOW COLUMNS FROM user_role;

-- 4. 检查 sys_user 表结构（查看是否还有 role_id 和 is_admin 字段）
SHOW COLUMNS FROM sys_user;

-- 5. 查看 role 表数据
SELECT id, name, description, is_admin FROM role;

-- 6. 查看 user_role 表数据
SELECT ur.id, ur.user_id, u.username, ur.role_id, r.name as role_name, r.is_admin
FROM user_role ur
LEFT JOIN sys_user u ON ur.user_id = u.id
LEFT JOIN role r ON ur.role_id = r.id
LIMIT 20;

-- 7. 检查是否有用户没有角色
SELECT u.id, u.username, u.nickname, u.is_restricted
FROM sys_user u
WHERE u.deleted = 0
AND NOT EXISTS (SELECT 1 FROM user_role ur WHERE ur.user_id = u.id)
LIMIT 20;
