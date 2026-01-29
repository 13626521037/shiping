-- 视频可见性控制功能 - 数据库脚本
-- 执行时间：2026-01-17

USE shipin;

-- 1. 给 video 表添加可见性模式字段
ALTER TABLE video ADD COLUMN visibility_mode TINYINT DEFAULT 0 COMMENT '可见性模式 0-所有人可见 1-仅授权用户可见';

-- 2. 为可见性字段添加索引（提高查询性能）
CREATE INDEX idx_visibility_mode ON video(visibility_mode);

-- 3. 更新现有数据（所有现有视频默认为"所有人可见"）
UPDATE video SET visibility_mode = 0 WHERE visibility_mode IS NULL;

-- 4. 复用现有的 user_video_permission 表
-- 该表同时用于：
-- - 视频权限控制（need_permission=1 时）
-- - 视频可见性控制（visibility_mode=1 时）
-- 不需要新建表

-- 验证
SELECT '数据库更新完成！' AS status;
SELECT COUNT(*) AS total_videos, 
       SUM(CASE WHEN visibility_mode = 0 THEN 1 ELSE 0 END) AS public_videos,
       SUM(CASE WHEN visibility_mode = 1 THEN 1 ELSE 0 END) AS restricted_videos
FROM video;
