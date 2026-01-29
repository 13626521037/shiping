-- 查看角色详细信息

-- 1. 查看所有角色的基本信息
SELECT '=== 所有角色列表 ===' AS '';
SELECT id, name, description, is_admin, create_time 
FROM role 
ORDER BY id;

-- 2. 查看是否存在名为 '123456' 的角色
SELECT '=== 检查是否存在名为 123456 的角色 ===' AS '';
SELECT id, name, description, is_admin, create_time 
FROM role 
WHERE name = '123456';

-- 3. 查看每个角色的视频权限数量
SELECT '=== 角色视频权限统计 ===' AS '';
SELECT r.id, r.name, r.is_admin, COUNT(rvp.video_id) as video_count
FROM role r
LEFT JOIN role_video_permission rvp ON r.id = rvp.role_id
GROUP BY r.id, r.name, r.is_admin
ORDER BY r.id;

-- 4. 查看每个角色关联的用户数量
SELECT '=== 角色用户统计 ===' AS '';
SELECT r.id, r.name, r.is_admin, COUNT(ur.user_id) as user_count
FROM role r
LEFT JOIN user_role ur ON r.id = ur.role_id
GROUP BY r.id, r.name, r.is_admin
ORDER BY r.id;

-- 5. 如果需要删除名为 '123456' 的角色，取消下面的注释
-- 警告：这会删除该角色的所有视频权限和用户关联！
-- DELETE FROM role WHERE name = '123456';

-- 6. 删除后再次查看角色列表
-- SELECT '=== 删除后的角色列表 ===' AS '';
-- SELECT id, name, description, is_admin FROM role ORDER BY id;
