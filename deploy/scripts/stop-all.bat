@echo off
chcp 65001 >nul
echo ========================================
echo    视频网站服务停止脚本
echo ========================================

:: 设置路径
set BASE_DIR=D:\shipin-server
set NGINX_DIR=%BASE_DIR%\nginx

echo.
echo [1/2] 停止 Nginx...
cd /d %NGINX_DIR%
if exist "nginx.exe" (
    nginx.exe -s quit 2>nul
    timeout /t 2 /nobreak >nul
    
    :: 强制结束残留进程
    tasklist | findstr "nginx.exe" >nul
    if %errorlevel% equ 0 (
        taskkill /f /im nginx.exe >nul 2>&1
    )
    echo Nginx 已停止
) else (
    echo 未找到 Nginx
)

echo.
echo [2/2] 停止后端服务...
:: 通过端口 8080 查找进程
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":8080" ^| findstr "LISTENING"') do (
    echo 正在停止后端进程 PID: %%a
    taskkill /f /pid %%a >nul 2>&1
)

echo 后端服务已停止

echo.
echo ========================================
echo    所有服务已停止！
echo ========================================
echo.
pause
