-- ============================================
-- 服务器部署数据库更新脚本
-- 执行顺序：按照编号依次执行
-- ============================================

-- 1. 给 sys_user 表添加 is_restricted 字段（用户权限控制）
ALTER TABLE sys_user ADD COLUMN is_restricted TINYINT DEFAULT 0 COMMENT '是否受限用户 0-不受限(可看所有视频) 1-受限(只能看授权视频)';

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

-- 3. 给 video 表添加讲师相关字段（如果还没有）
ALTER TABLE video ADD COLUMN IF NOT EXISTS teacher_name VARCHAR(100) COMMENT '讲师姓名';
ALTER TABLE video ADD COLUMN IF NOT EXISTS teacher_avatar VARCHAR(500) COMMENT '讲师头像';
ALTER TABLE video ADD COLUMN IF NOT EXISTS teacher_intro TEXT COMMENT '讲师简介';
ALTER TABLE video ADD COLUMN IF NOT EXISTS course_intro TEXT COMMENT '课程简介';
ALTER TABLE video ADD COLUMN IF NOT EXISTS course_outline TEXT COMMENT '课程大纲';
ALTER TABLE video ADD COLUMN IF NOT EXISTS tags VARCHAR(500) COMMENT '标签(用+分隔,如:经理+总监)';

-- 4. 给 video 表添加可见性控制字段（如果还没有）
ALTER TABLE video ADD COLUMN IF NOT EXISTS visibility_mode TINYINT DEFAULT 0 COMMENT '可见性模式 0-所有人可见 1-仅授权用户可见';

-- 5. 更新现有视频的 visibility_mode 为 0（确保兼容性）
UPDATE video SET visibility_mode = 0 WHERE visibility_mode IS NULL;

-- 6. 更新岗位分类数据（8个父级岗位，每个8个子岗位）
-- 先删除旧的岗位分类（ID >= 100）
DELETE FROM category WHERE id >= 100;

-- 插入新的岗位分类
INSERT INTO category (id, name, parent_id, sort, icon, description) VALUES
-- 父级岗位 (101-108)
(101, '基础岗位', 0, 1, NULL, '基础岗位分类'),
(102, '人力资源', 0, 2, NULL, '人力资源岗位'),
(103, '行政管理', 0, 3, NULL, '行政管理岗位'),
(104, '生产管理', 0, 4, NULL, '生产管理岗位'),
(105, '市场营销', 0, 5, NULL, '市场营销岗位'),
(106, '财务管理', 0, 6, NULL, '财务管理岗位'),
(107, '采购物流', 0, 7, NULL, '采购物流岗位'),
(108, '电商运营', 0, 8, NULL, '电商运营岗位'),

-- 基础岗位子分类 (101下的8个)
(1011, '创业者', 101, 1, NULL, NULL),
(1012, '职场新手', 101, 2, NULL, NULL),
(1013, '基层员工', 101, 3, NULL, NULL),
(1014, '储备干部', 101, 4, NULL, NULL),
(1015, '主管', 101, 5, NULL, NULL),
(1016, '经理', 101, 6, NULL, NULL),
(1017, '总监', 101, 7, NULL, NULL),
(1018, '副总经理', 101, 8, NULL, NULL),

-- 人力资源子分类 (102下的8个)
(1021, '创业者', 102, 1, NULL, NULL),
(1022, '职场新手', 102, 2, NULL, NULL),
(1023, '基层员工', 102, 3, NULL, NULL),
(1024, '储备干部', 102, 4, NULL, NULL),
(1025, '主管', 102, 5, NULL, NULL),
(1026, '经理', 102, 6, NULL, NULL),
(1027, '总监', 102, 7, NULL, NULL),
(1028, '副总经理', 102, 8, NULL, NULL),

-- 行政管理子分类 (103下的8个)
(1031, '创业者', 103, 1, NULL, NULL),
(1032, '职场新手', 103, 2, NULL, NULL),
(1033, '基层员工', 103, 3, NULL, NULL),
(1034, '储备干部', 103, 4, NULL, NULL),
(1035, '主管', 103, 5, NULL, NULL),
(1036, '经理', 103, 6, NULL, NULL),
(1037, '总监', 103, 7, NULL, NULL),
(1038, '副总经理', 103, 8, NULL, NULL),

