/*
SQLyog Community v13.1.6 (64 bit)
MySQL - 8.0.44 : Database - shipin
*********************************************************************
*/

/*!40101 SET NAMES utf8 */;

/*!40101 SET SQL_MODE=''*/;

/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;
CREATE DATABASE /*!32312 IF NOT EXISTS*/`shipin` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;

USE `shipin`;

/*Table structure for table `admin` */

DROP TABLE IF EXISTS `admin`;

CREATE TABLE `admin` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `username` varchar(50) NOT NULL COMMENT '用户名',
  `password` varchar(100) NOT NULL COMMENT '密码',
  `nickname` varchar(50) NOT NULL COMMENT '昵称',
  `avatar` varchar(255) DEFAULT NULL COMMENT '头像',
  `role` varchar(20) DEFAULT 'admin' COMMENT '角色',
  `status` tinyint DEFAULT '1' COMMENT '状态 0-禁用 1-正常',
  `create_time` datetime DEFAULT CURRENT_TIMESTAMP,
  `update_time` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='管理员表';

/*Data for the table `admin` */

insert  into `admin`(`id`,`username`,`password`,`nickname`,`avatar`,`role`,`status`,`create_time`,`update_time`) values 
(3,'admin','$2a$10$QbHRSpGFdFUbnzO09E73ceeW6EKVSpvvG3ztzPE3A/NAx8W6OBZmG','超级管理员',NULL,'super_admin',1,'2026-01-06 08:30:38','2026-01-06 08:36:11');

/*Table structure for table `category` */

DROP TABLE IF EXISTS `category`;

