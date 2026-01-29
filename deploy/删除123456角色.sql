-- 删除名为 '123456' 的角色

-- 步骤1：先查看该角色的详细信息
SELECT '=== 查看名为 123456 的角色信息 ===' AS '';
SELECT r.id, r.name, r.description, r.is_admin, r.create_time,
       (SELECT COUNT(*) FROM role_video_permission WHERE role_id = r.id) as video_count,
       (SELECT COUNT(*) FROM user_role WHERE role_id = r.id) as user_count
FROM role r
WHERE r.name = '123456';

-- 步骤2：删除该角色
-- 注意：这会自动删除 role_video_permission 和 user_role 表中的相关记录
DELETE FROM role WHERE name = '123456';

-- 步骤3：确认删除结果
SELECT '=== 删除后的角色列表 ===' AS '';
SELECT id, name, description, is_admin, create_time 
FROM role 
ORDER BY id;

-- 步骤4：验证是否还存在该角色
SELECT '=== 验证 123456 角色是否已删除 ===' AS '';
SELECT COUNT(*) as count, 
       CASE WHEN COUNT(*) = 0 THEN '已成功删除' ELSE '仍然存在' END as status
FROM role 
WHERE name = '123456';
