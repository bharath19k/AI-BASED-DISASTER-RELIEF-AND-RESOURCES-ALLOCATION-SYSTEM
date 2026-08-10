package com.reliefops.volunteer.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.security.web.util.matcher.AntPathRequestMatcher;

import com.reliefops.volunteer.security.JwtAuthenticationFilter;

@Configuration
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    public SecurityConfig(JwtAuthenticationFilter jwtAuthenticationFilter) {
        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
    }

    @Bean
    SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        http
            .csrf(csrf -> csrf.disable())
            .cors(Customizer.withDefaults())
            .httpBasic(httpBasic -> httpBasic.disable())
            .formLogin(form -> form.disable())
            .sessionManagement(session ->
                    session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                    .requestMatchers(AntPathRequestMatcher.antMatcher("/error")).permitAll()
                    .requestMatchers(AntPathRequestMatcher.antMatcher("/swagger-ui/**")).permitAll()
                    .requestMatchers(AntPathRequestMatcher.antMatcher("/swagger-ui.html")).permitAll()
                    .requestMatchers(AntPathRequestMatcher.antMatcher("/v3/api-docs/**")).permitAll()
                    .requestMatchers(AntPathRequestMatcher.antMatcher("/v3/api-docs")).permitAll()
                    .requestMatchers(AntPathRequestMatcher.antMatcher("/webjars/**")).permitAll()

                    // Volunteer APIs
                    .requestMatchers(AntPathRequestMatcher.antMatcher(HttpMethod.GET, "/api/volunteers/**")).authenticated()
                    .requestMatchers(AntPathRequestMatcher.antMatcher(HttpMethod.POST, "/api/volunteers/**")).hasAnyRole("ADMIN", "FIELD_OFFICER")
                    .requestMatchers(AntPathRequestMatcher.antMatcher(HttpMethod.PUT, "/api/volunteers/**")).hasAnyRole("ADMIN", "FIELD_OFFICER")
                    .requestMatchers(AntPathRequestMatcher.antMatcher(HttpMethod.PATCH, "/api/volunteers/**")).hasAnyRole("ADMIN", "FIELD_OFFICER", "VOLUNTEER")
                    .requestMatchers(AntPathRequestMatcher.antMatcher(HttpMethod.DELETE, "/api/volunteers/**")).hasAnyRole("ADMIN", "FIELD_OFFICER")

                    .anyRequest().authenticated())
            .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }
}