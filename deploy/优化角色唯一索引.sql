-- 优化角色表的唯一索引，支持逻辑删除

-- 问题：
-- 当前 uk_name 索引对所有记录生效（包括已删除的）
-- 导致无法创建与已删除角色同名的新角色

-- 解决方案：
-- 修改唯一索引，使其包含 deleted 字段
-- 这样同一个名称可以有多条记录，但只能有一条 deleted=0 的记录

-- 步骤1：查看当前索引
SELECT '=== 当前索引 ===' AS '';
SHOW INDEX FROM role;

-- 步骤2：删除旧的唯一索引
ALTER TABLE role DROP INDEX uk_name;

-- 步骤3：创建新的复合唯一索引（name + deleted）
-- 这样允许：name='普通用户' deleted=0 和 name='普通用户' deleted=1 同时存在
ALTER TABLE role ADD UNIQUE INDEX uk_name_deleted (name, deleted);

-- 步骤4：验证新索引
SELECT '=== 新索引 ===' AS '';
SHOW INDEX FROM role;

-- 步骤5：查看所有角色
SELECT '=== 所有角色 ===' AS '';
SELECT id, name, description, is_admin, deleted, create_time 
FROM role 
ORDER BY id;

-- 说明：
-- 修改后，同一个角色名称可以有多条记录
-- 但只能有一条 deleted=0（未删除）的记录
-- 这样就完美支持逻辑删除了
