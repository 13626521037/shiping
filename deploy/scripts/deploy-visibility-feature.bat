@echo off
chcp 65001 >nul
echo ========================================
echo 视频可见性控制功能 - 一键部署脚本
echo ========================================
echo.

echo [1/5] 执行数据库更新...
mysql -uroot -proot shipin < ..\video-visibility.sql
if %errorlevel% neq 0 (
    echo 数据库更新失败！
    pause
    exit /b 1
)
echo 数据库更新完成！
echo.

echo [2/5] 编译后端...
cd ..\..\shipin
call mvnw.cmd clean package -DskipTests
if %errorlevel% neq 0 (
    echo 后端编译失败！
    pause
    exit /b 1
)
echo 后端编译完成！
echo.

echo [3/5] 部署后端...
copy /Y target\shipin-0.0.1-SNAPSHOT.jar D:\shipin-server\backend\
echo 后端部署完成！
echo.

echo [4/5] 编译并部署管理后台...
cd ..\shipin-admin
call npm run build
if %errorlevel% neq 0 (
    echo 管理后台编译失败！
    pause
    exit /b 1
)
xcopy /E /I /Y dist D:\shipin-server\frontend\admin
echo 管理后台部署完成！
echo.

echo [5/5] 重启服务...
echo 正在停止后端服务...
taskkill /F /IM java.exe 2>nul
timeout /t 2 /nobreak >nul

echo 正在启动后端服务...
cd D:\shipin-server\backend
start "视频网站后端" java -jar -Xms512m -Xmx1024m shipin-0.0.1-SNAPSHOT.jar
timeout /t 3 /nobreak >nul

echo 正在重启 Nginx...
cd D:\shipin-server\nginx
nginx.exe -s reload
echo.

echo ========================================
echo 部署完成！
echo ========================================
echo.
echo 访问地址：
echo 管理后台：http://localhost/admin
echo.
echo 请清除浏览器缓存后访问！
echo.
pause
