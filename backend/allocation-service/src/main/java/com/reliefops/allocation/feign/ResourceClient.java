package com.reliefops.allocation.feign;

import java.util.List;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;

import com.reliefops.allocation.dto.ResourceResponse;

@FeignClient(name = "RESOURCE-SERVICE")
public interface ResourceClient {

    @GetMapping("/api/resources")
    List<ResourceResponse> getAllResources();

}