-- 生产管理子分类 (104下的8个)
(1041, '创业者', 104, 1, NULL, NULL),
(1042, '职场新手', 104, 2, NULL, NULL),
(1043, '基层员工', 104, 3, NULL, NULL),
(1044, '储备干部', 104, 4, NULL, NULL),
(1045, '主管', 104, 5, NULL, NULL),
(1046, '经理', 104, 6, NULL, NULL),
(1047, '总监', 104, 7, NULL, NULL),
(1048, '副总经理', 104, 8, NULL, NULL),

-- 市场营销子分类 (105下的8个)
(1051, '创业者', 105, 1, NULL, NULL),
(1052, '职场新手', 105, 2, NULL, NULL),
(1053, '基层员工', 105, 3, NULL, NULL),
(1054, '储备干部', 105, 4, NULL, NULL),
(1055, '主管', 105, 5, NULL, NULL),
(1056, '经理', 105, 6, NULL, NULL),
(1057, '总监', 105, 7, NULL, NULL),
(1058, '副总经理', 105, 8, NULL, NULL),

-- 财务管理子分类 (106下的8个)
(1061, '创业者', 106, 1, NULL, NULL),
(1062, '职场新手', 106, 2, NULL, NULL),
(1063, '基层员工', 106, 3, NULL, NULL),
(1064, '储备干部', 106, 4, NULL, NULL),
(1065, '主管', 106, 5, NULL, NULL),
(1066, '经理', 106, 6, NULL, NULL),
(1067, '总监', 106, 7, NULL, NULL),
(1068, '副总经理', 106, 8, NULL, NULL),

-- 采购物流子分类 (107下的8个)
(1071, '创业者', 107, 1, NULL, NULL),
(1072, '职场新手', 107, 2, NULL, NULL),
(1073, '基层员工', 107, 3, NULL, NULL),
(1074, '储备干部', 107, 4, NULL, NULL),
(1075, '主管', 107, 5, NULL, NULL),
(1076, '经理', 107, 6, NULL, NULL),
(1077, '总监', 107, 7, NULL, NULL),
(1078, '副总经理', 107, 8, NULL, NULL),

-- 电商运营子分类 (108下的8个)
(1081, '创业者', 108, 1, NULL, NULL),
(1082, '职场新手', 108, 2, NULL, NULL),
(1083, '基层员工', 108, 3, NULL, NULL),
(1084, '储备干部', 108, 4, NULL, NULL),
(1085, '主管', 108, 5, NULL, NULL),
(1086, '经理', 108, 6, NULL, NULL),
(1087, '总监', 108, 7, NULL, NULL),
(1088, '副总经理', 108, 8, NULL, NULL);

-- 7. 验证更新
SELECT '=== 验证 sys_user 表 ===' AS info;
SELECT COUNT(*) AS user_count, 
       SUM(CASE WHEN is_restricted = 1 THEN 1 ELSE 0 END) AS restricted_users
FROM sys_user;

SELECT '=== 验证 user_video_permission 表 ===' AS info;
SELECT COUNT(*) AS permission_count FROM user_video_permission;

SELECT '=== 验证 video 表字段 ===' AS info;
SELECT COUNT(*) AS video_count,
       SUM(CASE WHEN teacher_name IS NOT NULL THEN 1 ELSE 0 END) AS videos_with_teacher,
       SUM(CASE WHEN tags IS NOT NULL THEN 1 ELSE 0 END) AS videos_with_tags
FROM video;

SELECT '=== 验证岗位分类 ===' AS info;
SELECT COUNT(*) AS parent_positions FROM category WHERE parent_id = 0 AND id >= 100;
SELECT COUNT(*) AS child_positions FROM category WHERE parent_id >= 100;

SELECT '部署更新完成!' AS status;
