-- 检查 sys_user 表结构
SHOW COLUMNS FROM sys_user LIKE 'is_restricted';

-- 检查 user_video_permission 表是否存在
SHOW TABLES LIKE 'user_video_permission';

-- 检查 user_video_permission 表结构
SHOW CREATE TABLE user_video_permission;

-- 检查 video 表的新字段
SHOW COLUMNS FROM video WHERE Field IN ('teacher_name', 'tags', 'visibility_mode');

-- 查看所有用户的 is_restricted 状态
SELECT id, username, nickname, is_restricted FROM sys_user LIMIT 10;

-- 查看 user_video_permission 表数据
SELECT * FROM user_video_permission LIMIT 10;
