@echo off
chcp 65001 >nul
echo ========================================
echo 重新部署前端
echo ========================================
echo.

cd /d %~dp0\..\..

echo [1/3] 编译前端项目...
cd shipin-web
call npm run build
if errorlevel 1 (
    echo 编译失败！
    pause
    exit /b 1
)
echo 编译成功！
echo.

echo [2/3] 备份旧文件...
if exist "D:\shipin-server\web.backup" (
    rmdir /s /q "D:\shipin-server\web.backup"
)
if exist "D:\shipin-server\web" (
    move "D:\shipin-server\web" "D:\shipin-server\web.backup"
)
echo.

echo [3/3] 复制新文件...
xcopy /E /I /Y "dist" "D:\shipin-server\web"
if errorlevel 1 (
    echo 复制失败！
    if exist "D:\shipin-server\web.backup" (
        echo 恢复备份...
        move "D:\shipin-server\web.backup" "D:\shipin-server\web"
    )
    pause
    exit /b 1
)
echo 复制成功！
echo.

echo [4/4] 重新加载Nginx...
cd /d D:\shipin-server\nginx
nginx.exe -s reload
echo Nginx已重新加载！
echo.

echo ========================================
echo 部署完成！
echo ========================================
echo 请清除浏览器缓存（Ctrl+Shift+Delete 或 Ctrl+F5）
pause
