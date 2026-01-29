-- 视频网站数据库初始化脚本
-- 创建数据库
CREATE DATABASE IF NOT EXISTS shipin DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE shipin;

-- 用户表
CREATE TABLE IF NOT EXISTS sys_user (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) NOT NULL UNIQUE COMMENT '用户名',
    password VARCHAR(100) NOT NULL COMMENT '密码',
    nickname VARCHAR(50) NOT NULL COMMENT '昵称',
    avatar VARCHAR(255) DEFAULT '/default-avatar.png' COMMENT '头像',
    email VARCHAR(100) COMMENT '邮箱',
    phone VARCHAR(20) COMMENT '手机号',
    gender TINYINT DEFAULT 0 COMMENT '性别 0-未知 1-男 2-女',
    signature VARCHAR(200) COMMENT '个性签名',
    status TINYINT DEFAULT 1 COMMENT '状态 0-禁用 1-正常',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP,
    update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted TINYINT DEFAULT 0,
    INDEX idx_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户表';

-- 视频分类表
CREATE TABLE IF NOT EXISTS category (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    parent_id BIGINT DEFAULT 0 COMMENT '父分类ID',
    name VARCHAR(50) NOT NULL COMMENT '分类名称',
    icon VARCHAR(255) COMMENT '图标',
    sort INT DEFAULT 0 COMMENT '排序',
    status TINYINT DEFAULT 1 COMMENT '状态 0-禁用 1-正常',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP,
    update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted TINYINT DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='视频分类表';

-- 视频表
CREATE TABLE IF NOT EXISTS video (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL COMMENT '上传用户ID',
    category_id BIGINT COMMENT '分类ID',
    title VARCHAR(100) NOT NULL COMMENT '标题',
    description TEXT COMMENT '简介',
    cover_url VARCHAR(255) COMMENT '封面URL',
    video_url VARCHAR(255) COMMENT '视频URL（单集视频使用）',
    duration BIGINT DEFAULT 0 COMMENT '时长(秒)',
    view_count BIGINT DEFAULT 0 COMMENT '播放量',
    like_count BIGINT DEFAULT 0 COMMENT '点赞数',
    coin_count BIGINT DEFAULT 0 COMMENT '投币数',
    collect_count BIGINT DEFAULT 0 COMMENT '收藏数',
    share_count BIGINT DEFAULT 0 COMMENT '分享数',
    comment_count BIGINT DEFAULT 0 COMMENT '评论数',
    danmaku_count BIGINT DEFAULT 0 COMMENT '弹幕数',
    is_series TINYINT DEFAULT 0 COMMENT '是否多集 0-单集 1-多集',
    episode_count INT DEFAULT 1 COMMENT '总集数',
    status TINYINT DEFAULT 0 COMMENT '状态 0-审核中 1-已发布 2-已下架',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP,
    update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted TINYINT DEFAULT 0,
    INDEX idx_user_id (user_id),
    INDEX idx_category_id (category_id),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='视频表';

-- 视频剧集表
CREATE TABLE IF NOT EXISTS video_episode (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    video_id BIGINT NOT NULL COMMENT '视频ID',
    episode_num INT NOT NULL COMMENT '集数',
    title VARCHAR(100) COMMENT '分集标题',
    video_url VARCHAR(255) NOT NULL COMMENT '视频URL',
    duration BIGINT DEFAULT 0 COMMENT '时长(秒)',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP,
    update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted TINYINT DEFAULT 0,
    INDEX idx_video_id (video_id),
    UNIQUE KEY uk_video_episode (video_id, episode_num)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='视频剧集表';

-- 评论表
CREATE TABLE IF NOT EXISTS comment (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    video_id BIGINT NOT NULL COMMENT '视频ID',
    user_id BIGINT NOT NULL COMMENT '评论用户ID',
    parent_id BIGINT COMMENT '父评论ID',
    reply_user_id BIGINT COMMENT '被回复用户ID',
    content TEXT NOT NULL COMMENT '评论内容',
    like_count BIGINT DEFAULT 0 COMMENT '点赞数',
    status TINYINT DEFAULT 1 COMMENT '状态 0-隐藏 1-正常',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP,
    update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted TINYINT DEFAULT 0,
    INDEX idx_video_id (video_id),
    INDEX idx_user_id (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='评论表';

-- 弹幕表
CREATE TABLE IF NOT EXISTS danmaku (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    video_id BIGINT NOT NULL COMMENT '视频ID',
    user_id BIGINT NOT NULL COMMENT '用户ID',
    content VARCHAR(200) NOT NULL COMMENT '弹幕内容',
    time DOUBLE NOT NULL COMMENT '出现时间(秒)',
    type TINYINT DEFAULT 1 COMMENT '类型 1-滚动 2-顶部 3-底部',
    color VARCHAR(20) DEFAULT '#FFFFFF' COMMENT '颜色',
    font_size INT DEFAULT 25 COMMENT '字体大小',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP,
    deleted TINYINT DEFAULT 0,
    INDEX idx_video_id (video_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='弹幕表';

-- 视频点赞表
CREATE TABLE IF NOT EXISTS video_like (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    video_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uk_video_user (video_id, user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='视频点赞表';

-- 收藏夹表
CREATE TABLE IF NOT EXISTS favorite (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    name VARCHAR(50) NOT NULL COMMENT '收藏夹名称',
    cover VARCHAR(255) COMMENT '封面',
    is_public TINYINT DEFAULT 1 COMMENT '0-私密 1-公开',
    video_count BIGINT DEFAULT 0 COMMENT '视频数量',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP,
    update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted TINYINT DEFAULT 0,
    INDEX idx_user_id (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='收藏夹表';

-- 视频收藏表
CREATE TABLE IF NOT EXISTS video_collect (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    video_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    favorite_id BIGINT COMMENT '收藏夹ID',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uk_video_user (video_id, user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='视频收藏表';

-- 用户关注表
CREATE TABLE IF NOT EXISTS user_follow (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL COMMENT '关注者ID',
    follow_user_id BIGINT NOT NULL COMMENT '被关注者ID',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uk_user_follow (user_id, follow_user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户关注表';

-- 观看历史表
CREATE TABLE IF NOT EXISTS video_history (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    video_id BIGINT NOT NULL,
    watch_duration BIGINT DEFAULT 0 COMMENT '观看时长(秒)',
    progress BIGINT DEFAULT 0 COMMENT '观看进度(秒)',
    last_episode INT DEFAULT 1 COMMENT '上次观看集数',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP,
    update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_user_id (user_id),
    UNIQUE KEY uk_user_video (user_id, video_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='观看历史表';

-- 管理员表
CREATE TABLE IF NOT EXISTS admin (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) NOT NULL UNIQUE COMMENT '用户名',
    password VARCHAR(100) NOT NULL COMMENT '密码',
    nickname VARCHAR(50) NOT NULL COMMENT '昵称',
    avatar VARCHAR(255) COMMENT '头像',
    role VARCHAR(20) DEFAULT 'admin' COMMENT '角色',
    status TINYINT DEFAULT 1 COMMENT '状态 0-禁用 1-正常',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP,
    update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='管理员表';

-- 初始化管理员 (密码: admin123)
INSERT IGNORE INTO admin (username, password, nickname, role) VALUES
('admin', '$2a$10$7JB720yubVSZvUI0rEqK/.VqGOZTH.ulu33dHOiBE8ByOhJIrdAu2', '超级管理员', 'super_admin');

-- 初始化分类数据
-- 按分类（一级分类）
INSERT IGNORE INTO category (id, parent_id, name, sort) VALUES
(1, 0, '人力资源', 1),
(2, 0, '财务管理', 2),
(3, 0, '电商运营', 3),
(4, 0, '总裁课堂', 4),
(5, 0, '职业素质', 5),
(6, 0, '市场营销', 6),
(7, 0, '客户服务', 7),
(8, 0, '采购物流', 8),
(9, 0, '综合管理', 9),
(10, 0, '生产管理', 10),
(11, 0, '党政教育', 11),
(12, 0, 'AI应用', 12),
(13, 0, '企业出海', 13),
(14, 0, '行政管理', 14);

-- 按岗位（二级分类）
INSERT IGNORE INTO category (id, parent_id, name, sort) VALUES
(101, 0, '创业者', 101),
(102, 0, '职场新手', 102),
(103, 0, '基层员工', 103),
(104, 0, '储备干部', 104),
(105, 0, '主管', 105),
(106, 0, '经理', 106),
(107, 0, '总监', 107),
(108, 0, '副总经理', 108),
(109, 0, '总经理', 109),
(110, 0, '董事长', 110);

