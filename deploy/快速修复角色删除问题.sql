-- 快速修复角色删除问题

-- 问题：创建角色时报错 "Duplicate entry 'xxx' for key 'role.uk_name'"
-- 原因：之前使用逻辑删除，已删除的角色仍在数据库中
-- 解决：物理删除所有已标记为删除的角色

-- 执行此脚本后，需要重新部署后端代码（已移除 @TableLogic）

-- 1. 查看当前状态
SELECT '=== 当前所有角色（包括已删除） ===' AS '';
SELECT id, name, description, is_admin, deleted, create_time 
FROM role 
ORDER BY id;

-- 2. 物理删除所有已标记为删除的角色
SELECT '=== 正在删除已标记为删除的角色... ===' AS '';
DELETE FROM role WHERE deleted = 1;

-- 3. 查看清理后的结果
SELECT '=== 清理后的角色列表 ===' AS '';
SELECT id, name, description, is_admin, deleted, create_time 
FROM role 
WHERE deleted = 0
ORDER BY id;

-- 4. 验证
SELECT '=== 验证：已删除的角色数量 ===' AS '';
SELECT COUNT(*) as deleted_count FROM role WHERE deleted = 1;
-- 应该返回 0

SELECT '=== 完成！现在可以创建任意名称的角色了 ===' AS '';
