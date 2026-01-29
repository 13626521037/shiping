@echo off
chcp 65001 >nul
echo ========================================
echo 重新部署后端服务
echo ========================================
echo.

cd /d %~dp0\..\..

echo [1/4] 编译后端项目...
cd shipin
call mvn clean package -DskipTests
if errorlevel 1 (
    echo 编译失败！
    pause
    exit /b 1
)
echo 编译成功！
echo.

echo [2/4] 停止后端服务...
cd D:\shipin-server\backend
taskkill /F /FI "WINDOWTITLE eq 后端服务*" 2>nul
timeout /t 2 >nul
echo.

echo [3/4] 复制jar文件...
copy /Y "%~dp0\..\..\shipin\target\shipin-0.0.1-SNAPSHOT.jar" "D:\shipin-server\backend\shipin.jar"
if errorlevel 1 (
    echo 复制失败！
    pause
    exit /b 1
)
echo 复制成功！
echo.

echo [4/4] 启动后端服务...
start "后端服务" cmd /k "cd /d D:\shipin-server\backend && java -Dspring.profiles.active=prod -jar shipin.jar"
echo 后端服务已启动！
echo.

echo ========================================
echo 部署完成！
echo ========================================
echo 请等待10-15秒让服务完全启动
echo 然后访问视频详情页，按F12打开开发者工具
echo 在Network标签页查看 /api/video/detail/ 接口返回的数据
echo 检查是否包含 teacherName、teacherIntro 等字段
pause
