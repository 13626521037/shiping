package com.example.shipin;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;


@SpringBootApplication
@MapperScan("com.example.shipin.mapper")
public class ShipinApplication {

    public static void main(String[] args) {
        SpringApplication.run(ShipinApplication.class, args);
    }
}