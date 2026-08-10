package com.reliefops.allocation.feign;

import java.util.List;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;

import com.reliefops.allocation.dto.DisasterResponse;

@FeignClient(name = "DISASTER-SERVICE")
public interface DisasterClient {

    @GetMapping("/api/disasters")
    List<DisasterResponse> getAllDisasters();

}