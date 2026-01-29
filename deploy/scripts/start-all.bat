@echo off
chcp 65001 >nul
echo ========================================
echo    视频网站服务启动脚本
echo ========================================

:: 设置路径
set BASE_DIR=D:\shipin-server
set NGINX_DIR=%BASE_DIR%\nginx
set BACKEND_DIR=%BASE_DIR%\backend
set LOG_DIR=%BASE_DIR%\logs

:: 检查目录是否存在
if not exist "%BASE_DIR%" (
    echo 错误: 找不到部署目录 %BASE_DIR%
    echo 请先按照 README.md 创建目录结构
    pause
    exit /b 1
)

if not exist "%BACKEND_DIR%\shipin-0.0.1-SNAPSHOT.jar" (
    echo 错误: 找不到后端 jar 包
    echo 请先构建并复制 jar 包到 %BACKEND_DIR%
    pause
    exit /b 1
)

:: 创建日志目录
if not exist "%LOG_DIR%" mkdir "%LOG_DIR%"

echo.
echo [1/4] 检查 MySQL 服务...
sc query MySQL80 >nul 2>&1
if %errorlevel% neq 0 (
    echo 警告: MySQL80 服务不存在，尝试查找其他 MySQL 服务...
    sc query | findstr "MySQL" >nul
    if %errorlevel% neq 0 (
        echo 错误: 未找到 MySQL 服务，请先安装 MySQL
        pause
        exit /b 1
    )
) else (
    sc query MySQL80 | find "RUNNING" >nul
    if %errorlevel% neq 0 (
        echo 正在启动 MySQL...
        net start MySQL80
        if %errorlevel% neq 0 (
            echo 错误: MySQL 启动失败，请检查服务
            pause
            exit /b 1
        )
    ) else (
        echo MySQL 已运行
    )
)

echo.
echo [2/4] 检查 Redis 服务...
sc query Redis >nul 2>&1
if %errorlevel% neq 0 (
    echo 警告: Redis 服务不存在
    echo 如果已安装 Redis，请手动启动或配置为 Windows 服务
) else (
    sc query Redis | find "RUNNING" >nul
    if %errorlevel% neq 0 (
        echo 正在启动 Redis...
        net start Redis
    ) else (
        echo Redis 已运行
    )
)

echo.
echo [3/4] 启动后端服务...
:: 检查端口 8080 是否被占用
netstat -ano | findstr ":8080" | findstr "LISTENING" >nul
if %errorlevel% equ 0 (
    echo 警告: 端口 8080 已被占用
    echo 请先停止占用该端口的程序或修改配置
    pause
    exit /b 1
)

cd /d %BACKEND_DIR%
start "视频网站后端" cmd /k "echo 后端服务启动中... && java -jar -Xms512m -Xmx1024m shipin-0.0.1-SNAPSHOT.jar"
echo 后端服务已启动（新窗口）
echo 日志位置: 后端窗口

echo.
echo 等待后端启动（10秒）...
timeout /t 10 /nobreak >nul

echo.
echo [4/4] 启动 Nginx...
:: 检查端口 80 是否被占用
netstat -ano | findstr ":80" | findstr "LISTENING" >nul
if %errorlevel% equ 0 (
    echo 警告: 端口 80 已被占用
    echo 请先停止占用该端口的程序（如 IIS）
    pause
    exit /b 1
)

cd /d %NGINX_DIR%
if not exist "nginx.exe" (
    echo 错误: 找不到 nginx.exe
    echo 请检查 Nginx 是否正确安装到 %NGINX_DIR%
    pause
    exit /b 1
)

start nginx.exe
if %errorlevel% neq 0 (
    echo 错误: Nginx 启动失败
    nginx.exe -t
    pause
    exit /b 1
)
echo Nginx 已启动

echo.
echo ========================================
echo    所有服务已启动！
echo ========================================
echo.
echo 访问地址:
echo   用户端: http://localhost
echo   管理端: http://localhost/admin
echo   API文档: http://localhost/api/doc.html
echo.
echo 默认管理员账号: admin / admin
echo.
echo 提示: 
echo   - 后端日志在单独的窗口中显示
echo   - 关闭后端窗口将停止后端服务
echo   - 使用 stop-all.bat 停止所有服务
echo.
pause
