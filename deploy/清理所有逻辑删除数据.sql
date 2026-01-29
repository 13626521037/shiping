-- 清理所有逻辑删除数据

-- 说明：
-- Role 和 Video 实体已移除 @TableLogic 注解
-- 需要清理数据库中 deleted=1 的记录

-- ========== 1. Role（角色） ==========
SELECT '=== 角色：清理前 ===' AS '';
SELECT COUNT(*) as total, 
       SUM(CASE WHEN deleted = 0 THEN 1 ELSE 0 END) as active,
       SUM(CASE WHEN deleted = 1 THEN 1 ELSE 0 END) as deleted_count
FROM role;

-- 查看即将删除的角色
SELECT '=== 角色：即将删除的记录 ===' AS '';
SELECT id, name, description, is_admin, create_time 
FROM role 
WHERE deleted = 1;

-- 物理删除
DELETE FROM role WHERE deleted = 1;

SELECT '=== 角色：清理后 ===' AS '';
SELECT COUNT(*) as total FROM role;

-- ========== 2. Video（视频） ==========
SELECT '=== 视频：清理前 ===' AS '';
SELECT COUNT(*) as total, 
       SUM(CASE WHEN deleted = 0 THEN 1 ELSE 0 END) as active,
       SUM(CASE WHEN deleted = 1 THEN 1 ELSE 0 END) as deleted_count
FROM video;

-- 查看即将删除的视频（只显示前10条）
SELECT '=== 视频：即将删除的记录（前10条） ===' AS '';
SELECT id, title, user_id, create_time 
FROM video 
WHERE deleted = 1
LIMIT 10;

-- 物理删除
DELETE FROM video WHERE deleted = 1;

SELECT '=== 视频：清理后 ===' AS '';
SELECT COUNT(*) as total FROM video;

-- ========== 3. 验证 ==========
SELECT '=== 验证：所有表的 deleted=1 记录 ===' AS '';

SELECT 'role' as table_name, COUNT(*) as deleted_count 
FROM role WHERE deleted = 1
UNION ALL
SELECT 'video', COUNT(*) 
FROM video WHERE deleted = 1;

-- 应该都返回 0

SELECT '=== 完成！===' AS '';
SELECT '已清理 Role 和 Video 表中的逻辑删除数据' AS message;
SELECT '现在删除角色和视频会真正从数据库中删除' AS message;
