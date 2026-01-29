-- 清理角色表的逻辑删除数据，改为物理删除

-- 说明：
-- 之前 Role 实体使用了 @TableLogic 逻辑删除
-- 现在已移除该注解，改为物理删除
-- 需要清理数据库中已标记为删除的记录

-- 步骤1：查看所有角色（包括已删除的）
SELECT '=== 清理前：所有角色 ===' AS '';
SELECT id, name, description, is_admin, deleted, create_time 
FROM role 
ORDER BY id;

-- 步骤2：查看已删除的角色
SELECT '=== 即将删除的角色 ===' AS '';
SELECT id, name, description, is_admin, deleted, create_time 
FROM role 
WHERE deleted = 1;

-- 步骤3：物理删除所有已标记为删除的角色
DELETE FROM role WHERE deleted = 1;

-- 步骤4：查看清理后的角色列表
SELECT '=== 清理后：角色列表 ===' AS '';
SELECT id, name, description, is_admin, deleted, create_time 
FROM role 
ORDER BY id;

-- 步骤5：（可选）删除 deleted 字段
-- 如果不再需要 deleted 字段，可以删除它
-- ALTER TABLE role DROP COLUMN deleted;

-- 说明：
-- 1. 已删除 Role.java 中的 @TableLogic 注解和 deleted 字段
-- 2. 现在删除角色会真正从数据库中删除记录
-- 3. 删除角色会级联删除相关的视频权限和用户关联（通过外键或代码实现）
-- 4. deleted 字段可以保留（不影响功能），也可以删除
