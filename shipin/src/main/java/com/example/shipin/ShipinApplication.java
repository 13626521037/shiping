package com.example.shipin;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

/**
 * 
 *
 * @author 
 * @since 2023-02-20
 */
@SpringBootApplication
@MapperScan("com.example.shipin.mapper")
@EnableScheduling
public class ShipinApplication {

    public static void main(String[] args) {
        SpringApplication.run(ShipinApplication.class, args);
    }
}