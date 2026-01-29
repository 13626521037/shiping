-- 测试PPT功能的数据

-- 1. 查看video表结构，确认ppt_url字段存在
DESC video;

-- 2. 查看所有视频的ppt_url字段
SELECT id, title, ppt_url FROM video LIMIT 10;

-- 3. 为测试视频添加一个PPT URL（用于测试）
-- 将第一个视频的ppt_url设置为测试URL
UPDATE video 
SET ppt_url = 'https://example.com/test.pdf' 
WHERE id = (SELECT id FROM (SELECT id FROM video LIMIT 1) AS temp);

-- 4. 查看更新后的结果
SELECT id, title, ppt_url FROM video WHERE ppt_url IS NOT NULL;

-- 说明：
-- 如果要测试PPT功能，需要：
-- 1. 确保video表有ppt_url字段
-- 2. 某个视频的ppt_url不为NULL
-- 3. 后端代码已重新编译
-- 4. 前端页面已刷新
