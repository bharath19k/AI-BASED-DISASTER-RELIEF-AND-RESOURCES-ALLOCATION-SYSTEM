package com.reliefops.allocation.feign;

import java.util.List;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;

import com.reliefops.allocation.dto.ShelterResponse;

@FeignClient(name = "SHELTER-SERVICE")
public interface ShelterClient {

    @GetMapping("/api/shelters")
    List<ShelterResponse> getAllShelters();

}