CREATE TABLE `category` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `parent_id` bigint DEFAULT '0' COMMENT '父分类ID',
  `name` varchar(50) NOT NULL COMMENT '分类名称',
  `icon` varchar(255) DEFAULT NULL COMMENT '图标',
  `sort` int DEFAULT '0' COMMENT '排序',
  `status` tinyint DEFAULT '1' COMMENT '状态 0-禁用 1-正常',
  `create_time` datetime DEFAULT CURRENT_TIMESTAMP,
  `update_time` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deleted` tinyint DEFAULT '0',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=408 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='视频分类表';

/*Data for the table `category` */

insert  into `category`(`id`,`parent_id`,`name`,`icon`,`sort`,`status`,`create_time`,`update_time`,`deleted`) values 
(1,0,'人力资源',NULL,1,1,'2026-01-06 15:42:05','2026-01-06 15:42:05',0),
(2,0,'财务管理',NULL,2,1,'2026-01-06 15:42:05','2026-01-06 15:42:05',0),
(3,0,'电商运营',NULL,3,1,'2026-01-06 15:42:05','2026-01-06 15:42:05',0),
(4,0,'总裁课堂',NULL,4,1,'2026-01-06 15:42:05','2026-01-06 15:42:05',0),
(5,0,'职业素质',NULL,5,1,'2026-01-06 15:42:05','2026-01-06 15:42:05',0),
(6,0,'市场营销',NULL,6,1,'2026-01-06 15:42:05','2026-01-06 15:42:05',0),
(7,0,'客户服务',NULL,7,1,'2026-01-06 15:42:05','2026-01-06 15:42:05',0),
(8,0,'采购物流',NULL,8,1,'2026-01-06 15:42:05','2026-01-06 15:42:05',0),
(9,0,'综合管理',NULL,9,1,'2026-01-06 15:42:05','2026-01-06 15:42:05',0),
(10,0,'生产管理',NULL,10,1,'2026-01-06 15:42:05','2026-01-06 15:42:05',0),
(11,0,'党政教育',NULL,11,1,'2026-01-06 15:42:05','2026-01-06 15:42:05',0),
(12,0,'AI应用',NULL,12,1,'2026-01-06 15:42:05','2026-01-06 15:42:05',0),
(13,0,'企业出海',NULL,13,1,'2026-01-06 15:42:05','2026-01-06 15:42:05',0),
(14,0,'行政管理',NULL,14,1,'2026-01-06 15:42:05','2026-01-06 15:42:05',0),
(101,0,'基础岗位',NULL,101,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(102,0,'人力资源',NULL,102,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(103,0,'行政管理',NULL,103,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(104,0,'生产管理',NULL,104,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(105,0,'市场营销',NULL,105,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(106,0,'财务管理',NULL,106,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(107,0,'采购物流',NULL,107,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(108,0,'电商运营',NULL,108,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(314,101,'创业者',NULL,1,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(315,101,'职场新手',NULL,2,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(316,101,'基层员工',NULL,3,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(317,101,'储备干部',NULL,4,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(318,101,'主管',NULL,5,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(319,101,'经理',NULL,6,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(320,101,'总监',NULL,7,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(321,101,'副总经理',NULL,8,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(322,101,'总经理',NULL,9,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(323,101,'董事长',NULL,10,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(324,102,'人事专员',NULL,1,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(325,102,'人事助理',NULL,2,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(326,102,'招聘专员',NULL,3,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(327,102,'绩效专员',NULL,4,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(328,102,'薪资福利专员',NULL,5,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(329,102,'员工关系专员',NULL,6,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(330,102,'企业文化专员',NULL,7,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(331,102,'培训专员',NULL,8,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(332,102,'培训师',NULL,9,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(333,102,'培训经理',NULL,10,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(334,102,'人力资源管理（小型企业）',NULL,11,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(335,102,'人力资源管理（中型企业）',NULL,12,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(336,102,'人力资源管理（大型企业）',NULL,13,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(337,102,'人力资源总监',NULL,14,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(338,103,'前台',NULL,1,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(339,103,'办公室文员',NULL,2,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(340,103,'行政助理',NULL,3,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(341,103,'办公室主任',NULL,4,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(342,103,'行政经理',NULL,5,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(343,103,'总经理助理（中小企业）',NULL,6,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(344,103,'董事长秘书',NULL,7,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(345,103,'行政总监',NULL,8,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(346,104,'品管员',NULL,1,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(347,104,'仓管员',NULL,2,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(348,104,'设备员',NULL,3,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(349,104,'跟单员',NULL,4,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(350,104,'车间职员',NULL,5,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(351,104,'班组长',NULL,6,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(352,104,'现场督导员',NULL,7,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(353,104,'车间主任',NULL,8,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(354,104,'仓库主管',NULL,9,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(355,104,'生产主管',NULL,10,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(356,104,'物控经理',NULL,11,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(357,104,'质量部经理',NULL,12,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(358,104,'生产部经理',NULL,13,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(359,104,'生产总监',NULL,14,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(360,104,'生产厂长',NULL,15,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(361,105,'销售代表',NULL,1,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(362,105,'销售助理',NULL,2,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(363,105,'电话营销员',NULL,3,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(364,105,'外贸专员',NULL,4,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(365,105,'业务员',NULL,5,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(366,105,'导购员',NULL,6,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(367,105,'客服专员',NULL,7,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(368,105,'市场调查员',NULL,8,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(369,105,'教课分析师',NULL,9,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(370,105,'门店店长',NULL,10,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(371,105,'电话营销经理',NULL,11,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(372,105,'市场经理',NULL,12,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(373,105,'销售经理',NULL,13,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(374,105,'渠道经理',NULL,14,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(375,105,'项目经理',NULL,15,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(376,105,'大客户经理',NULL,16,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(377,105,'品牌经理',NULL,17,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(378,105,'外贸经理',NULL,18,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(379,105,'客服经理',NULL,19,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(380,105,'大客户总监',NULL,20,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(381,105,'运营运营总监',NULL,21,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(382,105,'市场总监',NULL,22,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(383,105,'营销总监',NULL,23,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(384,106,'税务专员',NULL,1,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(385,106,'出纳',NULL,2,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(386,106,'会计专员',NULL,3,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(387,106,'会计主管',NULL,4,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(388,106,'财务主管',NULL,5,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(389,106,'财务经理',NULL,6,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(390,106,'财务总监',NULL,7,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(391,107,'采购专员',NULL,1,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(392,107,'物流专员',NULL,2,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(393,107,'采购经理',NULL,3,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(394,107,'物流经理',NULL,4,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(395,108,'抖音运营专员',NULL,1,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(396,108,'电子商务员',NULL,2,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(397,108,'网络营销专员',NULL,3,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(398,108,'网络推广',NULL,4,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(399,108,'在线客服',NULL,5,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(400,108,'微信专员',NULL,6,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(401,108,'新媒体运营专员',NULL,7,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(402,108,'网络运营专员',NULL,8,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(403,108,'网站编辑',NULL,9,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(404,108,'网站策划主管',NULL,10,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(405,108,'淘宝店长',NULL,11,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(406,108,'电子商务经理',NULL,12,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0),
(407,108,'网络运营总监',NULL,13,1,'2026-01-17 16:15:11','2026-01-17 16:15:11',0);

/*Table structure for table `comment` */

DROP TABLE IF EXISTS `comment`;

CREATE TABLE `comment` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `video_id` bigint NOT NULL COMMENT '视频ID',
  `user_id` bigint NOT NULL COMMENT '评论用户ID',
  `parent_id` bigint DEFAULT NULL COMMENT '父评论ID',
  `reply_user_id` bigint DEFAULT NULL COMMENT '被回复用户ID',
  `content` text NOT NULL COMMENT '评论内容',
  `like_count` bigint DEFAULT '0' COMMENT '点赞数',
  `status` tinyint DEFAULT '1' COMMENT '状态 0-隐藏 1-正常',
  `create_time` datetime DEFAULT CURRENT_TIMESTAMP,
  `update_time` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deleted` tinyint DEFAULT '0',
  PRIMARY KEY (`id`),
  KEY `idx_video_id` (`video_id`),
  KEY `idx_user_id` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='评论表';

