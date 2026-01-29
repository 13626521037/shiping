@echo off
chcp 65001 >nul
echo ========================================
echo    数据库初始化脚本
echo ========================================
echo.

:: 提示输入密码
set /p DB_PASSWORD="请输入 MySQL root 密码 (默认: root): "
if "%DB_PASSWORD%"=="" set DB_PASSWORD=root

echo.
echo 正在连接数据库...
mysql -u root -p%DB_PASSWORD% -e "SELECT 1" >nul 2>&1
if %errorlevel% neq 0 (
    echo [×] 数据库连接失败，请检查密码
    pause
    exit /b 1
)

echo [√] 连接成功！
echo.

:: 查找 schema.sql 文件
set SCHEMA_FILE=
if exist "%~dp0..\..\shipin\src\main\resources\db\schema.sql" (
    set SCHEMA_FILE=%~dp0..\..\shipin\src\main\resources\db\schema.sql
) else if exist "D:\shipin-project\shipin\src\main\resources\db\schema.sql" (
    set SCHEMA_FILE=D:\shipin-project\shipin\src\main\resources\db\schema.sql
) else (
    echo [×] 找不到 schema.sql 文件
    echo 请手动执行以下 SQL:
    echo.
    echo CREATE DATABASE shipin CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
    echo USE shipin;
    echo -- 然后导入项目中的 shipin/src/main/resources/db/schema.sql
    echo.
    pause
    exit /b 1
)

echo 找到 SQL 文件: %SCHEMA_FILE%
echo.
echo 正在创建数据库和表...

mysql -u root -p%DB_PASSWORD% < "%SCHEMA_FILE%"

if %errorlevel% equ 0 (
    echo.
    echo ========================================
    echo    数据库初始化完成！
    echo ========================================
    echo.
    echo 数据库名: shipin
    echo 默认管理员: admin / admin
    echo.
) else (
    echo.
    echo [×] 数据库初始化失败
    echo.
)

pause
