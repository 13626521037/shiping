-- 测试PPT上传功能

-- 1. 确认video表有ppt_url字段
SELECT COLUMN_NAME, DATA_TYPE, IS_NULLABLE, COLUMN_DEFAULT
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_SCHEMA = DATABASE()
  AND TABLE_NAME = 'video'
  AND COLUMN_NAME = 'ppt_url';

-- 如果上面查询没有结果，说明字段不存在，需要添加：
-- ALTER TABLE video ADD COLUMN ppt_url VARCHAR(500) DEFAULT NULL COMMENT 'PPT文件URL';

-- 2. 查看最近上传的视频（包括PPT信息）
SELECT 
    id,
    title,
    cover_url,
    ppt_url,
    tags,
    create_time
FROM video
ORDER BY create_time DESC
LIMIT 5;

-- 3. 手动测试：更新一个视频的ppt_url
-- UPDATE video SET ppt_url = '/upload/document/test.pdf' WHERE id = 1;

-- 4. 查询有PPT的视频
SELECT 
    id,
    title,
    ppt_url
FROM video
WHERE ppt_url IS NOT NULL AND ppt_url != '';
