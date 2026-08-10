package com.reliefops.disaster;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;

@SpringBootApplication
@EnableFeignClients
public class DisasterServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(DisasterServiceApplication.class, args);
    }
}