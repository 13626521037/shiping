-- 检查PPT功能数据

-- 1. 检查video表是否有ppt_url字段
SHOW COLUMNS FROM video LIKE 'ppt_url';

-- 2. 查看最近上传的视频的PPT信息
SELECT 
    id,
    title,
    ppt_url,
    create_time
FROM video
ORDER BY create_time DESC
LIMIT 10;

-- 3. 统计有PPT的视频数量
SELECT 
    COUNT(*) as total_videos,
    COUNT(ppt_url) as videos_with_ppt,
    COUNT(ppt_url) * 100.0 / COUNT(*) as ppt_percentage
FROM video
WHERE status = 1;

-- 4. 查看所有有PPT的视频
SELECT 
    id,
    title,
    ppt_url,
    category_id,
    create_time
FROM video
WHERE ppt_url IS NOT NULL AND ppt_url != ''
ORDER BY create_time DESC;
