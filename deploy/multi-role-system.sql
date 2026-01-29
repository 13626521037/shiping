-- 多角色系统：用户可以拥有多个角色，角色可以标识为管理员角色

-- 1. 为 role 表添加 is_admin 字段，标识是否是管理员角色
ALTER TABLE role ADD COLUMN is_admin TINYINT(1) DEFAULT 0 COMMENT '是否是管理员角色 0-否 1-是';

-- 2. 创建用户-角色关联表（多对多关系）
CREATE TABLE IF NOT EXISTS user_role (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL COMMENT '用户ID',
    role_id BIGINT NOT NULL COMMENT '角色ID',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    UNIQUE KEY uk_user_role (user_id, role_id),
    KEY idx_user_id (user_id),
    KEY idx_role_id (role_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户角色关联表';

-- 3. 迁移现有数据：将 sys_user 表的 role_id 迁移到 user_role 表
INSERT INTO user_role (user_id, role_id)
SELECT id, role_id FROM sys_user WHERE role_id IS NOT NULL;

-- 4. 创建一个默认的管理员角色
INSERT INTO role (name, description, is_admin, create_time) 
VALUES ('后台管理员', '可以登录后台管理系统的管理员角色', 1, NOW())
ON DUPLICATE KEY UPDATE is_admin = 1;

-- 5. 查看角色列表
SELECT id, name, description, is_admin FROM role;

-- 6. 查看用户角色关联
SELECT ur.id, ur.user_id, u.username, ur.role_id, r.name as role_name, r.is_admin
FROM user_role ur
LEFT JOIN sys_user u ON ur.user_id = u.id
LEFT JOIN role r ON ur.role_id = r.id;

-- 说明：
-- 1. 用户可以拥有多个角色（通过 user_role 表关联）
-- 2. 角色可以标识为管理员角色（is_admin = 1）
-- 3. 如果用户拥有任意一个管理员角色，就可以登录后台管理系统
-- 4. 用户的视频权限 = 所有角色的视频权限的并集
