-- 检查岗位分类数据
USE shipin;

-- 查看所有父级岗位（应该有8个：101-108）
SELECT '=== 父级岗位（应该有8个）===' AS info;
SELECT id, name, parent_id, sort, status 
FROM category 
WHERE parent_id = 0 AND id >= 101 
ORDER BY id;

-- 统计父级岗位数量
SELECT '=== 父级岗位统计 ===' AS info;
SELECT COUNT(*) AS parent_count 
FROM category 
WHERE parent_id = 0 AND id >= 101;

-- 查看每个父级岗位的子岗位数量
SELECT '=== 每个父级岗位的子岗位数量 ===' AS info;
SELECT 
    p.id AS parent_id,
    p.name AS parent_name,
    COUNT(c.id) AS child_count
FROM category p
LEFT JOIN category c ON c.parent_id = p.id
WHERE p.parent_id = 0 AND p.id >= 101
GROUP BY p.id, p.name
ORDER BY p.id;

-- 查看所有分类（1-14）
SELECT '=== 按分类（应该有14个）===' AS info;
SELECT id, name, parent_id, sort, status 
FROM category 
WHERE parent_id = 0 AND id >= 1 AND id <= 14 
ORDER BY id;

-- 统计按分类数量
SELECT '=== 按分类统计 ===' AS info;
SELECT COUNT(*) AS category_count 
FROM category 
WHERE parent_id = 0 AND id >= 1 AND id <= 14;
