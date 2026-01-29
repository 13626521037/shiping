-- 修复 visibility_mode 字段
-- 确保所有视频都有 visibility_mode 值

USE shipin;

-- 检查当前状态
SELECT '=== 修复前状态 ===' AS info;
SELECT 
    COUNT(*) AS total_videos,
    SUM(CASE WHEN visibility_mode IS NULL THEN 1 ELSE 0 END) AS null_count,
    SUM(CASE WHEN visibility_mode = 0 THEN 1 ELSE 0 END) AS public_count,
    SUM(CASE WHEN visibility_mode = 1 THEN 1 ELSE 0 END) AS restricted_count
FROM video;

-- 更新所有 NULL 值为 0（所有人可见）
UPDATE video SET visibility_mode = 0 WHERE visibility_mode IS NULL;

-- 检查修复后状态
SELECT '=== 修复后状态 ===' AS info;
SELECT 
    COUNT(*) AS total_videos,
    SUM(CASE WHEN visibility_mode IS NULL THEN 1 ELSE 0 END) AS null_count,
    SUM(CASE WHEN visibility_mode = 0 THEN 1 ELSE 0 END) AS public_count,
    SUM(CASE WHEN visibility_mode = 1 THEN 1 ELSE 0 END) AS restricted_count
FROM video;

SELECT '修复完成！所有视频的 visibility_mode 已设置为默认值 0' AS message;
