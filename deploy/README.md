# 视频网站 Windows 10 服务器部署指南（从零开始）

## 第一步：下载安装软件

### 1.1 安装 JDK 21

1. 下载地址：https://www.oracle.com/java/technologies/downloads/#java21-windows
2. 选择 `Windows x64 Installer` 下载
3. 双击安装，记住安装路径（默认 `C:\Program Files\Java\jdk-21`）
4. 配置环境变量：
   - 右键"此电脑" → 属性 → 高级系统设置 → 环境变量
   - 新建系统变量：`JAVA_HOME` = `C:\Program Files\Java\jdk-21`
   - 编辑 `Path`，添加：`%JAVA_HOME%\bin`
5. 打开 CMD 验证：`java -version`（应显示 java version "21.x.x"）

### 1.2 安装 MySQL 8.0

1. 下载地址：https://dev.mysql.com/downloads/installer/
2. 选择 `mysql-installer-community-8.0.xx.msi`
3. 安装时选择 "Server only"
4. 设置 root 密码为：`root`（或你自己的密码）
5. 勾选 "Configure MySQL Server as a Windows Service"
6. 服务名保持默认 `MySQL80`
7. 完成安装

### 1.3 安装 Redis

1. 下载地址：https://github.com/tporadowski/redis/releases
2. 下载 `Redis-x64-5.0.14.1.msi`
3. 双击安装，勾选 "Add the Redis installation folder to the PATH"
4. 勾选 "Add Windows Service"
5. 端口保持默认 6379
6. 完成安装

### 1.4 安装 Nginx

1. 下载地址：https://nginx.org/en/download.html
2. 下载 `nginx/Windows-1.26.x` 的 zip 包
3. 解压到 `D:\shipin-server\nginx\`
4. 目录结构应该是 `D:\shipin-server\nginx\nginx.exe`

### 1.5 安装 Node.js（构建前端用）

1. 下载地址：https://nodejs.org/
2. 下载 LTS 版本（18.x 或 20.x）
3. 双击安装，一路下一步
4. 打开 CMD 验证：`node -v` 和 `npm -v`

---

## 第二步：创建目录结构

打开 CMD，执行以下命令：

```cmd
mkdir D:\shipin-server
mkdir D:\shipin-server\backend
mkdir D:\shipin-server\frontend
mkdir D:\shipin-server\frontend\web
mkdir D:\shipin-server\frontend\admin
mkdir D:\shipin-server\upload
mkdir D:\shipin-server\upload\videos
mkdir D:\shipin-server\upload\images
mkdir D:\shipin-server\upload\avatars
mkdir D:\shipin-server\logs
mkdir D:\shipin-server\scripts
```

---

## 第三步：初始化数据库

### 3.1 打开 MySQL 命令行

```cmd
mysql -u root -p
```
输入密码 `root`

### 3.2 导入数据库表结构

**方法一：使用 MySQL 命令行导入（推荐）**

```cmd
mysql -u root -proot shipin < D:\shipin-project\shipin\src\main\resources\db\schema.sql
```

**方法二：手动执行 SQL**

打开 MySQL 命令行：
```cmd
mysql -u root -proot
```

然后执行：
```sql
source D:/shipin-project/shipin/src/main/resources/db/schema.sql
```

或者用 Navicat 等工具打开 `D:\shipin-project\shipin\src\main\resources\db\schema.sql` 文件并执行。

**默认账号：**
- 管理员：admin / admin123

输入 `exit` 退出 MySQL。

---

## 第四步：复制项目到服务器并构建

### 4.1 复制项目

把整个项目文件夹复制到服务器，比如放到 `D:\shipin-project\`

### 4.2 构建后端

打开 CMD：

```cmd
cd D:\shipin-project\shipin
mvnw.cmd clean package -DskipTests
```

等待构建完成（第一次会下载依赖，需要几分钟）

构建成功后，复制 jar 包：

```cmd
copy D:\shipin-project\shipin\target\shipin-0.0.1-SNAPSHOT.jar D:\shipin-server\backend\
```

### 4.3 构建前端（用户端）

```cmd
cd D:\shipin-project\shipin-web
npm install
npm run build
```

复制构建产物：

```cmd
xcopy D:\shipin-project\shipin-web\dist\* D:\shipin-server\frontend\web\ /E /Y
```

### 4.4 构建前端（管理端）

```cmd
cd D:\shipin-project\shipin-admin
npm install
npm run build
```

复制构建产物：

```cmd
xcopy D:\shipin-project\shipin-admin\dist\* D:\shipin-server\frontend\admin\ /E /Y
```

---

## 第五步：配置 Nginx

### 5.1 复制配置文件

```cmd
copy D:\shipin-project\deploy\nginx.conf D:\shipin-server\nginx\conf\nginx.conf
```

### 5.2 检查配置文件路径

用记事本打开 `D:\shipin-server\nginx\conf\nginx.conf`，确认以下路径正确：

- `D:/shipin-server/frontend/web` - 用户端前端
- `D:/shipin-server/frontend/admin` - 管理端前端
- `D:/shipin-server/upload` - 上传文件目录

---

## 第六步：复制启动脚本

```cmd
copy D:\shipin-project\deploy\scripts\*.bat D:\shipin-server\scripts\
```

---

## 第七步：修改后端配置（如果密码不是 root）

如果你的 MySQL 密码不是 `root`，需要修改配置。

用记事本打开 `D:\shipin-server\backend\` 目录，创建 `application-prod.yml` 文件：

```yaml
spring:
  datasource:
    password: 你的MySQL密码
  data:
    redis:
      password: 你的Redis密码（如果有）

