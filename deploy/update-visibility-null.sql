-- 只更新 visibility_mode 为 NULL 的记录
USE shipin;

-- 检查当前状态
SELECT '=== 当前状态 ===' AS info;
SELECT 
    COUNT(*) AS total_videos,
    SUM(CASE WHEN visibility_mode IS NULL THEN 1 ELSE 0 END) AS null_count,
    SUM(CASE WHEN visibility_mode = 0 THEN 1 ELSE 0 END) AS public_count,
    SUM(CASE WHEN visibility_mode = 1 THEN 1 ELSE 0 END) AS restricted_count
FROM video;

-- 更新所有 NULL 值为 0（所有人可见）
UPDATE video SET visibility_mode = 0 WHERE visibility_mode IS NULL;

-- 检查更新后状态
SELECT '=== 更新后状态 ===' AS info;
SELECT 
    COUNT(*) AS total_videos,
    SUM(CASE WHEN visibility_mode IS NULL THEN 1 ELSE 0 END) AS null_count,
    SUM(CASE WHEN visibility_mode = 0 THEN 1 ELSE 0 END) AS public_count,
    SUM(CASE WHEN visibility_mode = 1 THEN 1 ELSE 0 END) AS restricted_count
FROM video;

SELECT '更新完成！' AS message;
