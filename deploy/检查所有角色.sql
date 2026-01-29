-- 检查数据库中所有角色

-- 1. 查看所有角色
SELECT '=== 所有角色列表 ===' AS '';
SELECT id, name, description, is_admin, create_time 
FROM role 
ORDER BY id;

-- 2. 统计角色数量
SELECT '=== 角色总数 ===' AS '';
SELECT COUNT(*) as total_roles FROM role;

-- 3. 检查是否存在"普通用户"
SELECT '=== 检查普通用户角色 ===' AS '';
SELECT * FROM role WHERE name = '普通用户';

-- 4. 检查是否存在"123456"
SELECT '=== 检查123456角色 ===' AS '';
SELECT * FROM role WHERE name = '123456';

-- 5. 查看role表结构
SELECT '=== role表结构 ===' AS '';
SHOW CREATE TABLE role;

-- 6. 如果需要清空所有角色（谨慎！）
-- TRUNCATE TABLE role;
-- 注意：这会删除所有角色及其关联的权限数据

-- 7. 如果需要删除特定角色
-- DELETE FROM role WHERE name = '普通用户';
-- DELETE FROM role WHERE name = '123456';
