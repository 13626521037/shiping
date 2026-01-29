package com.example.shipin.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.CacheControl;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
import java.util.concurrent.TimeUnit;

@Configuration
public class WebMvcConfig implements WebMvcConfigurer {
    @Value("${upload.path}")
    private String uploadPath;

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        // 视频文件 - 支持 Range 请求，缓存1天
        registry.addResourceHandler("/upload/videos/**")
                .addResourceLocations("file:" + uploadPath + "videos/")
                .setCacheControl(CacheControl.maxAge(1, TimeUnit.DAYS).cachePublic());
        
        // 图片文件 - 缓存7天
        registry.addResourceHandler("/upload/images/**")
                .addResourceLocations("file:" + uploadPath + "images/")
                .setCacheControl(CacheControl.maxAge(7, TimeUnit.DAYS).cachePublic());
        
        // 头像文件 - 缓存1天
        registry.addResourceHandler("/upload/avatars/**")
                .addResourceLocations("file:" + uploadPath + "avatars/")
                .setCacheControl(CacheControl.maxAge(1, TimeUnit.DAYS).cachePublic());
        
        // 其他上传文件
        registry.addResourceHandler("/upload/**")
                .addResourceLocations("file:" + uploadPath)
                .setCacheControl(CacheControl.maxAge(1, TimeUnit.HOURS).cachePublic());
    }
}
