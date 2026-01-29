-- 检查特定视频的PPT信息

-- 查看最近上传的5个视频的详细信息
SELECT 
    id,
    title,
    ppt_url,
    CASE 
        WHEN ppt_url IS NULL THEN '无PPT'
        WHEN ppt_url = '' THEN 'PPT为空字符串'
        ELSE '有PPT'
    END as ppt_status,
    LENGTH(ppt_url) as ppt_url_length,
    create_time
FROM video
ORDER BY create_time DESC
LIMIT 5;

-- 如果你知道具体的视频ID，可以查询：
-- SELECT id, title, ppt_url FROM video WHERE id = 220;

-- 查看所有有PPT的视频
SELECT 
    id,
    title,
    ppt_url,
    create_time
FROM video
WHERE ppt_url IS NOT NULL 
  AND ppt_url != ''
ORDER BY create_time DESC;
