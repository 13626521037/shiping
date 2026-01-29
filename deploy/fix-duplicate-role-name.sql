-- 修复重复角色名称问题

-- 问题：创建角色时报错 "Duplicate entry 'xxx' for key 'role.uk_name'"
-- 原因：role 表有唯一索引 uk_name，不允许重复的角色名称

-- 步骤1：查看所有现有角色
SELECT '=== 当前所有角色 ===' AS '';
SELECT id, name, description, is_admin, create_time FROM role ORDER BY id;

-- 步骤2：查看每个角色的视频权限数量
SELECT '=== 角色视频权限统计 ===' AS '';
SELECT r.id, r.name, COUNT(rvp.video_id) as video_count
FROM role r
LEFT JOIN role_video_permission rvp ON r.id = rvp.role_id
GROUP BY r.id, r.name
ORDER BY r.id;

-- 步骤3：查看每个角色关联的用户数量
SELECT '=== 角色用户统计 ===' AS '';
SELECT r.id, r.name, COUNT(ur.user_id) as user_count
FROM role r
LEFT JOIN user_role ur ON r.id = ur.role_id
GROUP BY r.id, r.name
ORDER BY r.id;

-- 步骤4：如果确定要删除某个角色，取消下面的注释并修改角色名称
-- 警告：删除角色会同时删除该角色的所有视频权限和用户关联！

-- 示例：删除名为 '123456' 的角色
-- DELETE FROM role WHERE name = '123456';

-- 或者：删除指定ID的角色
-- DELETE FROM role WHERE id = 1;

-- 步骤5：验证删除结果
-- SELECT '=== 删除后的角色列表 ===' AS '';
-- SELECT id, name, description, is_admin FROM role ORDER BY id;

-- 建议：
-- 1. 使用有意义的角色名称，如"普通用户"、"VIP用户"、"管理员"等
-- 2. 删除角色前先检查该角色是否有关联的用户和视频权限
-- 3. 如果只是测试，可以使用不同的名称创建新角色
