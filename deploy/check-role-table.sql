-- 检查 role 表是否存在及其结构

-- 1. 检查 role 表是否存在
SHOW TABLES LIKE 'role';

-- 2. 查看 role 表结构
DESC role;

-- 3. 查看 role 表的创建语句（包含索引信息）
SHOW CREATE TABLE role;

-- 4. 查看 role 表中的所有数据
SELECT id, name, description, is_admin, create_time FROM role ORDER BY id;

-- 5. 检查是否存在名为 '123456' 的角色
SELECT * FROM role WHERE name = '123456';

-- 6. 如果需要删除重复的角色（谨慎操作！）
-- DELETE FROM role WHERE name = '123456';

-- 7. 查看角色的视频权限数量
SELECT r.id, r.name, r.description, r.is_admin, COUNT(rvp.video_id) as video_count
FROM role r
LEFT JOIN role_video_permission rvp ON r.id = rvp.role_id
GROUP BY r.id, r.name, r.description, r.is_admin
ORDER BY r.id;

-- 说明：
-- role 表有唯一索引 uk_name，角色名称必须唯一
-- 如果创建角色时报错 "Duplicate entry 'xxx' for key 'role.uk_name'"
-- 说明该角色名称已存在，需要：
--   1. 使用不同的角色名称，或
--   2. 删除已存在的同名角色（会同时删除该角色的所有权限）
