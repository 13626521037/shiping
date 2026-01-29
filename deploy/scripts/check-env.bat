@echo off
chcp 65001 >nul
echo ========================================
echo    环境检查脚本
echo ========================================
echo.

set ERROR_COUNT=0

:: 检查 Java
echo [1/7] 检查 Java...
java -version >nul 2>&1
if %errorlevel% equ 0 (
    echo [√] Java 已安装
    java -version 2>&1 | findstr "version"
) else (
    echo [×] Java 未安装或未配置环境变量
    set /a ERROR_COUNT+=1
)

echo.
:: 检查 MySQL
echo [2/7] 检查 MySQL...
sc query MySQL80 >nul 2>&1
if %errorlevel% equ 0 (
    sc query MySQL80 | find "RUNNING" >nul
    if %errorlevel% equ 0 (
        echo [√] MySQL 服务运行中
    ) else (
        echo [!] MySQL 服务已安装但未运行
    )
) else (
    echo [×] MySQL 服务未安装
    set /a ERROR_COUNT+=1
)

echo.
:: 检查 Redis
echo [3/7] 检查 Redis...
sc query Redis >nul 2>&1
if %errorlevel% equ 0 (
    sc query Redis | find "RUNNING" >nul
    if %errorlevel% equ 0 (
        echo [√] Redis 服务运行中
    ) else (
        echo [!] Redis 服务已安装但未运行
    )
) else (
    echo [!] Redis 服务未安装（可选）
)

echo.
:: 检查目录结构
echo [4/7] 检查目录结构...
set BASE_DIR=D:\shipin-server
if exist "%BASE_DIR%" (
    echo [√] 部署目录存在: %BASE_DIR%
    
    if exist "%BASE_DIR%\backend\shipin-0.0.1-SNAPSHOT.jar" (
        echo [√] 后端 jar 包存在
    ) else (
        echo [×] 后端 jar 包不存在
        set /a ERROR_COUNT+=1
    )
    
    if exist "%BASE_DIR%\frontend\web\index.html" (
        echo [√] 用户端前端文件存在
    ) else (
        echo [×] 用户端前端文件不存在
        set /a ERROR_COUNT+=1
    )
    
    if exist "%BASE_DIR%\frontend\admin\index.html" (
        echo [√] 管理端前端文件存在
    ) else (
        echo [×] 管理端前端文件不存在
        set /a ERROR_COUNT+=1
    )
    
    if exist "%BASE_DIR%\nginx\nginx.exe" (
        echo [√] Nginx 存在
    ) else (
        echo [×] Nginx 不存在
        set /a ERROR_COUNT+=1
    )
) else (
    echo [×] 部署目录不存在: %BASE_DIR%
    set /a ERROR_COUNT+=1
)

echo.
:: 检查端口占用
echo [5/7] 检查端口占用...
netstat -ano | findstr ":80" | findstr "LISTENING" >nul
if %errorlevel% equ 0 (
    echo [!] 端口 80 已被占用
    netstat -ano | findstr ":80" | findstr "LISTENING"
) else (
    echo [√] 端口 80 可用
)

netstat -ano | findstr ":8080" | findstr "LISTENING" >nul
if %errorlevel% equ 0 (
    echo [!] 端口 8080 已被占用
    netstat -ano | findstr ":8080" | findstr "LISTENING"
) else (
    echo [√] 端口 8080 可用
)

echo.
:: 检查数据库连接
echo [6/7] 检查数据库...
mysql -u root -proot -e "USE shipin; SELECT COUNT(*) FROM admin;" >nul 2>&1
if %errorlevel% equ 0 (
    echo [√] 数据库连接成功，shipin 数据库存在
) else (
    echo [×] 数据库连接失败或 shipin 数据库不存在
    echo     请检查 MySQL 密码或运行 init-db.bat
    set /a ERROR_COUNT+=1
)

echo.
:: 检查上传目录
echo [7/7] 检查上传目录...
if exist "%BASE_DIR%\upload" (
    echo [√] 上传目录存在
    if exist "%BASE_DIR%\upload\videos" (
        echo [√] 视频目录存在
    ) else (
        echo [!] 视频目录不存在，将自动创建
        mkdir "%BASE_DIR%\upload\videos"
    )
    if exist "%BASE_DIR%\upload\images" (
        echo [√] 图片目录存在
    ) else (
        echo [!] 图片目录不存在，将自动创建
        mkdir "%BASE_DIR%\upload\images"
    )
) else (
    echo [×] 上传目录不存在
    set /a ERROR_COUNT+=1
)

echo.
echo ========================================
if %ERROR_COUNT% equ 0 (
    echo    检查完成，环境正常！
    echo    可以运行 start-all.bat 启动服务
) else (
    echo    发现 %ERROR_COUNT% 个错误
    echo    请根据上述提示修复后再启动服务
)
echo ========================================
echo.
pause