upload:
  path: D:/shipin-server/upload/
```

然后修改启动脚本，在 java 命令中添加 `--spring.profiles.active=prod`

---

## 第八步：启动服务

### 方式一：使用启动脚本（推荐）

双击运行 `D:\shipin-server\scripts\start-all.bat`

### 方式二：手动启动

1. 确保 MySQL 和 Redis 服务已启动（安装时已设为自动启动）

2. 启动后端：
```cmd
cd D:\shipin-server\backend
java -jar -Xms512m -Xmx1024m shipin-0.0.1-SNAPSHOT.jar
```

3. 启动 Nginx：
```cmd
cd D:\shipin-server\nginx
start nginx.exe
```

---

## 第九步：访问测试

- 用户端：http://localhost 或 http://服务器IP
- 管理端：http://localhost/admin 或 http://服务器IP/admin
- 管理员账号：admin / admin123

---

## 常见问题

### Q1: 端口被占用
```cmd
netstat -ano | findstr :80
netstat -ano | findstr :8080
```
找到占用端口的进程 PID，然后 `taskkill /PID xxx /F`

### Q2: Nginx 启动失败
检查配置文件语法：
```cmd
cd D:\shipin-server\nginx
nginx.exe -t
```

### Q3: 后端启动失败
查看日志：`D:\shipin-server\logs\backend.log`

### Q4: 数据库连接失败
- 检查 MySQL 服务是否启动
- 检查用户名密码是否正确
- 检查数据库 shipin 是否存在

### Q5: 停止服务
双击运行 `D:\shipin-server\scripts\stop-all.bat`

或手动：
```cmd
# 停止 Nginx
cd D:\shipin-server\nginx
nginx.exe -s quit

# 停止后端（关闭 CMD 窗口或 Ctrl+C）
```

---

## 文件清单

部署完成后，服务器目录结构：

```
D:\shipin-server\
├── backend\
│   └── shipin-0.0.1-SNAPSHOT.jar    # 后端程序
├── frontend\
│   ├── web\                          # 用户端静态文件
│   │   ├── index.html
│   │   └── assets\
│   └── admin\                        # 管理端静态文件
│       ├── index.html
│       └── assets\
├── nginx\
│   ├── nginx.exe
│   └── conf\
│       └── nginx.conf                # Nginx 配置
├── upload\                           # 上传文件存储
│   ├── videos\
│   ├── images\
│   └── avatars\
├── logs\                             # 日志目录
└── scripts\
    ├── start-all.bat                 # 启动脚本
    └── stop-all.bat                  # 停止脚本
```