/*Data for the table `comment` */

insert  into `comment`(`id`,`video_id`,`user_id`,`parent_id`,`reply_user_id`,`content`,`like_count`,`status`,`create_time`,`update_time`,`deleted`) values 
(1,193,1,NULL,NULL,'1321465465',0,1,'2026-01-19 11:12:47','2026-01-19 11:13:10',1),
(2,193,1,NULL,NULL,'315634165',0,1,'2026-01-19 11:12:58','2026-01-19 11:13:03',1);

/*Table structure for table `danmaku` */

DROP TABLE IF EXISTS `danmaku`;

CREATE TABLE `danmaku` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `video_id` bigint NOT NULL COMMENT '视频ID',
  `user_id` bigint NOT NULL COMMENT '用户ID',
  `content` varchar(200) NOT NULL COMMENT '弹幕内容',
  `time` double NOT NULL COMMENT '出现时间(秒)',
  `type` tinyint DEFAULT '1' COMMENT '类型 1-滚动 2-顶部 3-底部',
  `color` varchar(20) DEFAULT '#FFFFFF' COMMENT '颜色',
  `font_size` int DEFAULT '25' COMMENT '字体大小',
  `create_time` datetime DEFAULT CURRENT_TIMESTAMP,
  `deleted` tinyint DEFAULT '0',
  PRIMARY KEY (`id`),
  KEY `idx_video_id` (`video_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='弹幕表';

/*Data for the table `danmaku` */

/*Table structure for table `favorite` */

DROP TABLE IF EXISTS `favorite`;

CREATE TABLE `favorite` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint NOT NULL,
  `name` varchar(50) NOT NULL COMMENT '收藏夹名称',
  `cover` varchar(255) DEFAULT NULL COMMENT '封面',
  `is_public` tinyint DEFAULT '1' COMMENT '0-私密 1-公开',
  `video_count` bigint DEFAULT '0' COMMENT '视频数量',
  `create_time` datetime DEFAULT CURRENT_TIMESTAMP,
  `update_time` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deleted` tinyint DEFAULT '0',
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='收藏夹表';

/*Data for the table `favorite` */

/*Table structure for table `role` */

DROP TABLE IF EXISTS `role`;

CREATE TABLE `role` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '角色ID',
  `name` varchar(50) NOT NULL COMMENT '角色名称',
  `description` varchar(200) DEFAULT NULL COMMENT '角色描述',
  `create_time` datetime DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted` tinyint DEFAULT '0' COMMENT '是否删除 0-否 1-是',
  `is_admin` tinyint(1) DEFAULT '0' COMMENT '是否是管理员角色 0-否 1-是',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_name` (`name`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='角色表';

/*Data for the table `role` */

insert  into `role`(`id`,`name`,`description`,`create_time`,`update_time`,`deleted`,`is_admin`) values 
(5,'超级管理员','查看所有的视频，登录后台进行操作','2026-01-20 10:53:11','2026-01-20 14:05:24',0,1);

/*Table structure for table `role_video_permission` */

DROP TABLE IF EXISTS `role_video_permission`;

CREATE TABLE `role_video_permission` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `role_id` bigint NOT NULL COMMENT '角色ID',
  `video_id` bigint NOT NULL COMMENT '视频ID',
  `create_time` datetime DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_role_video` (`role_id`,`video_id`),
  KEY `idx_role_id` (`role_id`),
  KEY `idx_video_id` (`video_id`)
) ENGINE=InnoDB AUTO_INCREMENT=50 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='角色视频权限表';

/*Data for the table `role_video_permission` */

insert  into `role_video_permission`(`id`,`role_id`,`video_id`,`create_time`) values 
(16,5,193,'2026-01-20 14:01:08'),
(17,5,194,'2026-01-20 14:01:08'),
(18,5,192,'2026-01-20 14:01:08'),
(19,5,191,'2026-01-20 14:01:08'),
(20,5,190,'2026-01-20 14:01:08'),
(21,5,188,'2026-01-20 14:01:08'),
(22,5,189,'2026-01-20 14:01:08'),
(23,5,187,'2026-01-20 14:01:08'),
(24,5,186,'2026-01-20 14:01:08'),
(25,5,185,'2026-01-20 14:01:08'),
(26,5,184,'2026-01-20 14:01:08'),
(27,5,183,'2026-01-20 14:01:08'),
(28,5,181,'2026-01-20 14:01:08'),
(29,5,182,'2026-01-20 14:01:08'),
(35,5,207,'2026-01-20 16:47:44'),
(36,5,208,'2026-01-20 16:47:44');

/*Table structure for table `sys_user` */

DROP TABLE IF EXISTS `sys_user`;

CREATE TABLE `sys_user` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `username` varchar(50) NOT NULL COMMENT '用户名',
  `password` varchar(100) NOT NULL COMMENT '密码',
  `nickname` varchar(50) NOT NULL COMMENT '昵称',
  `avatar` varchar(255) DEFAULT '/default-avatar.png' COMMENT '头像',
  `email` varchar(100) DEFAULT NULL COMMENT '邮箱',
  `phone` varchar(20) DEFAULT NULL COMMENT '手机号',
  `gender` tinyint DEFAULT '0' COMMENT '性别 0-未知 1-男 2-女',
  `signature` varchar(200) DEFAULT NULL COMMENT '个性签名',
  `status` tinyint DEFAULT '1' COMMENT '状态 0-禁用 1-正常',
  `create_time` datetime DEFAULT CURRENT_TIMESTAMP,
  `update_time` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deleted` tinyint DEFAULT '0',
  `is_restricted` tinyint DEFAULT '0' COMMENT '是否受限用户 0-不受限(可看所有视频) 1-受限(只能看授权视频)',
  `role_id` bigint DEFAULT NULL COMMENT '角色ID',
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`),
  KEY `idx_username` (`username`),
  KEY `idx_is_restricted` (`is_restricted`),
  KEY `idx_role_id` (`role_id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='用户表';

/*Data for the table `sys_user` */

insert  into `sys_user`(`id`,`username`,`password`,`nickname`,`avatar`,`email`,`phone`,`gender`,`signature`,`status`,`create_time`,`update_time`,`deleted`,`is_restricted`,`role_id`) values 
(1,'aaaa','$2a$10$Swj4RJHjMefpEx8XJV1eWOGfXJjdW6dxG5q8Wze/Rfr/j54mCdcT6','aaaa','/upload/images/1da79c0f11d64bf8af5b6658553da153.png','','',0,NULL,1,'2026-01-05 14:45:27','2026-01-20 10:21:37',1,1,1),
(2,'admin','$2a$10$FiSsON57OWJAGhu.AUkuxOnWxEuQcY6IuWauLeuyF3ATj6nB.n45W','1111','/default-avatar.png','','admin',1,NULL,1,'2026-01-20 10:21:49','2026-01-20 10:26:31',0,1,1),
(3,'wangmingtao','$2a$10$k5m7SaWwAtpir0Sc6j/1ce3Bb9rHk2h.hm/ksFVeaQQ5cNDjShH5K','汪明涛','/default-avatar.png','','',1,NULL,1,'2026-01-20 14:10:45','2026-01-20 14:10:45',0,1,NULL),
(4,'linqilun','$2a$10$D72/3w5hJjKhlmbYNSZ.c.HqgsOaB0FyVHLv2flXjFogZea9JUJom','林琪伦','/default-avatar.png','','linqilun',1,NULL,1,'2026-01-21 08:58:00','2026-01-21 08:58:00',0,1,NULL);

/*Table structure for table `user_follow` */

DROP TABLE IF EXISTS `user_follow`;

CREATE TABLE `user_follow` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint NOT NULL COMMENT '关注者ID',
  `follow_user_id` bigint NOT NULL COMMENT '被关注者ID',
  `create_time` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_user_follow` (`user_id`,`follow_user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='用户关注表';

/*Data for the table `user_follow` */

/*Table structure for table `user_role` */

DROP TABLE IF EXISTS `user_role`;

CREATE TABLE `user_role` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint NOT NULL COMMENT '用户ID',
  `role_id` bigint NOT NULL COMMENT '角色ID',
  `create_time` datetime DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_user_role` (`user_id`,`role_id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_role_id` (`role_id`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='用户角色关联表';

/*Data for the table `user_role` */

insert  into `user_role`(`id`,`user_id`,`role_id`,`create_time`) values 
(1,1,1,'2026-01-20 10:54:00'),
(10,3,8,'2026-01-20 14:12:00'),
(11,4,5,'2026-01-21 08:58:12');

/*Table structure for table `user_video_permission` */

DROP TABLE IF EXISTS `user_video_permission`;

CREATE TABLE `user_video_permission` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `user_id` bigint NOT NULL COMMENT '用户ID',
  `video_id` bigint NOT NULL COMMENT '视频ID',
  `create_time` datetime DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_user_video` (`user_id`,`video_id`) COMMENT '用户视频唯一索引',
  KEY `idx_user_id` (`user_id`) COMMENT '用户ID索引',
  KEY `idx_video_id` (`video_id`) COMMENT '视频ID索引'
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='用户视频权限表';

/*Data for the table `user_video_permission` */

insert  into `user_video_permission`(`id`,`user_id`,`video_id`,`create_time`) values 
(17,1,192,'2026-01-19 14:12:01'),
(18,1,194,'2026-01-19 14:12:01');

/*Table structure for table `video` */

DROP TABLE IF EXISTS `video`;

CREATE TABLE `video` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint NOT NULL COMMENT '上传用户ID',
  `category_id` bigint DEFAULT NULL COMMENT '分类ID',
  `title` varchar(100) NOT NULL COMMENT '标题',
  `description` text COMMENT '简介',
  `teacher_name` varchar(50) DEFAULT NULL COMMENT '讲师姓名',
  `teacher_avatar` varchar(255) DEFAULT NULL COMMENT '讲师头像',
  `teacher_intro` text COMMENT '讲师简介',
  `course_intro` text COMMENT '课程简介',
  `course_outline` text COMMENT '课程大纲',
  `tags` varchar(255) DEFAULT NULL COMMENT '标签，逗号分隔',
  `cover_url` varchar(255) DEFAULT NULL COMMENT '封面URL',
  `video_url` varchar(255) DEFAULT NULL COMMENT '视频URL（单集视频使用）',
  `ppt_url` varchar(500) DEFAULT NULL COMMENT 'PPT文件URL',
  `duration` bigint DEFAULT '0' COMMENT '时长(秒)',
  `view_count` bigint DEFAULT '0' COMMENT '播放量',
  `like_count` bigint DEFAULT '0' COMMENT '点赞数',
  `coin_count` bigint DEFAULT '0' COMMENT '投币数',
  `collect_count` bigint DEFAULT '0' COMMENT '收藏数',
  `share_count` bigint DEFAULT '0' COMMENT '分享数',
  `comment_count` bigint DEFAULT '0' COMMENT '评论数',
  `danmaku_count` bigint DEFAULT '0' COMMENT '弹幕数',
  `is_series` tinyint DEFAULT '0' COMMENT '是否多集 0-单集 1-多集',
  `episode_count` int DEFAULT '1' COMMENT '总集数',
  `status` tinyint DEFAULT '0' COMMENT '状态 0-审核中 1-已发布 2-已下架',
  `create_time` datetime DEFAULT CURRENT_TIMESTAMP,
  `update_time` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deleted` tinyint DEFAULT '0',
  `need_permission` tinyint DEFAULT '0' COMMENT '是否需要权限：0-公开，1-需要权限',
  `visibility_mode` tinyint DEFAULT '0' COMMENT '可见性模式 0-所有人可见 1-仅授权用户可见',
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_category_id` (`category_id`),
  KEY `idx_status` (`status`),
  KEY `idx_visibility_mode` (`visibility_mode`)
) ENGINE=InnoDB AUTO_INCREMENT=239 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='视频表';

/*Data for the table `video` */

/*Table structure for table `video_collect` */

DROP TABLE IF EXISTS `video_collect`;

CREATE TABLE `video_collect` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `video_id` bigint NOT NULL,
  `user_id` bigint NOT NULL,
  `favorite_id` bigint DEFAULT NULL COMMENT '收藏夹ID',
  `create_time` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_video_user` (`video_id`,`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='视频收藏表';

/*Data for the table `video_collect` */

/*Table structure for table `video_episode` */

DROP TABLE IF EXISTS `video_episode`;

CREATE TABLE `video_episode` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `video_id` bigint NOT NULL COMMENT '视频ID',
  `episode_num` int NOT NULL COMMENT '集数',
  `title` varchar(100) DEFAULT NULL COMMENT '分集标题',
  `video_url` varchar(255) NOT NULL COMMENT '视频URL',
  `duration` bigint DEFAULT '0' COMMENT '时长(秒)',
  `create_time` datetime DEFAULT CURRENT_TIMESTAMP,
  `update_time` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deleted` tinyint DEFAULT '0',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_video_episode` (`video_id`,`episode_num`),
  KEY `idx_video_id` (`video_id`)
) ENGINE=InnoDB AUTO_INCREMENT=368 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='视频剧集表';

