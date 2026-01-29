-- 视频权限控制功能数据库脚本

-- 1. 修改 video 表，增加权限控制字段（如果字段不存在则添加）
-- 检查字段是否存在，不存在则添加
SET @col_exists = (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS 
    WHERE TABLE_SCHEMA = DATABASE() 
    AND TABLE_NAME = 'video' 
    AND COLUMN_NAME = 'need_permission');

SET @sql = IF(@col_exists = 0, 
    'ALTER TABLE video ADD COLUMN need_permission TINYINT DEFAULT 0 COMMENT ''是否需要权限：0-公开，1-需要权限''', 
    'SELECT ''Column need_permission already exists'' AS message');

PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 2. 创建用户视频权限表
CREATE TABLE IF NOT EXISTS user_video_permission (
  id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '主键ID',
  user_id BIGINT NOT NULL COMMENT '用户ID',
  video_id BIGINT NOT NULL COMMENT '视频ID',
  create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  UNIQUE KEY uk_user_video (user_id, video_id) COMMENT '用户视频唯一索引',
  INDEX idx_user_id (user_id) COMMENT '用户ID索引',
  INDEX idx_video_id (video_id) COMMENT '视频ID索引'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户视频权限表';

-- 3. 查看表结构
SELECT 
    COLUMN_NAME as '字段名',
    COLUMN_TYPE as '类型',
    IS_NULLABLE as '可空',
    COLUMN_DEFAULT as '默认值',
    COLUMN_COMMENT as '注释'
FROM INFORMATION_SCHEMA.COLUMNS 
WHERE TABLE_SCHEMA = DATABASE() 
AND TABLE_NAME = 'user_video_permission';
