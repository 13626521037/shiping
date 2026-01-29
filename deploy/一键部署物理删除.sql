-- 一键部署物理删除功能
-- 执行此脚本前请确保已备份数据库！

-- ========================================
-- 第一步：显示当前状态
-- ========================================

SELECT '========================================' AS '';
SELECT '物理删除部署脚本' AS '';
SELECT '========================================' AS '';
SELECT '' AS '';

SELECT '【步骤1】检查当前数据状态...' AS '';
SELECT '' AS '';

-- Role 表状态
SELECT '--- Role（角色）表 ---' AS '';
SELECT 
    COUNT(*) as total_roles,
    SUM(CASE WHEN deleted = 0 THEN 1 ELSE 0 END) as active_roles,
    SUM(CASE WHEN deleted = 1 THEN 1 ELSE 0 END) as deleted_roles
FROM role;

-- Video 表状态
SELECT '--- Video（视频）表 ---' AS '';
SELECT 
    COUNT(*) as total_videos,
    SUM(CASE WHEN deleted = 0 THEN 1 ELSE 0 END) as active_videos,
    SUM(CASE WHEN deleted = 1 THEN 1 ELSE 0 END) as deleted_videos
FROM video;

SELECT '' AS '';

-- ========================================
-- 第二步：显示即将删除的数据
-- ========================================

SELECT '【步骤2】即将删除的数据预览...' AS '';
SELECT '' AS '';

-- 即将删除的角色
SELECT '--- 即将删除的角色 ---' AS '';
SELECT id, name, description, is_admin, create_time 
FROM role 
WHERE deleted = 1
ORDER BY id;

-- 即将删除的视频（只显示前20条）
SELECT '--- 即将删除的视频（前20条） ---' AS '';
SELECT id, title, user_id, status, create_time 
FROM video 
WHERE deleted = 1
ORDER BY id
LIMIT 20;

SELECT '' AS '';

-- ========================================
-- 第三步：执行物理删除
-- ========================================

SELECT '【步骤3】执行物理删除...' AS '';
SELECT '' AS '';

-- 删除角色
SELECT '正在删除角色...' AS '';
DELETE FROM role WHERE deleted = 1;
SELECT ROW_COUNT() as deleted_role_count;

-- 删除视频
SELECT '正在删除视频...' AS '';
DELETE FROM video WHERE deleted = 1;
SELECT ROW_COUNT() as deleted_video_count;

SELECT '' AS '';

-- ========================================
-- 第四步：验证结果
-- ========================================

SELECT '【步骤4】验证删除结果...' AS '';
SELECT '' AS '';

-- 验证 Role
SELECT '--- Role 表验证 ---' AS '';
SELECT 
    COUNT(*) as total_roles,
    SUM(CASE WHEN deleted = 1 THEN 1 ELSE 0 END) as remaining_deleted
FROM role;

-- 验证 Video
SELECT '--- Video 表验证 ---' AS '';
SELECT 
    COUNT(*) as total_videos,
    SUM(CASE WHEN deleted = 1 THEN 1 ELSE 0 END) as remaining_deleted
FROM video;

SELECT '' AS '';

-- ========================================
-- 完成
-- ========================================

SELECT '========================================' AS '';
SELECT '✓ 部署完成！' AS '';
SELECT '========================================' AS '';
SELECT '' AS '';
SELECT '下一步操作：' AS '';
SELECT '1. 重新编译后端代码：mvn clean package' AS '';
SELECT '2. 重启后端服务' AS '';
SELECT '3. 测试角色和视频的创建、删除功能' AS '';
SELECT '4. 验证删除后可以创建同名记录' AS '';
SELECT '' AS '';
SELECT '注意：' AS '';
SELECT '- deleted 字段已保留在数据库中（不影响功能）' AS '';
SELECT '- 如需删除该字段，执行：' AS '';
SELECT '  ALTER TABLE role DROP COLUMN deleted;' AS '';
SELECT '  ALTER TABLE video DROP COLUMN deleted;' AS '';
SELECT '' AS '';
