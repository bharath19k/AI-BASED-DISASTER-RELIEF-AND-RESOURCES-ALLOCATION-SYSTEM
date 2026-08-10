package com.reliefops.disaster.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import com.reliefops.disaster.dto.DisasterRequest;
import com.reliefops.disaster.dto.DisasterResponse;
import com.reliefops.disaster.dto.ResourceResponse;
import com.reliefops.disaster.service.DisasterService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/disasters")
public class DisasterController {

    private final DisasterService disasterService;

    public DisasterController(DisasterService disasterService) {
        this.disasterService = disasterService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public DisasterResponse createDisaster(
            @Valid @RequestBody DisasterRequest request) {

        return disasterService.createDisaster(request);
    }

    @GetMapping
    public List<DisasterResponse> getAllDisasters() {

        return disasterService.getAllDisasters();
    }

    @GetMapping("/{id}")
    public DisasterResponse getDisasterById(@PathVariable Long id) {

        return disasterService.getDisasterById(id);
    }

    @PutMapping("/{id}")
    public DisasterResponse updateDisaster(
            @PathVariable Long id,
            @Valid @RequestBody DisasterRequest request) {

        return disasterService.updateDisaster(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteDisaster(@PathVariable Long id) {

        disasterService.deleteDisaster(id);
    }

    // =============================
    // Feign Endpoint
    // =============================

    @GetMapping("/resources")
    public List<ResourceResponse> getResources() {
        return disasterService.getAvailableResources();
    }

}