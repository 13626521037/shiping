# 编译错误排查指南

## 错误：未命名类是预览功能

### 原因
这个错误通常是由于：
1. IDE 缓存问题
2. 编译器配置问题
3. 临时文件冲突

### 解决步骤

#### 方法1：清理项目（推荐）
```bash
cd shipin
mvnw clean
# 或者
.\mvnw.cmd clean
```

#### 方法2：删除 target 目录
```bash
cd shipin
rmdir /s /q target
```

#### 方法3：重新编译
```bash
cd shipin
mvnw clean compile
# 或者
.\mvnw.cmd clean compile
```

#### 方法4：在 IDE 中操作
- **IDEA**: File -> Invalidate Caches / Restart
- **Eclipse**: Project -> Clean
- **VS Code**: 重启 VS Code

### 验证修复
编译成功后，应该看到类似输出：
```
[INFO] BUILD SUCCESS
```

### 如果问题依然存在
检查 Java 版本是否正确：
```bash
java -version
```

应该显示 Java 17 或更高版本。

### 常见问题

**Q: 为什么会出现这个错误？**
A: 通常是 IDE 的编译缓存与实际代码不同步导致的。

**Q: 需要修改代码吗？**
A: 不需要，代码本身没有问题，只需要清理缓存即可。

**Q: 会影响运行吗？**
A: 清理缓存后重新编译，不会影响功能。
