-- 检查视频可见性字段状态
USE shipin;

-- 查看所有视频的 visibility_mode 状态
SELECT 
    id,
    title,
    visibility_mode,
    need_permission,
    status
FROM video
ORDER BY id
LIMIT 20;

-- 统计
SELECT 
    '总视频数' AS item,
    COUNT(*) AS count
FROM video
UNION ALL
SELECT 
    'visibility_mode = NULL' AS item,
    COUNT(*) AS count
FROM video
WHERE visibility_mode IS NULL
UNION ALL
SELECT 
    'visibility_mode = 0' AS item,
    COUNT(*) AS count
FROM video
WHERE visibility_mode = 0
UNION ALL
SELECT 
    'visibility_mode = 1' AS item,
    COUNT(*) AS count
FROM video
WHERE visibility_mode = 1;
