package com.example.shipin.config;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.example.shipin.entity.Admin;
import com.example.shipin.mapper.AdminMapper;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitConfig implements CommandLineRunner {

    private final AdminMapper adminMapper;
    private final PasswordEncoder passwordEncoder;

    public DataInitConfig(AdminMapper adminMapper, PasswordEncoder passwordEncoder) {
        this.adminMapper = adminMapper;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        // 检查是否存在管理员账号
        Long count = adminMapper.selectCount(new LambdaQueryWrapper<Admin>().eq(Admin::getUsername, "admin"));
        if (count == 0) {
            Admin admin = new Admin();
            admin.setUsername("admin");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setNickname("超级管理员");
            admin.setRole("super_admin");
            admin.setStatus(1);
            adminMapper.insert(admin);
            System.out.println("=== 初始化管理员账号成功 ===");
            System.out.println("用户名: admin");
            System.out.println("密码: admin123");
            System.out.println("===========================");
        }
    }
}
