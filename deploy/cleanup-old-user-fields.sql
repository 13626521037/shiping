-- 清理 sys_user 表中的旧字段（role_id 和 is_admin）
-- 这些字段在多角色系统中已经不再使用

-- 检查字段是否存在
SELECT COLUMN_NAME 
FROM INFORMATION_SCHEMA.COLUMNS 
WHERE TABLE_SCHEMA = DATABASE() 
AND TABLE_NAME = 'sys_user' 
AND COLUMN_NAME IN ('role_id', 'is_admin');

-- 删除 role_id 字段（如果存在）
SET @sql = (SELECT IF(
    EXISTS(
        SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS 
        WHERE TABLE_SCHEMA = DATABASE() 
        AND TABLE_NAME = 'sys_user' 
        AND COLUMN_NAME = 'role_id'
    ),
    'ALTER TABLE sys_user DROP COLUMN role_id',
    'SELECT "role_id 字段不存在，跳过删除" as message'
));
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 删除 is_admin 字段（如果存在）
SET @sql = (SELECT IF(
    EXISTS(
        SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS 
        WHERE TABLE_SCHEMA = DATABASE() 
        AND TABLE_NAME = 'sys_user' 
        AND COLUMN_NAME = 'is_admin'
    ),
    'ALTER TABLE sys_user DROP COLUMN is_admin',
    'SELECT "is_admin 字段不存在，跳过删除" as message'
));
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 验证删除结果
SELECT COLUMN_NAME 
FROM INFORMATION_SCHEMA.COLUMNS 
WHERE TABLE_SCHEMA = DATABASE() 
AND TABLE_NAME = 'sys_user' 
AND COLUMN_NAME IN ('role_id', 'is_admin');

-- 如果上面的查询返回空结果，说明字段已成功删除
SELECT '清理完成！sys_user 表中的 role_id 和 is_admin 字段已删除' as status;
