-- 安全更新视频表，只添加不存在的字段
USE shipin;

-- 添加 teacher_name 字段（如果不存在）
SET @col_exists = 0;
SELECT COUNT(*) INTO @col_exists 
FROM INFORMATION_SCHEMA.COLUMNS 
WHERE TABLE_SCHEMA = 'shipin' AND TABLE_NAME = 'video' AND COLUMN_NAME = 'teacher_name';

SET @sql = IF(@col_exists = 0, 
    'ALTER TABLE video ADD COLUMN teacher_name VARCHAR(50) COMMENT ''讲师姓名'' AFTER description',
    'SELECT ''teacher_name 字段已存在'' AS message');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 添加 teacher_avatar 字段（如果不存在）
SET @col_exists = 0;
SELECT COUNT(*) INTO @col_exists 
FROM INFORMATION_SCHEMA.COLUMNS 
WHERE TABLE_SCHEMA = 'shipin' AND TABLE_NAME = 'video' AND COLUMN_NAME = 'teacher_avatar';

SET @sql = IF(@col_exists = 0, 
    'ALTER TABLE video ADD COLUMN teacher_avatar VARCHAR(255) COMMENT ''讲师头像'' AFTER teacher_name',
    'SELECT ''teacher_avatar 字段已存在'' AS message');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 添加 teacher_intro 字段（如果不存在）
SET @col_exists = 0;
SELECT COUNT(*) INTO @col_exists 
FROM INFORMATION_SCHEMA.COLUMNS 
WHERE TABLE_SCHEMA = 'shipin' AND TABLE_NAME = 'video' AND COLUMN_NAME = 'teacher_intro';

SET @sql = IF(@col_exists = 0, 
    'ALTER TABLE video ADD COLUMN teacher_intro TEXT COMMENT ''讲师简介'' AFTER teacher_avatar',
    'SELECT ''teacher_intro 字段已存在'' AS message');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 添加 course_intro 字段（如果不存在）
SET @col_exists = 0;
SELECT COUNT(*) INTO @col_exists 
FROM INFORMATION_SCHEMA.COLUMNS 
WHERE TABLE_SCHEMA = 'shipin' AND TABLE_NAME = 'video' AND COLUMN_NAME = 'course_intro';

SET @sql = IF(@col_exists = 0, 
    'ALTER TABLE video ADD COLUMN course_intro TEXT COMMENT ''课程简介'' AFTER teacher_intro',
    'SELECT ''course_intro 字段已存在'' AS message');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 添加 course_outline 字段（如果不存在）
SET @col_exists = 0;
SELECT COUNT(*) INTO @col_exists 
FROM INFORMATION_SCHEMA.COLUMNS 
WHERE TABLE_SCHEMA = 'shipin' AND TABLE_NAME = 'video' AND COLUMN_NAME = 'course_outline';

SET @sql = IF(@col_exists = 0, 
    'ALTER TABLE video ADD COLUMN course_outline TEXT COMMENT ''课程大纲'' AFTER course_intro',
    'SELECT ''course_outline 字段已存在'' AS message');
PREPARE stmt FROM @sql;
EXECUT