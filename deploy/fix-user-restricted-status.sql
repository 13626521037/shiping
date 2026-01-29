-- 修复用户受限状态字段
-- 此脚本确保所有必需的数据库字段都存在

USE shipin;

-- 1. 检查并添加 sys_user.is_restricted 字段
SET @column_exists = (
    SELECT COUNT(*)
    FROM INFORMATION_SCHEMA.COLUMNS
    WHERE TABLE_SCHEMA = 'shipin'
    AND TABLE_NAME = 'sys_user'
    AND COLUMN_NAME = 'is_restricted'
);

SET @sql = IF(@column_exists = 0,
    'ALTER TABLE sys_user ADD COLUMN is_restricted TINYINT DEFAULT 0 COMMENT ''是否受限用户 0-不受限 1-受限'' AFTER status',
    'SELECT ''Column is_restricted already exists'' AS message'
);

PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 2. 检查并创建 user_video_permission 表
CREATE TABLE IF NOT EXISTS user_video_permission (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL COMMENT '用户ID',
    video_id BIGINT NOT NULL COMMENT '视频ID',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    UNIQUE KEY uk_user_video (user_id, video_id),
    KEY idx_user_id (user_id),
    KEY idx_video_id (video_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户视频权限表';

-- 3. 检查并添加 video.teacher_name 字段
SET @column_exists = (
    SELECT COUNT(*)
    FROM INFORMATION_SCHEMA.COLUMNS
    WHERE TABLE_SCHEMA = 'shipin'
    AND TABLE_NAME = 'video'
    AND COLUMN_NAME = 'teacher_name'
);

SET @sql = IF(@column_exists = 0,
    'ALTER TABLE video ADD COLUMN teacher_name VARCHAR(100) COMMENT ''讲师姓名'' AFTER description',
    'SELECT ''Column teacher_name already exists'' AS message'
);

PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 4. 检查并添加 video.teacher_avatar 字段
SET @column_exists = (
    SELECT COUNT(*)
    FROM INFORMATION_SCHEMA.COLUMNS
    WHERE TABLE_SCHEMA = 'shipin'
    AND TABLE_NAME = 'video'
    AND COLUMN_NAME = 'teacher_avatar'
);

SET @sql = IF(@column_exists = 0,
    'ALTER TABLE video ADD COLUMN teacher_avatar VARCHAR(255) COMMENT ''讲师头像'' AFTER teacher_name',
    'SELECT ''Column teacher_avatar already exists'' AS message'
);

PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 5. 检查并添加 video.teacher_intro 字段
SET @column_exists = (
    SELECT COUNT(*)
    FROM INFORMATION_SCHEMA.COLUMNS
    WHERE TABLE_SCHEMA = 'shipin'
    AND TABLE_NAME = 'video'
    AND COLUMN_NAME = 'teacher_intro'
);

SET @sql = IF(@column_exists = 0,
    'ALTER TABLE video ADD COLUMN teacher_intro TEXT COMMENT ''讲师简介'' AFTER teacher_avatar',
    'SELECT ''Column teacher_intro already exists'' AS message'
);

PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 6. 检查并添加 video.course_intro 字段
SET @column_exists = (
    SELECT COUNT(*)
    FROM INFORMATION_SCHEMA.COLUMNS
    WHERE TABLE_SCHEMA = 'shipin'
    AND TABLE_NAME = 'video'
    AND COLUMN_NAME = 'course_intro'
);

SET @sql = IF(@column_exists = 0,
    'ALTER TABLE video ADD COLUMN course_intro TEXT COMMENT ''课程简介'' AFTER teacher_intro',
    'SELECT ''Column course_intro already exists'' AS message'
);

PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 7. 检查并添加 video.course_outline 字段
SET @column_exists = (
    SELECT COUNT(*)
    FROM INFORMATION_SCHEMA.COLUMNS
    WHERE TABLE_SCHEMA = 'shipin'
    AND TABLE_NAME = 'video'
    AND COLUMN_NAME = 'course_outline'
);

SET @sql = IF(@column_exists = 0,
    'ALTER TABLE video ADD COLUMN course_outline TEXT COMMENT ''课程大纲'' AFTER course_intro',
    'SELECT ''Column course_outline already exists'' AS message'
);

PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 8. 检查并添加 video.tags 字段
SET @column_exists = (
    SELECT COUNT(*)
    FROM INFORMATION_SCHEMA.COLUMNS
    WHERE TABLE_SCHEMA = 'shipin'
    AND TABLE_NAME = 'video'
    AND COLUMN_NAME = 'tags'
);

SET @sql = IF(@column_exists = 0,
    'ALTER TABLE video ADD COLUMN tags VARCHAR(255) COMMENT ''岗位标签，多个用+分隔'' AFTER course_outline',
    'SELECT ''Column tags already exists'' AS message'
);

PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 9. 检查并添加 video.need_permission 字段
SET @column_exists = (
    SELECT COUNT(*)
    FROM INFORMATION_SCHEMA.COLUMNS
    WHERE TABLE_SCHEMA = 'shipin'
    AND TABLE_NAME = 'video'
    AND COLUMN_NAME = 'need_permission'
);

SET @sql = IF(@column_exists = 0,
    'ALTER TABLE video ADD COLUMN need_permission TINYINT DEFAULT 0 COMMENT ''是否需要权限 0-不需要 1-需要'' AFTER episode_count',
    'SELECT ''Column need_permission already exists'' AS message'
);

PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 10. 检查并添加 video.visibility_mode 字段
SET @column_exists = (
    SELECT COUNT(*)
    FROM INFORMATION_SCHEMA.COLUMNS
    WHERE TABLE_SCHEMA = 'shipin'
    AND TABLE_NAME = 'video'
    AND COLUMN_NAME = 'visibility_mode'
);

SET @sql = IF(@column_exists = 0,
    'ALTER TABLE video ADD COLUMN visibility_mode TINYINT DEFAULT 0 COMMENT ''可见性模式 0-公开 1-需要权限'' AFTER tags',
    'SELECT ''Column visibility_mode already exists'' AS message'
);

PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 11. 更新所有现有用户的 is_restricted 为 0（如果为 NULL）
UPDATE sys_user SET is_restricted = 0 WHERE is_restricted IS NULL;

-- 12. 更新所有现有视频的 need_permission 为 0（如果为 NULL）
UPDATE video SET need_permission = 0 WHERE need_permission IS NULL;

-- 13. 更新所有现有视频的 visibility_mode 为 0（如果为 NULL）
UPDATE video SET visibility_mode = 0 WHERE visibility_mode IS NULL;

-- 验证结果
SELECT '=== 验证结果 ===' AS message;

SELECT 
    CASE 
        WHEN COUNT(*) > 0 THEN 'OK: sys_user.is_restricted 字段存在'
        ELSE 'ERROR: sys_user.is_restricted 字段不存在'
    END AS check_result
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_SCHEMA = 'shipin'
AND TABLE_NAME = 'sys_user'
AND COLUMN_NAME = 'is_restricted';

SELECT 
    CASE 
        WHEN COUNT(*) > 0 THEN 'OK: user_video_permission 表存在'
        ELSE 'ERROR: user_video_permission 表不存在'
    END AS check_result
FROM INFORMATION_SCHEMA.TABLES
WHERE TABLE_SCHEMA = 'shipin'
AND TABLE_NAME = 'user_video_permission';

SELECT 
    CASE 
        WHEN COUNT(*) = 4 THEN 'OK: video 表所有新字段都存在'
        ELSE CONCAT('WARNING: video 表只有 ', COUNT(*), ' 个新字段（需要4个）')
    END AS check_result
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_SCHEMA = 'shipin'
AND TABLE_NAME = 'video'
AND COLUMN_NAME IN ('teacher_name', 'tags', 'need_permission', 'visibility_mode');

SELECT '=== 用户状态统计 ===' AS message;
SELECT 
    is_restricted,
    COUNT(*) as user_count,
    CASE is_restricted
        WHEN 0 THEN '普通用户'
        WHEN 1 THEN '受限用户'
        ELSE '未知状态'
    END as status_name
FROM sys_user
GROUP BY is_restricted;

SELECT '=== 权限记录统计 ===' AS message;
SELECT COUNT(*) as permission_count FROM user_video_permission;
