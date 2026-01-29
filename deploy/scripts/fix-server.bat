@echo off
chcp 65001 >nul
echo ========================================
echo 服务器数据库修复脚本
echo ========================================
echo.

REM 设置MySQL连接信息
set MYSQL_USER=root
set MYSQL_DB=shipin
set /p MYSQL_PASS=请输入MySQL密码: 

echo.
echo [1/4] 执行数据库修复脚本...
mysql -u %MYSQL_USER% -p%MYSQL_PASS% %MYSQL_DB% < ..\fix-user-restricted-status.sql
if %ERRORLEVEL% NEQ 0 (
    echo 错误：数据库修复失败！
    pause
    exit /b 1
)
echo ✓ 数据库修复完成

echo.
echo [2/4] 停止后端服务...
taskkill /F /IM java.exe >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo ✓ 后端服务已停止
    timeout /t 3 >nul
) else (
    echo ! 没有找到运行中的Java进程
)

echo.
echo [3/4] 验证数据库更新...
mysql -u %MYSQL_USER% -p%MYSQL_PASS% %MYSQL_DB% -e "SELECT CASE WHEN COUNT(*) > 0 THEN 'OK' ELSE 'FAILED' END AS result FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA='shipin' AND TABLE_NAME='sys_user' AND COLUMN_NAME='is_restricted';"
if %ERRORLEVEL% NEQ 0 (
    echo 错误：验证失败！
    pause
    exit /b 1
)

echo.
echo [4/4] 准备重启后端服务...
echo.
echo ========================================
echo 修复完成！
echo ========================================
echo.
echo 请手动执行以下命令启动后端：
echo java -jar shipin.jar --spring.profiles.active=prod
echo.
echo 或者在后台运行：
echo start /B java -jar shipin.jar --spring.profiles.active=prod ^> shipin.log 2^>^&1
echo.
pause
