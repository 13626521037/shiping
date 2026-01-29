-- 修复逻辑删除导致的角色名称重复问题

-- 问题说明：
-- Role 实体使用了 @TableLogic 逻辑删除
-- 删除角色时只是设置 deleted=1，记录仍在数据库中
-- 唯一索引 uk_name 仍然对已删除的记录生效，导致无法创建同名角色

-- 1. 查看所有角色（包括已删除的）
SELECT '=== 所有角色（包括已删除） ===' AS '';
SELECT id, name, description, is_admin, deleted, create_time 
FROM role 
ORDER BY id;

-- 2. 查看未删除的角色
SELECT '=== 未删除的角色 ===' AS '';
SELECT id, name, description, is_admin, create_time 
FROM role 
WHERE deleted = 0
ORDER BY id;

-- 3. 查看已删除的角色
SELECT '=== 已删除的角色 ===' AS '';
SELECT id, name, description, is_admin, create_time 
FROM role 
WHERE deleted = 1
ORDER BY id;

-- 4. 检查是否存在名为"普通用户"的角色（包括已删除）
SELECT '=== 检查普通用户角色（包括已删除） ===' AS '';
SELECT id, name, description, is_admin, deleted, create_time 
FROM role 
WHERE name = '普通用户';

-- 5. 检查是否存在名为"123456"的角色（包括已删除）
SELECT '=== 检查123456角色（包括已删除） ===' AS '';
SELECT id, name, description, is_admin, deleted, create_time 
FROM role 
WHERE name = '123456';

-- ========== 解决方案 ==========

-- 方案1：物理删除已标记为删除的角色（推荐）
-- 这会真正删除数据库中 deleted=1 的记录
-- DELETE FROM role WHERE deleted = 1;

-- 方案2：物理删除特定名称的角色（包括已删除的）
-- DELETE FROM role WHERE name = '普通用户';
-- DELETE FROM role WHERE name = '123456';

-- 方案3：修改唯一索引，只对未删除的记录生效
-- 需要先删除旧索引，再创建新的部分索引
-- ALTER TABLE role DROP INDEX uk_name;
-- ALTER TABLE role ADD UNIQUE INDEX uk_name_deleted (name, deleted);

-- 方案4：清空所有角色（谨慎！会删除所有角色数据）
-- TRUNCATE TABLE role;

-- ========== 推荐操作 ==========

-- 步骤1：物理删除所有已标记为删除的角色
DELETE FROM role WHERE deleted = 1;

-- 步骤2：验证删除结果
SELECT '=== 删除后的角色列表 ===' AS '';
SELECT id, name, description, is_admin, deleted, create_time 
FROM role 
ORDER BY id;

-- 步骤3：现在可以在后台管理系统中创建新角色了
