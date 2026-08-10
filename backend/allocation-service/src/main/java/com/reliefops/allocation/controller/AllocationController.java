package com.reliefops.allocation.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.reliefops.allocation.dto.AllocationResponse;
import com.reliefops.allocation.service.AllocationService;

@RestController
@RequestMapping("/api/allocations")
public class AllocationController {

    private final AllocationService allocationService;

    public AllocationController(AllocationService allocationService) {
        this.allocationService = allocationService;
    }

    @GetMapping
    public List<AllocationResponse> getAllocations() {
        return allocationService.getResourceAllocations();
    }

}