package com.reliefops.resource.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import com.reliefops.resource.dto.ResourceRequest;
import com.reliefops.resource.dto.ResourceResponse;
import com.reliefops.resource.service.ResourceService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/resources")
public class ResourceController {

    private final ResourceService resourceService;

    public ResourceController(ResourceService resourceService) {
        this.resourceService = resourceService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ResourceResponse createResource(
            @Valid @RequestBody ResourceRequest request) {

        return resourceService.createResource(request);
    }

    @GetMapping
    public List<ResourceResponse> getAllResources() {

        return resourceService.getAllResources();
    }

    @GetMapping("/{id}")
    public ResourceResponse getResourceById(@PathVariable Long id) {

        return resourceService.getResourceById(id);
    }

    @PutMapping("/{id}")
    public ResourceResponse updateResource(
            @PathVariable Long id,
            @Valid @RequestBody ResourceRequest request) {

        return resourceService.updateResource(id, request);
    }

    @PatchMapping("/{id}/dispatch")
    public ResourceResponse dispatchResource(
            @PathVariable Long id,
            @RequestBody(required = false) Map<String, Integer> requestBody) {

        Integer quantity = 50;
        if (requestBody != null && requestBody.containsKey("quantity")) {
            quantity = requestBody.get("quantity");
        }
        return resourceService.dispatchResource(id, quantity);
    }

    @PatchMapping("/{id}/restock")
    public ResourceResponse restockResource(
            @PathVariable Long id,
            @RequestBody(required = false) Map<String, Integer> requestBody) {

        Integer quantity = 100;
        if (requestBody != null && requestBody.containsKey("quantity")) {
            quantity = requestBody.get("quantity");
        }
        return resourceService.restockResource(id, quantity);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteResource(@PathVariable Long id) {

        resourceService.deleteResource(id);
    }

}