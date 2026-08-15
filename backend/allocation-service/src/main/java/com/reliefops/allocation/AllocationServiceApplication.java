package com.reliefops.allocation;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;

import com.reliefops.allocation.config.FeignClientInterceptor;

@SpringBootApplication
@EnableFeignClients(defaultConfiguration = FeignClientInterceptor.class)
public class AllocationServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(AllocationServiceApplication.class, args);
    }

}