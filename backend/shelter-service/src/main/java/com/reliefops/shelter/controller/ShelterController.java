package com.reliefops.shelter.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import com.reliefops.shelter.dto.ShelterRequest;
import com.reliefops.shelter.dto.ShelterResponse;
import com.reliefops.shelter.service.ShelterService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/shelters")
public class ShelterController {

    private final ShelterService service;

    public ShelterController(ShelterService service) {
        this.service = service;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ShelterResponse createShelter(@Valid @RequestBody ShelterRequest request) {
        return service.createShelter(request);
    }

    @GetMapping
    public List<ShelterResponse> getAllShelters() {
        return service.getAllShelters();
    }

    @GetMapping("/{id}")
    public ShelterResponse getShelterById(@PathVariable Long id) {
        return service.getShelterById(id);
    }

    @PutMapping("/{id}")
    public ShelterResponse updateShelter(@PathVariable Long id,
                                         @Valid @RequestBody ShelterRequest request) {
        return service.updateShelter(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteShelter(@PathVariable Long id) {
        service.deleteShelter(id);
    }
}