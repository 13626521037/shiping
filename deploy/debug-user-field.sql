-- 查看sys_user表结构
DESCRIBE sys_user;

-- 查看用户aaaa的完整信息
SELECT * FROM sys_user WHERE username = 'aaaa';

-- 手动更新用户为受限用户
UPDATE sys_user SET is_restricted = 1 WHERE username = 'aaaa';

-- 再次查看
SELECT id, username, nickname, is_restricted FROM sys_user WHERE username = 'aaaa';
