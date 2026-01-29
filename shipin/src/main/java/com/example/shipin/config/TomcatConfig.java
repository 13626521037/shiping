package com.example.shipin.config;

import org.apache.coyote.http11.AbstractHttp11Protocol;
import org.springframework.boot.web.embedded.tomcat.TomcatServletWebServerFactory;
import org.springframework.boot.web.server.WebServerFactoryCustomizer;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class TomcatConfig {
    
    @Bean
    public WebServerFactoryCustomizer<TomcatServletWebServerFactory> tomcatCustomizer() {
        return factory -> factory.addConnectorCustomizers(connector -> {
            if (connector.getProtocolHandler() instanceof AbstractHttp11Protocol<?>) {
                AbstractHttp11Protocol<?> protocol = (AbstractHttp11Protocol<?>) connector.getProtocolHandler();
                // 设置最大POST大小为-1（无限制）
                protocol.setMaxSwallowSize(-1);
                // 设置最大保存POST大小为-1（无限制）
                protocol.setMaxSavePostSize(-1);
                // 禁用上传超时
                protocol.setDisableUploadTimeout(false);
                // 设置连接超时
                protocol.setConnectionTimeout(600000);
                // 设置keep-alive超时
                protocol.setKeepAliveTimeout(600000);
            }
        });
    }
}
