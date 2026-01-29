@echo off
chcp 65001 >nul
echo ========================================
echo    项目构建脚本
echo ========================================
echo.

:: 检查项目目录
set PROJECT_DIR=%~dp0..\..
if not exist "%PROJECT_DIR%\shipin\pom.xml" (
    echo [×] 找不到项目目录
    echo 请确保脚本在 deploy/scripts/ 目录下
    pause
    exit /b 1
)

echo 项目目录: %PROJECT_DIR%
echo.

:: 询问是否构建后端
set /p BUILD_BACKEND="是否构建后端? (Y/N, 默认 Y): "
if "%BUILD_BACKEND%"=="" set BUILD_BACKEND=Y

:: 询问是否构建前端
set /p BUILD_FRONTEND="是否构建前端? (Y/N, 默认 Y): "
if "%BUILD_FRONTEND%"=="" set BUILD_FRONTEND=Y

:: 询问是否自动复制到部署目录
set /p AUTO_COPY="是否自动复制到部署目录? (Y/N, 默认 Y): "
if "%AUTO_COPY%"=="" set AUTO_COPY=Y

set DEPLOY_DIR=D:\shipin-server

echo.
echo ========================================
echo 开始构建...
echo ========================================

:: 构建后端
if /i "%BUILD_BACKEND%"=="Y" (
    echo.
    echo [1/3] 构建后端...
    cd /d "%PROJECT_DIR%\shipin"
    
    call mvnw.cmd clean package -DskipTests
    
    if %errorlevel% equ 0 (
        echo [√] 后端构建成功
        
        if /i "%AUTO_COPY%"=="Y" (
            if not exist "%DEPLOY_DIR%\backend" mkdir "%DEPLOY_DIR%\backend"
            copy /Y "target\shipin-0.0.1-SNAPSHOT.jar" "%DEPLOY_DIR%\backend\"
            echo [√] 已复制到 %DEPLOY_DIR%\backend\
        )
    ) else (
        echo [×] 后端构建失败
        pause
        exit /b 1
    )
)

:: 构建前端 - 用户端
if /i "%BUILD_FRONTEND%"=="Y" (
    echo.
    echo [2/3] 构建前端 - 用户端...
    cd /d "%PROJECT_DIR%\shipin-web"
    
    if not exist "node_modules" (
        echo 首次构建，正在安装依赖...
        call npm install
    )
    
    call npm run build
    
    if %errorlevel% equ 0 (
        echo [√] 用户端构建成功
        
        if /i "%AUTO_COPY%"=="Y" (
            if not exist "%DEPLOY_DIR%\frontend\web" mkdir "%DEPLOY_DIR%\frontend\web"
            xcopy /E /Y /I "dist\*" "%DEPLOY_DIR%\frontend\web\"
            echo [√] 已复制到 %DEPLOY_DIR%\frontend\web\
        )
    ) else (
        echo [×] 用户端构建失败
        pause
        exit /b 1
    )
    
    echo.
    echo [3/3] 构建前端 - 管理端...
    cd /d "%PROJECT_DIR%\shipin-admin"
    
    if not exist "node_modules" (
        echo 首次构建，正在安装依赖...
        call npm install
    )
    
    call npm run build
    
    if %errorlevel% equ 0 (
        echo [√] 管理端构建成功
        
        if /i "%AUTO_COPY%"=="Y" (
            if not exist "%DEPLOY_DIR%\frontend\admin" mkdir "%DEPLOY_DIR%\frontend\admin"
            xcopy /E /Y /I "dist\*" "%DEPLOY_DIR%\frontend\admin\"
            echo [√] 已复制到 %DEPLOY_DIR%\frontend\admin\
        )
    ) else (
        echo [×] 管理端构建失败
        pause
        exit /b 1
    )
)

echo.
echo ========================================
echo    构建完成！
echo ========================================
echo.

if /i "%AUTO_COPY%"=="Y" (
    echo 文件已复制到部署目录: %DEPLOY_DIR%
    echo 可以运行 start-all.bat 启动服务
) else (
    echo 构建产物位置:
    echo   后端: %PROJECT_DIR%\shipin\target\shipin-0.0.1-SNAPSHOT.jar
    echo   用户端: %PROJECT_DIR%\shipin-web\dist\
    echo   管理端: %PROJECT_DIR%\shipin-admin\dist\
)

echo.
pause
