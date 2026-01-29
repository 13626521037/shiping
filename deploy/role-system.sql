-- 角色权限系统
-- 1. 创建角色表
-- 2. 创建角色-视频权限关联表
-- 3. 修改用户表添加role_id字段
-- 4. 修改用户注册逻辑,默认is_restricted=1

USE shipin;

-- 1. 创建角色表
CREATE TABLE IF NOT EXISTS `role` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '角色ID',
  `name` VARCHAR(50) NOT NULL COMMENT '角色名称',
  `description` VARCHAR(200) DEFAULT NULL COMMENT '角色描述',
  `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted` TINYINT DEFAULT 0 COMMENT '是否删除 0-否 1-是',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='角色表';

-- 2. 创建角色-视频权限关联表
CREATE TABLE IF NOT EXISTS `role_video_permission` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `role_id` BIGINT NOT NULL COMMENT '角色ID',
  `video_id` BIGINT NOT NULL COMMENT '视频ID',
  `create_time` DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_role_video` (`role_id`, `video_id`),
  KEY `idx_role_id` (`role_id`),
  KEY `idx_video_id` (`video_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='角色视频权限表';

-- 3. 检查sys_user表是否有role_id字段,如果没有则添加
SET @col_exists = 0;
SELECT COUNT(*) INTO @col_exists 
FROM information_schema.COLUMNS 
WHERE TABLE_SCHEMA = 'shipin' 
  AND TABLE_NAME = 'sys_user' 
  AND COLUMN_NAME = 'role_id';

SET @sql = IF(@col_exists = 0,
  'ALTER TABLE `sys_user` ADD COLUMN `role_id` BIGINT DEFAULT NULL COMMENT ''角色ID'' AFTER `is_restricted`',
  'SELECT ''role_id column already exists'' AS message');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 4. 添加外键索引
ALTER TABLE `sys_user` ADD INDEX `idx_role_id` (`role_id`);

-- 5. 插入默认角色
INSERT INTO `role` (`id`, `name`, `description`) VALUES 
(1, '普通用户', '默认角色,需要管理员分配视频权限'),
(2, '高级用户', '可以观看更多视频的用户'),
(3, 'VIP用户', '可以观看所有视频的用户')
ON DUPLICATE KEY UPDATE name=VALUES(name);

-- 6. 将现有用户设置为受限用户(如果还没设置)
UPDATE `sys_user` SET `is_restricted` = 1 WHERE `is_restricted` IS NULL OR `is_restricted` = 0;

-- 7. 为现有用户分配默认角色(如果还没有角色)
UPDATE `sys_user` SET `role_id` = 1 WHERE `role_id` IS NULL;

SELECT '✓ 角色权限系统创建完成！' AS message;
SELECT '说明：' AS '';
SELECT '1. 已创建role表(角色表)' AS '';
SELECT '2. 已创建role_video_permission表(角色视频权限表)' AS '';
SELECT '3. 已为sys_user表添加role_id字段' AS '';
SELECT '4. 已插入3个默认角色' AS '';
SELECT '5. 现有用户已设置为受限用户并分配默认角色' AS '';
