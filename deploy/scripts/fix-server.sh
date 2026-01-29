#!/bin/bash

echo "========================================"
echo "服务器数据库修复脚本"
echo "========================================"
echo ""

# 设置MySQL连接信息
MYSQL_USER="root"
MYSQL_DB="shipin"
read -sp "请输入MySQL密码: " MYSQL_PASS
echo ""

# 执行数据库修复
echo ""
echo "[1/4] 执行数据库修复脚本..."
mysql -u "$MYSQL_USER" -p"$MYSQL_PASS" "$MYSQL_DB" < ../fix-user-restricted-status.sql
if [ $? -ne 0 ]; then
    echo "错误：数据库修复失败！"
    exit 1
fi
echo "✓ 数据库修复完成"

# 停止后端服务
echo ""
echo "[2/4] 停止后端服务..."
pkill -f "shipin.jar"
if [ $? -eq 0 ]; then
    echo "✓ 后端服务已停止"
    sleep 3
else
    echo "! 没有找到运行中的Java进程"
fi

# 验证数据库更新
echo ""
echo "[3/4] 验证数据库更新..."
RESULT=$(mysql -u "$MYSQL_USER" -p"$MYSQL_PASS" "$MYSQL_DB" -se "SELECT CASE WHEN COUNT(*) > 0 THEN 'OK' ELSE 'FAILED' END FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA='shipin' AND TABLE_NAME='sys_user' AND COLUMN_NAME='is_restricted';")
if [ "$RESULT" = "OK" ]; then
    echo "✓ 验证成功：is_restricted 字段已存在"
else
    echo "✗ 验证失败：is_restricted 字段不存在"
    exit 1
fi

# 完成
echo ""
echo "[4/4] 准备重启后端服务..."
echo ""
echo "========================================"
echo "修复完成！"
echo "========================================"
echo ""
echo "请手动执行以下命令启动后端："
echo "java -jar shipin.jar --spring.profiles.active=prod"
echo ""
echo "或者在后台运行："
echo "nohup java -jar shipin.jar --spring.profiles.active=prod > shipin.log 2>&1 &"
echo ""
