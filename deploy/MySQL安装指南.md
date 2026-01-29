# MySQL 8.0 ZIP 包安装指南（Windows 10）

## 第一步：下载 MySQL

### 方法一：官网下载
1. 访问：https://dev.mysql.com/downloads/mysql/
2. 选择操作系统：**Windows**
3. 下载：**Windows (x86, 64-bit), ZIP Archive**
4. 点击 **Download** 按钮
5. 可以选择 "No thanks, just start my download" 跳过登录

### 方法二：国内镜像（推荐，速度快）
- 清华镜像：https://mirrors.tuna.tsinghua.edu.cn/mysql/downloads/MySQL-8.0/
- 下载文件：`mysql-8.0.xx-winx64.zip`（约 200MB）

---

## 第二步：解压和配置

### 2.1 解压文件
将下载的 ZIP 文件解压到：`D:\mysql\`

解压后目录结构：
```
D:\mysql\
├── bin\
├── docs\
├── include\
├── lib\
├── share\
└── ...
```

### 2.2 创建配置文件
在 `D:\mysql\` 目录下创建 `my.ini` 文件，内容如下：

```ini
[mysqld]
# 设置端口
port=3306

# 设置mysql的安装目录（改成你的实际路径）
basedir=D:/mysql

# 设置mysql数据库的数据存放目录（改成你的实际路径）
datadir=D:/mysql/data

# 允许最大连接数
max_connections=200

# 允许连接失败的次数
max_connect_errors=10

# 服务端使用的字符集
character-set-server=utf8mb4

# 默认存储引擎
default-storage-engine=INNODB

# 默认认证插件
default_authentication_plugin=mysql_native_password

[mysql]
# 客户端使用的字符集
default-character-set=utf8mb4

[client]
# 客户端默认端口
port=3306
default-character-set=utf8mb4
```

### 2.3 创建 data 目录
```cmd
mkdir D:\mysql\data
```

---

## 第三步：初始化 MySQL

### 3.1 以管理员身份打开 CMD
右键点击"开始菜单" → 选择"命令提示符(管理员)"或"Windows PowerShell(管理员)"

### 3.2 进入 MySQL bin 目录
```cmd
cd D:\mysql\bin
```

### 3.3 初始化数据库
```cmd
mysqld --initialize --console
```

**重要：记住输出的临时密码！**

输出示例：
```
[Note] A temporary password is generated for root@localhost: Abc123def456
```
临时密码是：`Abc123def456`（你的会不一样）

---

## 第四步：安装 MySQL 服务

### 4.1 安装服务
```cmd
mysqld --install MySQL80
```

看到 `Service successfully installed.` 表示成功

### 4.2 启动服务
```cmd
net start MySQL80
```

---

## 第五步：修改 root 密码

### 5.1 登录 MySQL
```cmd
mysql -u root -p
```
输入刚才记下的临时密码

### 5.2 修改密码为 root
```sql
ALTER USER 'root'@'localhost' IDENTIFIED BY 'root';
FLUSH PRIVILEGES;
```

### 5.3 退出
```sql
exit
```

### 5.4 测试新密码
```cmd
mysql -u root -proot
```
能登录就成功了！

---

## 第六步：配置环境变量（可选）

1. 右键"此电脑" → 属性 → 高级系统设置 → 环境变量
2. 在"系统变量"中找到 `Path`，点击"编辑"
3. 点击"新建"，添加：`D:\mysql\bin`
4. 确定保存

配置后可以在任意目录直接使用 `mysql` 命令

---

## 常用命令

### 启动 MySQL
```cmd
net start MySQL80
```

### 停止 MySQL
```cmd
net stop MySQL80
```

### 登录 MySQL
```cmd
mysql -u root -proot
```

### 卸载服务（如果需要重装）
```cmd
net stop MySQL80
mysqld --remove MySQL80
```

---

## 验证安装

打开 CMD，执行：
```cmd
mysql -u root -proot -e "SELECT VERSION();"
```

如果显示 MySQL 版本号，说明安装成功！

---

## 下一步

安装完成后，继续按照 `deploy/README.md` 的步骤：
1. 运行 `deploy/scripts/init-db.bat` 初始化数据库
2. 继续安装 Redis、Nginx 等其他组件
