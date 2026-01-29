-- 修复岗位数据 - 统一父子关系
-- 此脚本会清理并重新导入正确的岗位数据

USE shipin;

-- 1. 删除所有新岗位数据（保留旧的分类1-14）
DELETE FROM category WHERE id >= 100;

-- 2. 插入8个父级岗位（ID: 101-108）
INSERT INTO `category`(`id`,`parent_id`,`name`,`icon`,`sort`,`status`,`create_time`,`update_time`,`deleted`) VALUES 
(101,0,'基础岗位',NULL,101,1,NOW(),NOW(),0),
(102,0,'人力资源',NULL,102,1,NOW(),NOW(),0),
(103,0,'行政管理',NULL,103,1,NOW(),NOW(),0),
(104,0,'生产管理',NULL,104,1,NOW(),NOW(),0),
(105,0,'市场营销',NULL,105,1,NOW(),NOW(),0),
(106,0,'财务管理',NULL,106,1,NOW(),NOW(),0),
(107,0,'采购物流',NULL,107,1,NOW(),NOW(),0),
(108,0,'电商运营',NULL,108,1,NOW(),NOW(),0);

-- 3. 插入子岗位（每个父级岗位有不同的子岗位）

-- 基础岗位(101)的子岗位 - 10个通用职级
INSERT INTO `category`(`parent_id`,`name`,`icon`,`sort`,`status`,`create_time`,`update_time`,`deleted`) VALUES 
(101,'创业者',NULL,1,1,NOW(),NOW(),0),
(101,'职场新手',NULL,2,1,NOW(),NOW(),0),
(101,'基层员工',NULL,3,1,NOW(),NOW(),0),
(101,'储备干部',NULL,4,1,NOW(),NOW(),0),
(101,'主管',NULL,5,1,NOW(),NOW(),0),
(101,'经理',NULL,6,1,NOW(),NOW(),0),
(101,'总监',NULL,7,1,NOW(),NOW(),0),
(101,'副总经理',NULL,8,1,NOW(),NOW(),0),
(101,'总经理',NULL,9,1,NOW(),NOW(),0),
(101,'董事长',NULL,10,1,NOW(),NOW(),0);

-- 人力资源(102)的子岗位 - 14个HR相关岗位
INSERT INTO `category`(`parent_id`,`name`,`icon`,`sort`,`status`,`create_time`,`update_time`,`deleted`) VALUES 
(102,'人事专员',NULL,1,1,NOW(),NOW(),0),
(102,'人事助理',NULL,2,1,NOW(),NOW(),0),
(102,'招聘专员',NULL,3,1,NOW(),NOW(),0),
(102,'绩效专员',NULL,4,1,NOW(),NOW(),0),
(102,'薪资福利专员',NULL,5,1,NOW(),NOW(),0),
(102,'员工关系专员',NULL,6,1,NOW(),NOW(),0),
(102,'企业文化专员',NULL,7,1,NOW(),NOW(),0),
(102,'培训专员',NULL,8,1,NOW(),NOW(),0),
(102,'培训师',NULL,9,1,NOW(),NOW(),0),
(102,'培训经理',NULL,10,1,NOW(),NOW(),0),
(102,'人力资源经理（小型企业）',NULL,11,1,NOW(),NOW(),0),
(102,'人力资源经理（中型企业）',NULL,12,1,NOW(),NOW(),0),
(102,'人力资源经理（大型企业）',NULL,13,1,NOW(),NOW(),0),
(102,'人力资源总监',NULL,14,1,NOW(),NOW(),0);

-- 行政管理(103)的子岗位 - 8个行政岗位
INSERT INTO `category`(`parent_id`,`name`,`icon`,`sort`,`status`,`create_time`,`update_time`,`deleted`) VALUES 
(103,'前台',NULL,1,1,NOW(),NOW(),0),
(103,'办公室文员',NULL,2,1,NOW(),NOW(),0),
(103,'行政助理',NULL,3,1,NOW(),NOW(),0),
(103,'办公室主任',NULL,4,1,NOW(),NOW(),0),
(103,'行政经理',NULL,5,1,NOW(),NOW(),0),
(103,'总经理助理（中小企业）',NULL,6,1,NOW(),NOW(),0),
(103,'董事长秘书',NULL,7,1,NOW(),NOW(),0),
(103,'行政总监',NULL,8,1,NOW(),NOW(),0);

-- 生产管理(104)的子岗位 - 15个生产相关岗位
INSERT INTO `category`(`parent_id`,`name`,`icon`,`sort`,`status`,`create_time`,`update_time`,`deleted`) VALUES 
(104,'品管员',NULL,1,1,NOW(),NOW(),0),
(104,'仓管员',NULL,2,1,NOW(),NOW(),0),
(104,'设备员',NULL,3,1,NOW(),NOW(),0),
(104,'跟单员',NULL,4,1,NOW(),NOW(),0),
(104,'车间职员',NULL,5,1,NOW(),NOW(),0),
(104,'班组长',NULL,6,1,NOW(),NOW(),0),
(104,'现场督导员',NULL,7,1,NOW(),NOW(),0),
(104,'车间主任',NULL,8,1,NOW(),NOW(),0),
(104,'仓库主管',NULL,9,1,NOW(),NOW(),0),
(104,'生产主管',NULL,10,1,NOW(),NOW(),0),
(104,'物控经理',NULL,11,1,NOW(),NOW(),0),
(104,'质量部经理',NULL,12,1,NOW(),NOW(),0),
(104,'生产部经理',NULL,13,1,NOW(),NOW(),0),
(104,'生产总监',NULL,14,1,NOW(),NOW(),0),
(104,'生产厂长',NULL,15,1,NOW(),NOW(),0);

