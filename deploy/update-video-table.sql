-- 更新视频表，添加课程详情相关字段
USE shipin;

-- 添加新字段
ALTER TABLE video 
ADD COLUMN teacher_name VARCHAR(50) COMMENT '讲师姓名' AFTER description,
ADD COLUMN teacher_avatar VARCHAR(255) COMMENT '讲师头像' AFTER teacher_name,
ADD COLUMN teacher_intro TEXT COMMENT '讲师简介' AFTER teacher_avatar,
ADD COLUMN course_intro TEXT COMMENT '课程简介' AFTER teacher_intro,
ADD COLUMN course_outline TEXT COMMENT '课程大纲' AFTER course_intro,
ADD COLUMN tags VARCHAR(255) COMMENT '岗位标签，+号分隔' AFTER course_outline;

SELECT '视频表更新完成！' AS message;
