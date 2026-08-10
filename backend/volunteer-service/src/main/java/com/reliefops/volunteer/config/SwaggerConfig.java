package com.reliefops.volunteer.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;

@Configuration
public class SwaggerConfig {

    @Bean
    public OpenAPI volunteerServiceAPI() {

        return new OpenAPI()
                .info(new Info()
                        .title("ReliefOps Volunteer Service API")
                        .description("REST API for Volunteer Management")
                        .version("1.0")
                        .contact(new Contact()
                                .name("Bharath Kumar")
                                .email("bharath@gmail.com")));
    }
}