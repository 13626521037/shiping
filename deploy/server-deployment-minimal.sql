-- ============================================
-- 服务器部署数据库更新脚本（精简版）
-- 只包含必需的字段更新，不包含岗位分类数据
-- ============================================

-- 1. 给 sys_user 表添加 is_restricted 字段（用户权限控制）
-- 先检查字段是否存在，不存在才添加
SET @dbname = DATABASE();
SET @tablename = 'sys_user';
SET @columnname = 'is_restricted';
SET @preparedStatement = (SELECT IF(
  (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
   WHERE TABLE_SCHEMA = @dbname
     AND TABLE_NAME = @tablename
     AND COLUMN_NAME = @columnname) > 0,
  'SELECT 1',
  'ALTER TABLE sys_user ADD COLUMN is_restricted TINYINT DEFAULT 0 COMMENT ''是否受限用户 0-不受限(可看所有视频) 1-受限(只能看授权视频)'''
));
PREPARE alterIfNotExists FROM @preparedStatement;
EXECUTE alterIfNotExists;
DEALLOCATE PREPARE alterIfNotExists;

-- 2. 创建用户视频权限表
CREATE TABLE IF NOT EXISTS user_video_permission (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL COMMENT '用户ID',
    video_id BIGINT NOT NULL COMMENT '视频ID',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '授权时间',
    UNIQUE KEY uk_user_video (user_id, video_id),
    KEY idx_user_id (user_id),
    KEY idx_video_id (video_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户视频权限表';

-- 3. 给 video 表添加讲师相关字段（逐个检查）
-- teacher_name
SET @columnname = 'teacher_name';
SET @preparedStatement = (SELECT IF(
  (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
   WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'video' AND COLUMN_NAME = @columnname) > 0,
  'SELECT 1',
  'ALTER TABLE video ADD COLUMN teacher_name VARCHAR(100) COMMENT ''讲师姓名'''
));
PREPARE alterIfNotExists FROM @preparedStatement;
EXECUTE alterIfNotExists;
DEALLOCATE PREPARE alterIfNotExists;

-- teacher_avatar
SET @columnname = 'teacher_avatar';
SET @preparedStatement = (SELECT IF(
  (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
   WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'video' AND COLUMN_NAME = @columnname) > 0,
  'SELECT 1',
  'ALTER TABLE video ADD COLUMN teacher_avatar VARCHAR(500) COMMENT ''讲师头像'''
));
PREPARE alterIfNotExists FROM @preparedStatement;
EXECUTE alterIfNotExists;
DEALLOCATE PREPARE alterIfNotExists;

-- teacher_intro
SET @columnname = 'teacher_intro';
SET @preparedStatement = (SELECT IF(
  (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
   WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'video' AND COLUMN_NAME = @columnname) > 0,
  'SELECT 1',
  'ALTER TABLE video ADD COLUMN teacher_intro TEXT COMMENT ''讲师简介'''
));
PREPARE alterIfNotExists FROM @preparedStatement;
EXECUTE alterIfNotExists;
DEALLOCATE PREPARE alterIfNotExists;

-- course_intro
SET @columnname = 'course_intro';
SET @preparedStatement = (SELECT IF(
  (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
   WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'video' AND COLUMN_NAME = @columnname) > 0,
  'SELECT 1',
  'ALTER TABLE video ADD COLUMN course_intro TEXT COMMENT ''课程简介'''
));
PREPARE alterIfNotExists FROM @preparedStatement;
EXECUTE alterIfNotExists;
DEALLOCATE PREPARE alterIfNotExists;

-- course_outline
SET @columnname = 'course_outline';
SET @preparedStatement = (SELECT IF(
  (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
   WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'video' AND COLUMN_NAME = @columnname) > 0,
  'SELECT 1',
  'ALTER TABLE video ADD COLUMN course_outline TEXT COMMENT ''课程大纲'''
));
PREPARE alterIfNotExists FROM @preparedStatement;
EXECUTE alterIfNotExists;
DEALLOCATE PREPARE alterIfNotExists;

-- tags
SET @columnname = 'tags';
SET @preparedStatement = (SELECT IF(
  (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
   WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'video' AND COLUMN_NAME = @columnname) > 0,
  'SELECT 1',
  'ALTER TABLE video ADD COLUMN tags VARCHAR(500) COMMENT ''标签(用+分隔,如:经理+总监)'''
));
PREPARE alterIfNotExists FROM @preparedStatement;
EXECUTE alterIfNotExists;
DEALLOCATE PREPARE alterIfNotExists;

-- 4. 给 video 表添加可见性控制字段
SET @columnname = 'visibility_mode';
SET @preparedStatement = (SELECT IF(
  (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
   WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'video' AND COLUMN_NAME = @columnname) > 0,
  'SELECT 1',
  'ALTER TABLE video ADD COLUMN visibility_mode TINYINT DEFAULT 0 COMMENT ''可见性模式 0-所有人可见 1-仅授权用户可见'''
));
PREPARE alterIfNotExists FROM @preparedStatement;
EXECUTE alterIfNotExists;
DEALLOCATE PREPARE alterIfNotExists;

-- 5. 更新现有视频的 visibility_mode 为 0（确保兼容性）
UPDATE video SET visibility_mode = 0 WHERE visibility_mode IS NULL;

-- 6. 验证更新
SELECT '=== 验证 sys_user 表 ===' AS info;
SELECT COUNT(*) as has_is_restricted 
FROM INFORMATION_SCHEMA.COLUMNS 
WHERE TABLE_SCHEMA = DATABASE() 
  AND TABLE_NAME = 'sys_user' 
  AND COLUMN_NAME = 'is_restricted';

SELECT '=== 验证 user_video_permission 表 ===' AS info;
SELECT COUNT(*) as table_exists 
FROM INFORMATION_SCHEMA.TABLES 
WHERE TABLE_SCHEMA = DATABASE() 
  AND TABLE_NAME = 'user_video_permission';

SELECT '=== 验证 video 表新增字段 ===' AS info;
SELECT COLUMN_NAME, COLUMN_TYPE, COLUMN_COMMENT 
FROM INFORMATION_SCHEMA.COLUMNS 
WHERE TABLE_SCHEMA = DATABASE() 
  AND TABLE_NAME = 'video' 
  AND COLUMN_NAME IN ('teacher_name', 'teacher_avatar', 'teacher_intro', 'course_intro', 'course_outline', 'tags', 'visibility_mode');

SELECT '部署更新完成!' AS status;
