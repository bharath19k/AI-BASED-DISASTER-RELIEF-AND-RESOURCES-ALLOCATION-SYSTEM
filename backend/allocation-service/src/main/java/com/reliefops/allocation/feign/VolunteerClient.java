package com.reliefops.allocation.feign;

import java.util.List;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;

import com.reliefops.allocation.dto.VolunteerResponse;

@FeignClient(name = "VOLUNTEER-SERVICE")
public interface VolunteerClient {

    @GetMapping("/api/volunteers")
    List<VolunteerResponse> getAllVolunteers();

}