-- 检查父级分类是否存在
SELECT * FROM category WHERE parent_id = 0 OR parent_id IS NULL ORDER BY id;

-- 检查所有分类的父子关系
SELECT 
  c.id,
  c.name,
  c.parent_id,
  p.name as parent_name
FROM category c
LEFT JOIN category p ON c.parent_id = p.id
ORDER BY c.parent_id, c.id;

-- 检查视频数量
SELECT COUNT(*) as total_videos FROM video;

-- 检查视频的分类分布
SELECT 
  v.category_id,
  c.name as category_name,
  c.parent_id,
  COUNT(*) as video_count
FROM video v
LEFT JOIN category c ON v.category_id = c.id
GROUP BY v.category_id, c.name, c.parent_id
ORDER BY v.category_id;
