-- 检查视频表中的讲师信息
USE shipin;

-- 查看前10条视频的讲师信息
SELECT 
    id,
    title,
    teacher_name,
    teacher_avatar,
    teacher_intro
FROM video
ORDER BY id
LIMIT 10;

-- 统计有讲师信息的视频数量
SELECT 
    '总视频数' AS item,
    COUNT(*) AS count
FROM video
UNION ALL
SELECT 
    '有讲师姓名的视频' AS item,
    COUNT(*) AS count
FROM video
WHERE teacher_name IS NOT NULL AND teacher_name != ''
UNION ALL
SELECT 
    '无讲师姓名的视频' AS item,
    COUNT(*) AS count
FROM video
WHERE teacher_name IS NULL OR teacher_name = '';
