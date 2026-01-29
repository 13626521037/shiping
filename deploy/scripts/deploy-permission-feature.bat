@echo off
chcp 65001 >nul
echo ========================================
echo 视频权限功能一键部署脚本
echo ========================================
echo.

cd /d %~dp0\..\..

echo [步骤 1/6] 执行数据库脚本...
echo 请手动执行以下命令：
echo mysql -uroot -proot shipin ^< deploy/video-permission.sql
echo.
pause
echo.

echo [步骤 2/6] 编译后端...
cd shipin
call mvn clean package -DskipTests
if errorlevel 1 (
    echo 后端编译失败！
    pause
    exit /b 1
)
echo 后端编译成功！
echo.

echo [步骤 3/6] 部署后端...
cd /d %~dp0\..\..
taskkill /F /FI "WINDOWTITLE eq 后端服务*" 2>nul
timeout /t 2 >nul
copy /Y "shipin\target\shipin-0.0.1-SNAPSHOT.jar" "D:\shipin-server\backend\shipin.jar"
start "后端服务" cmd /k "cd /d D:\shipin-server\backend && java -Dspring.profiles.active=prod -jar shipin.jar"
echo 后端服务已启动，等待15秒...
timeout /t 15 >nul
echo.

echo [步骤 4/6] 编译管理后台...
cd shipin-admin
call npm run build
if errorlevel 1 (
    echo 管理后台编译失败！
    pause
    exit /b 1
)
echo 管理后台编译成功！
echo.

echo [步骤 5/6] 编译用户前端...
cd ..\shipin-web
call npm run build
if errorlevel 1 (
    echo 用户前端编译失败！
    pause
    exit /b 1
)
echo 用户前端编译成功！
echo.

echo [步骤 6/6] 部署前端文件...
cd /d %~dp0\..\..
xcopy /E /I /Y "shipin-admin\dist" "D:\shipin-server\admin"
xcopy /E /I /Y "shipin-web\dist" "D:\shipin-server\web"
echo 前端文件部署成功！
echo.

echo [步骤 7/6] 重启 Nginx...
cd /d D:\shipin-server\nginx
nginx.exe -s reload
echo Nginx 已重新加载！
echo.

echo ========================================
echo 部署完成！
echo ========================================
echo.
echo 请执行以下操作：
echo 1. 清除浏览器缓存（Ctrl+Shift+Delete 或 Ctrl+F5）
echo 2. 重新登录管理后台测试权限功能
echo 3. 查看测试指南：deploy/视频权限功能完整测试指南.md
echo.
pause
