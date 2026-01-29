-- 检查视频和分类数据

-- 1. 查看所有分类
SELECT id, name, parent_id, 
  CASE 
    WHEN id < 100 THEN '按分类'
    WHEN parent_id = 0 OR parent_id IS NULL THEN '按岗位-父级'
    ELSE '按岗位-子级'
  END as category_type
FROM category 
ORDER BY id;

-- 2. 查看所有视频及其分类
SELECT v.id, v.title, v.category_id, v.status, c.name as category_name,
  CASE 
    WHEN v.category_id < 100 THEN '按分类'
    WHEN c.parent_id = 0 OR c.parent_id IS NULL THEN '按岗位-父级'
    ELSE '按岗位-子级'
  END as video_category_type
FROM video v
LEFT JOIN category c ON v.category_id = c.id
ORDER BY v.id;

-- 3. 统计各分类的视频数量
SELECT c.id, c.name, c.parent_id, COUNT(v.id) as video_count,
  CASE 
    WHEN c.id < 100 THEN '按分类'
    WHEN c.parent_id = 0 OR c.parent_id IS NULL THEN '按岗位-父级'
    ELSE '按岗位-子级'
  END as category_type
FROM category c
LEFT JOIN video v ON c.id = v.category_id
GROUP BY c.id, c.name, c.parent_id
ORDER BY c.id;

-- 4. 查看按岗位的父子关系
SELECT 
  p.id as parent_id, 
  p.name as parent_name,
  c.id as child_id,
  c.name as child_name,
  COUNT(v.id) as video_count
FROM category p
LEFT JOIN category c ON c.parent_id = p.id
LEFT JOIN video v ON v.category_id = c.id
WHERE p.id >= 100 AND (p.parent_id = 0 OR p.parent_id IS NULL)
GROUP BY p.id, p.name, c.id, c.name
ORDER BY p.id, c.id;
