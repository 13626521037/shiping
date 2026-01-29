@echo off
chcp 65001
echo ========================================
echo    视频网站一键部署脚本
echo ========================================
echo.

:: 设置路径
set PROJECT_DIR=D:\shiping
set DEPLOY_DIR=D:\shipin-server
set NGINX_URL=https://nginx.org/download/nginx-1.24.0.zip

echo 部署目录: %DEPLOY_DIR%
echo 项目目录: %PROJECT_DIR%
echo.

:: 创建目录结构
echo [1/6] 创建目录结构...
if not exist "%DEPLOY_DIR%\backend" mkdir "%DEPLOY_DIR%\backend"
if not exist "%DEPLOY_DIR%\frontend\web" mkdir "%DEPLOY_DIR%\frontend\web"
if not exist "%DEPLOY_DIR%\frontend\admin" mkdir "%DEPLOY_DIR%\frontend\admin"
if not exist "%DEPLOY_DIR%\upload\videos" mkdir "%DEPLOY_DIR%\upload\videos"
if not exist "%DEPLOY_DIR%\upload\images" mkdir "%DEPLOY_DIR%\upload\images"
if not exist "%DEPLOY_DIR%\upload\avatars" mkdir "%DEPLOY_DIR%\upload\avatars"
if not exist "%DEPLOY_DIR%\nginx" mkdir "%DEPLOY_DIR%\nginx"
if not exist "%DEPLOY_DIR%\logs" mkdir "%DEPLOY_DIR%\logs"
if not exist "%DEPLOY_DIR%\scripts" mkdir "%DEPLOY_DIR%\scripts"
echo 目录创建完成

:: 构建后端
echo.
echo [2/6] 构建后端...
cd /d %PROJECT_DIR%\shipin
call mvnw.cmd clean package -DskipTests -Pprod
if %errorlevel% neq 0 (
    echo 后端构建失败！
    pause
    exit /b 1
)
copy /y "target\shipin-0.0.1-SNAPSHOT.jar" "%DEPLOY_DIR%\backend\"
echo 后端构建完成

:: 构建用户端
echo.
echo [3/6] 构建用户端前端...
cd /d %PROJECT_DIR%\shipin-web
call npm install
call npm run build
xcopy /s /e /y "dist\*" "%DEPLOY_DIR%\frontend\web\"
echo 用户端构建完成

:: 构建管理端
echo.
echo [4/6] 构建管理端前端...
cd /d %PROJECT_DIR%\shipin-admin
call npm install
call npm run build
xcopy /s /e /y "dist\*" "%DEPLOY_DIR%\frontend\admin\"
echo 管理端构建完成

:: 复制配置文件
echo.
echo [5/6] 复制配置文件...
copy /y "%PROJECT_DIR%\deploy\nginx.conf" "%DEPLOY_DIR%\nginx\conf\"
copy /y "%PROJECT_DIR%\deploy\scripts\*.bat" "%DEPLOY_DIR%\scripts\"
echo 配置文件复制完成

:: 提示下载 Nginx
echo.
echo [6/6] Nginx 配置...
if not exist "%DEPLOY_DIR%\nginx\nginx.exe" (
    echo.
    echo ========================================
    echo 请手动下载 Nginx:
    echo 1. 访问 https://nginx.org/en/download.html
    echo 2. 下载 nginx-1.24.0.zip (Windows版)
    echo 3. 解压到 %DEPLOY_DIR%\nginx\
    echo 4. 将 deploy\nginx.conf 复制到 nginx\conf\ 目录
    echo ========================================
)

echo.
echo ========================================
echo    部署完成！
echo ========================================
echo.
echo 下一步操作:
echo 1. 确保 MySQL 和 Redis 已安装并运行
echo 2. 导入数据库: shipin\src\main\resources\db\schema.sql
echo 3. 下载并配置 Nginx
echo 4. 运行 %DEPLOY_DIR%\scripts\start-all.bat 启动服务
echo.
pause
