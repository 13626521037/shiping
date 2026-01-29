-- 检查并修复分类的 parent_id 数据

-- 1. 查看当前所有分类的 parent_id
SELECT id, name, parent_id FROM category ORDER BY id;

-- 2. 检查是否有 parent_id 为 101-108 的分类
SELECT COUNT(*) as count_with_parent FROM category WHERE parent_id >= 101 AND parent_id <= 108;

-- 3. 如果上面的查询结果是 0，说明数据有问题，需要修复
-- 根据之前的截图，子级分类（ID >= 314）的 parent_id 应该是 101-108
-- 但现在可能都是 NULL 或 0

-- 查看 ID >= 314 的分类
SELECT id, name, parent_id FROM category WHERE id >= 314 ORDER BY id;

-- 4. 如果需要修复，可以根据分类名称或ID范围来设置正确的 parent_id
-- 例如：
-- UPDATE category SET parent_id = 101 WHERE id BETWEEN 314 AND 323;
-- UPDATE category SET parent_id = 102 WHERE id BETWEEN 324 AND 337;
-- 等等...

-- 但我们需要先看到实际的数据才能确定如何修复