/*Data for the table `video_episode` */

/*Table structure for table `video_history` */

DROP TABLE IF EXISTS `video_history`;

CREATE TABLE `video_history` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint NOT NULL,
  `video_id` bigint NOT NULL,
  `watch_duration` bigint DEFAULT '0' COMMENT '观看时长(秒)',
  `progress` bigint DEFAULT '0' COMMENT '观看进度(秒)',
  `last_episode` int DEFAULT '1' COMMENT '上次观看集数',
  `create_time` datetime DEFAULT CURRENT_TIMESTAMP,
  `update_time` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_user_video` (`user_id`,`video_id`),
  KEY `idx_user_id` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='观看历史表';

/*Data for the table `video_history` */

insert  into `video_history`(`id`,`user_id`,`video_id`,`watch_duration`,`progress`,`last_episode`,`create_time`,`update_time`) values 
(3,1,194,5722,424,4,'2026-01-19 14:29:56','2026-01-19 14:29:56');

/*Table structure for table `video_like` */

DROP TABLE IF EXISTS `video_like`;

CREATE TABLE `video_like` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `video_id` bigint NOT NULL,
  `user_id` bigint NOT NULL,
  `create_time` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_video_user` (`video_id`,`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='视频点赞表';

/*Data for the table `video_like` */

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;
