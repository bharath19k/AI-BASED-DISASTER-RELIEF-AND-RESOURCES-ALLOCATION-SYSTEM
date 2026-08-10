package com.reliefops.allocation.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;

@Configuration
public class SwaggerConfig {

    @Bean
    public OpenAPI allocationServiceAPI() {

        return new OpenAPI()
                .info(new Info()
                        .title("ReliefOps Allocation Service API")
                        .description("REST API for Disaster Resource Allocation")
                        .version("1.0")
                        .contact(new Contact()
                                .name("Bharath Kumar")
                                .email("bharath@gmail.com")));
    }
}