-- 市场营销(105)的子岗位 - 23个营销相关岗位
INSERT INTO `category`(`parent_id`,`name`,`icon`,`sort`,`status`,`create_time`,`update_time`,`deleted`) VALUES 
(105,'销售代表',NULL,1,1,NOW(),NOW(),0),
(105,'销售助理',NULL,2,1,NOW(),NOW(),0),
(105,'电话营销员',NULL,3,1,NOW(),NOW(),0),
(105,'外贸专员',NULL,4,1,NOW(),NOW(),0),
(105,'业务员',NULL,5,1,NOW(),NOW(),0),
(105,'导购员',NULL,6,1,NOW(),NOW(),0),
(105,'客服专员',NULL,7,1,NOW(),NOW(),0),
(105,'市场调查员',NULL,8,1,NOW(),NOW(),0),
(105,'数据分析师',NULL,9,1,NOW(),NOW(),0),
(105,'门店店长',NULL,10,1,NOW(),NOW(),0),
(105,'电话营销经理',NULL,11,1,NOW(),NOW(),0),
(105,'市场经理',NULL,12,1,NOW(),NOW(),0),
(105,'销售经理',NULL,13,1,NOW(),NOW(),0),
(105,'渠道经理',NULL,14,1,NOW(),NOW(),0),
(105,'项目经理',NULL,15,1,NOW(),NOW(),0),
(105,'大客户经理',NULL,16,1,NOW(),NOW(),0),
(105,'品牌经理',NULL,17,1,NOW(),NOW(),0),
(105,'外贸经理',NULL,18,1,NOW(),NOW(),0),
(105,'客服经理',NULL,19,1,NOW(),NOW(),0),
(105,'大客户总监',NULL,20,1,NOW(),NOW(),0),
(105,'连锁运营总监',NULL,21,1,NOW(),NOW(),0),
(105,'市场总监',NULL,22,1,NOW(),NOW(),0),
(105,'营销总监',NULL,23,1,NOW(),NOW(),0);

-- 财务管理(106)的子岗位 - 7个财务岗位
INSERT INTO `category`(`parent_id`,`name`,`icon`,`sort`,`status`,`create_time`,`update_time`,`deleted`) VALUES 
(106,'税务专员',NULL,1,1,NOW(),NOW(),0),
(106,'出纳',NULL,2,1,NOW(),NOW(),0),
(106,'会计专员',NULL,3,1,NOW(),NOW(),0),
(106,'会计主管',NULL,4,1,NOW(),NOW(),0),
(106,'财务主管',NULL,5,1,NOW(),NOW(),0),
(106,'财务经理',NULL,6,1,NOW(),NOW(),0),
(106,'财务总监',NULL,7,1,NOW(),NOW(),0);

-- 采购物流(107)的子岗位 - 4个采购物流岗位
INSERT INTO `category`(`parent_id`,`name`,`icon`,`sort`,`status`,`create_time`,`update_time`,`deleted`) VALUES 
(107,'采购专员',NULL,1,1,NOW(),NOW(),0),
(107,'物流专员',NULL,2,1,NOW(),NOW(),0),
(107,'采购经理',NULL,3,1,NOW(),NOW(),0),
(107,'物流经理',NULL,4,1,NOW(),NOW(),0);

-- 电商运营(108)的子岗位 - 13个电商岗位
INSERT INTO `category`(`parent_id`,`name`,`icon`,`sort`,`status`,`create_time`,`update_time`,`deleted`) VALUES 
(108,'抖音运营专员',NULL,1,1,NOW(),NOW(),0),
(108,'电子商务员',NULL,2,1,NOW(),NOW(),0),
(108,'网络营销专员',NULL,3,1,NOW(),NOW(),0),
(108,'网络推广',NULL,4,1,NOW(),NOW(),0),
(108,'在线客服',NULL,5,1,NOW(),NOW(),0),
(108,'微信专员',NULL,6,1,NOW(),NOW(),0),
(108,'新媒体运营专员',NULL,7,1,NOW(),NOW(),0),
(108,'网络运营专员',NULL,8,1,NOW(),NOW(),0),
(108,'网站编辑',NULL,9,1,NOW(),NOW(),0),
(108,'网站策划主管',NULL,10,1,NOW(),NOW(),0),
(108,'淘宝店长',NULL,11,1,NOW(),NOW(),0),
(108,'电子商务经理',NULL,12,1,NOW(),NOW(),0),
(108,'网络运营总监',NULL,13,1,NOW(),NOW(),0);

-- 4. 验证数据
SELECT '========== 验证结果 ==========' AS '';

SELECT '父级岗位列表（应该有8个）：' AS '';
SELECT id, name, parent_id, sort FROM category WHERE parent_id = 0 AND id >= 101 ORDER BY id;

SELECT '' AS '';
SELECT '各父级岗位的子岗位数量：' AS '';
SELECT 
    p.id AS parent_id,
    p.name AS parent_name,
    COUNT(c.id) AS child_count
FROM category p
LEFT JOIN category c ON c.parent_id = p.id
WHERE p.parent_id = 0 AND p.id >= 101
GROUP BY p.id, p.name
ORDER BY p.id;

SELECT '' AS '';
SELECT '总计统计：' AS '';
SELECT 
    (SELECT COUNT(*) FROM category WHERE parent_id = 0 AND id >= 101) AS '父级岗位数',
    (SELECT COUNT(*) FROM category WHERE parent_id >= 101) AS '子岗位数',
    (SELECT COUNT(*) FROM category WHERE id >= 101) AS '总岗位数';

SELECT '' AS '';
SELECT '✓ 岗位数据修复完成！' AS '';
