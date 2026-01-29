-- 测试分类数据，特别是 parent_id 字段

-- 查看所有分类（包括 parent_id）
SELECT id, name, parent_id, status, deleted FROM category ORDER BY id LIMIT 20;

-- 查看有 parent_id 的分类
SELECT id, name, parent_id FROM category WHERE parent_id IS NOT NULL AND parent_id > 0 ORDER BY parent_id, id LIMIT 20;

-- 统计各个 parent_id 的分类数量
SELECT parent_id, COUNT(*) as count FROM category GROUP BY parent_id ORDER BY parent_id;
