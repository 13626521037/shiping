-- 给用户表添加受限标记字段
USE shipin;

-- 添加 is_restricted 字段
ALTER TABLE sys_user ADD COLUMN is_restricted TINYINT DEFAULT 0 COMMENT '是否受限用户 0-不受限(可看所有视频) 1-受限(只能看授权视频)';

-- 为字段添加索引
CREATE INDEX idx_is_restricted ON sys_user(is_restricted);

-- 验证
SELECT '字段添加完成！' AS message;
SELECT 
    COUNT(*) AS total_users,
    SUM(CASE WHEN is_restricted = 0 THEN 1 ELSE 0 END) AS unrestricted_users,
    SUM(CASE WHEN is_restricted = 1 THEN 1 ELSE 0 END) AS restricted_users
FROM sys_user;
