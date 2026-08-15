package com.reliefops.disaster.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.security.web.util.matcher.AntPathRequestMatcher;

import com.reliefops.disaster.security.JwtAuthenticationFilter;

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
                    .requestMatchers(AntPathRequestMatcher.antMatcher(HttpMethod.OPTIONS, "/**")).permitAll()
                    .requestMatchers(AntPathRequestMatcher.antMatcher("/error")).permitAll()
                    .requestMatchers(AntPathRequestMatcher.antMatcher("/swagger-ui/**")).permitAll()
                    .requestMatchers(AntPathRequestMatcher.antMatcher("/swagger-ui.html")).permitAll()
                    .requestMatchers(AntPathRequestMatcher.antMatcher("/v3/api-docs/**")).permitAll()
                    .requestMatchers(AntPathRequestMatcher.antMatcher("/v3/api-docs")).permitAll()
                    .requestMatchers(AntPathRequestMatcher.antMatcher("/webjars/**")).permitAll()

                    // Disasters APIs
                    .requestMatchers(AntPathRequestMatcher.antMatcher(HttpMethod.GET, "/api/disasters/**")).authenticated()
                    .requestMatchers(AntPathRequestMatcher.antMatcher(HttpMethod.POST, "/api/disasters/**")).hasRole("ADMIN")
                    .requestMatchers(AntPathRequestMatcher.antMatcher(HttpMethod.PUT, "/api/disasters/**")).hasRole("ADMIN")
                    .requestMatchers(AntPathRequestMatcher.antMatcher(HttpMethod.DELETE, "/api/disasters/**")).hasRole("ADMIN")

                    // SOS Requests APIs
                    .requestMatchers(AntPathRequestMatcher.antMatcher(HttpMethod.GET, "/api/requests/**")).authenticated()
                    .requestMatchers(AntPathRequestMatcher.antMatcher(HttpMethod.POST, "/api/requests/**")).authenticated()
                    .requestMatchers(AntPathRequestMatcher.antMatcher(HttpMethod.PATCH, "/api/requests/**")).hasAnyRole("ADMIN", "FIELD_OFFICER", "VOLUNTEER")

                    // System Stats API
                    .requestMatchers(AntPathRequestMatcher.antMatcher(HttpMethod.GET, "/api/stats/**")).authenticated()

                    .anyRequest().authenticated())
            .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }
}