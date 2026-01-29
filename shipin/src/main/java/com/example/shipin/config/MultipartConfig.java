package com.example.shipin.config;

import jakarta.servlet.MultipartConfigElement;
import org.springframework.boot.web.servlet.MultipartConfigFactory;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.util.unit.DataSize;

@Configuration
public class MultipartConfig {
    
    @Bean
    public MultipartConfigElement multipartConfigElement() {
        MultipartConfigFactory factory = new MultipartConfigFactory();
        // 设置单个文件最大大小 2GB
        factory.setMaxFileSize(DataSize.ofGigabytes(2));
        // 设置总上传数据最大大小 2GB
        factory.setMaxRequestSize(DataSize.ofGigabytes(2));
        // 设置文件大小阈值，超过此值将写入临时文件
        factory.setFileSizeThreshold(DataSize.ofMegabytes(10));
        return factory.createMultipartConfig();
    }
}
