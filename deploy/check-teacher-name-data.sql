-- 检查讲师姓名数据

-- 1. 确认video表有teacher_name字段
SHOW COLUMNS FROM video LIKE 'teacher%';

-- 2. 查看最近上传的视频的讲师信息
SELECT 
    id,
    title,
    teacher_name,
    CASE 
        WHEN teacher_name IS NULL THEN '无讲师姓名'
        WHEN teacher_name = '' THEN '讲师姓名为空'
        ELSE '有讲师姓名'
    END as teacher_status,
    teacher_intro,
    create_time
FROM video
ORDER BY create_time DESC
LIMIT 10;

-- 3. 统计有讲师姓名的视频数量
SELECT 
    COUNT(*) as total_videos,
    COUNT(teacher_name) as videos_with_teacher_name,
    COUNT(teacher_intro) as videos_with_teacher_intro,
    COUNT(teacher_name) * 100.0 / COUNT(*) as teacher_name_percentage
FROM video
WHERE status = 1;

-- 4. 查看所有有讲师信息的视频
SELECT 
    id,
    title,
    teacher_name,
    LEFT(teacher_intro, 50) as teacher_intro_preview,
    create_time
FROM video
WHERE (teacher_name IS NOT NULL AND teacher_name != '')
   OR (teacher_intro IS NOT NULL AND teacher_intro != '')
ORDER BY create_time DESC;

-- 5. 查看特定视频的完整讲师信息（替换ID）
-- SELECT id, title, teacher_name, teacher_intro FROM video WHERE id = 220;
