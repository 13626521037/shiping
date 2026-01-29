-- 完整数据库更新脚本
-- 用于将旧版本数据库更新到最新版本
USE shipin;

-- ========== 1. 更新视频表，添加新字段 ==========
-- 添加讲师和课程相关字段（如果不存在则添加）

-- 检查并添加 teacher_name 字段
SET @exist := (SELECT COUNT(*) FROM information_schema.columns WHERE table_schema = 'shipin' AND table_name = 'video' AND column_name = 'teacher_name');
SET @sql := IF(@exist = 0, 'ALTER TABLE video ADD COLUMN teacher_name VARCHAR(50) COMMENT ''讲师姓名'' AFTER description', 'SELECT ''teacher_name already exists''');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 检查并添加 teacher_avatar 字段
SET @exist := (SELECT COUNT(*) FROM information_schema.columns WHERE table_schema = 'shipin' AND table_name = 'video' AND column_name = 'teacher_avatar');
SET @sql := IF(@exist = 0, 'ALTER TABLE video ADD COLUMN teacher_avatar VARCHAR(255) COMMENT ''讲师头像'' AFTER teacher_name', 'SELECT ''teacher_avatar already exists''');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 检查并添加 teacher_intro 字段
SET @exist := (SELECT COUNT(*) FROM information_schema.columns WHERE table_schema = 'shipin' AND table_name = 'video' AND column_name = 'teacher_intro');
SET @sql := IF(@exist = 0, 'ALTER TABLE video ADD COLUMN teacher_intro TEXT COMMENT ''讲师简介'' AFTER teacher_avatar', 'SELECT ''teacher_intro already exists''');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 检查并添加 course_intro 字段
SET @exist := (SELECT COUNT(*) FROM information_schema.columns WHERE table_schema = 'shipin' AND table_name = 'video' AND column_name = 'course_intro');
SET @sql := IF(@exist = 0, 'ALTER TABLE video ADD COLUMN course_intro TEXT COMMENT ''课程简介'' AFTER teacher_intro', 'SELECT ''course_intro already exists''');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 检查并添加 course_outline 字段
SET @exist := (SELECT COUNT(*) FROM information_schema.columns WHERE table_schema = 'shipin' AND table_name = 'video' AND column_name = 'course_outline');
SET @sql := IF(@exist = 0, 'ALTER TABLE video ADD COLUMN course_outline TEXT COMMENT ''课程大纲'' AFTER course_intro', 'SELECT ''course_outline already exists''');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 检查并添加 tags 字段（岗位标签）
SET @exist := (SELECT COUNT(*) FROM information_schema.columns WHERE table_schema = 'shipin' AND table_name = 'video' AND column_name = 'tags');
SET @sql := IF(@exist = 0, 'ALTER TABLE video ADD COLUMN tags VARCHAR(255) COMMENT ''岗位标签，+号分隔'' AFTER course_outline', 'SELECT ''tags already exists''');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- ========== 2. 更新岗位分类数据 ==========
-- 删除旧的岗位数据（id >= 100）
DELETE FROM category WHERE id >= 100;

-- 按岗位（一级分类，用于首页筛选）
INSERT INTO category (id, parent_id, name, sort, status) VALUES
(101, 0, '创业者', 101, 1),
(102, 0, '职场新手', 102, 1),
(103, 0, '基层员工', 103, 1),
(104, 0, '储备干部', 104, 1),
(105, 0, '主管', 105, 1),
(106, 0, '经理', 106, 1),
(107, 0, '总监', 107, 1),
(108, 0, '副总经理', 108, 1),
(109, 0, '总经理', 109, 1),
(110, 0, '董事长', 110, 1);

-- ========== 3. 确保按分类数据存在 ==========
INSERT IGNORE INTO category (id, parent_id, name, sort, status) VALUES
(1, 0, '人力资源', 1, 1),
(2, 0, '财务管理', 2, 1),
(3, 0, '电商运营', 3, 1),
(4, 0, '总裁课堂', 4, 1),
(5, 0, '职业素质', 5, 1),
(6, 0, '市场营销', 6, 1),
(7, 0, '客户服务', 7, 1),
(8, 0, '采购物流', 8, 1),
(9, 0, '综合管理', 9, 1),
(10, 0, '生产管理', 10, 1),
(11, 0, '党政教育', 11, 1),
(12, 0, 'AI应用', 12, 1),
(13, 0, '企业出海', 13, 1),
(14, 0, '行政管理', 14, 1);

-- ========== 完成 ==========
SELECT '数据库更新完成！' AS message;
SELECT '视频表字段：' AS info;
SHOW COLUMNS FROM video;
