-- 检查视频和分类的匹配关系

-- 1. 查看所有视频的 category_id
SELECT id, title, category_id, status FROM video ORDER BY category_id, id LIMIT 20;

-- 2. 查看有多少视频的 category_id 匹配子级分类（ID >= 314）
SELECT 
  COUNT(*) as video_count,
  COUNT(DISTINCT v.category_id) as distinct_categories
FROM video v
WHERE v.category_id >= 314;

-- 3. 查看每个子级分类有多少视频
SELECT 
  c.id as category_id,
  c.name as category_name,
  c.parent_id,
  COUNT(v.id) as video_count
FROM category c
LEFT JOIN video v ON c.id = v.category_id
WHERE c.id >= 314
GROUP BY c.id, c.name, c.parent_id
HAVING COUNT(v.id) > 0
ORDER BY c.id
LIMIT 20;

-- 4. 查看视频表中 category_id 的分布
SELECT 
  category_id,
  COUNT(*) as count
FROM video
GROUP BY category_id
ORDER BY category_id;

-- 5. 检查是否有视频的 category_id 不在 category 表中
SELECT 
  v.id,
  v.title,
  v.category_id,
  c.name as category_name
FROM video v
LEFT JOIN category c ON v.category_id = c.id
WHERE c.id IS NULL
LIMIT 10;
