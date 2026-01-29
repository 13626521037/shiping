-- 为视频表添加PPT字段

-- 1. 添加 ppt_url 字段
ALTER TABLE video ADD COLUMN ppt_url VARCHAR(500) DEFAULT NULL COMMENT 'PPT文件URL' AFTER video_url;

-- 2. 查看表结构
DESC video;

-- 3. 查看修改结果
SELECT id, title, video_url, ppt_url FROM video LIMIT 5;

-- 说明：
-- ppt_url 字段用于存储PPT文件的URL
-- 如果视频有PPT，用户可以在详情页下载或查看
