package com.reliefops.resource.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.reliefops.resource.dto.ResourceRequest;
import com.reliefops.resource.dto.ResourceResponse;
import com.reliefops.resource.entity.Resource;
import com.reliefops.resource.entity.ResourceStatus;
import com.reliefops.resource.exception.ResourceNotFoundException;
import com.reliefops.resource.repository.ResourceRepository;

@Service
public class ResourceServiceImpl implements ResourceService {

    private final ResourceRepository repository;

    public ResourceServiceImpl(ResourceRepository repository) {
        this.repository = repository;
    }

    @Override
    public ResourceResponse createResource(ResourceRequest request) {

        Resource resource = new Resource();

        resource.setResourceName(request.getResourceName());
        resource.setResourceType(request.getResourceType());
        resource.setQuantityAvailable(request.getQuantityAvailable());
        resource.setUnit(request.getUnit());
        resource.setWarehouseLocation(request.getWarehouseLocation());

        if (request.getQuantityAvailable() > 20) {
            resource.setStatus(ResourceStatus.AVAILABLE);
        } else if (request.getQuantityAvailable() > 0) {
            resource.setStatus(ResourceStatus.LOW_STOCK);
        } else {
            resource.setStatus(ResourceStatus.OUT_OF_STOCK);
        }

        Resource saved = repository.save(resource);

        return mapToResponse(saved);
    }

    @Override
    public List<ResourceResponse> getAllResources() {

        return repository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public ResourceResponse getResourceById(Long id) {

        Resource resource = repository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Resource not found"));

        return mapToResponse(resource);
    }

    @Override
    public ResourceResponse updateResource(Long id, ResourceRequest request) {

        Resource resource = repository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Resource not found"));

        resource.setResourceName(request.getResourceName());
        resource.setResourceType(request.getResourceType());
        resource.setQuantityAvailable(request.getQuantityAvailable());
        resource.setUnit(request.getUnit());
        resource.setWarehouseLocation(request.getWarehouseLocation());

        if (request.getQuantityAvailable() > 20) {
            resource.setStatus(ResourceStatus.AVAILABLE);
        } else if (request.getQuantityAvailable() > 0) {
            resource.setStatus(ResourceStatus.LOW_STOCK);
        } else {
            resource.setStatus(ResourceStatus.OUT_OF_STOCK);
        }

        Resource updated = repository.save(resource);

        return mapToResponse(updated);
    }

    @Override
    public ResourceResponse dispatchResource(Long id, Integer quantity) {
        Resource resource = repository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Resource not found"));

        int qtyToDispatch = (quantity != null && quantity > 0) ? quantity : 50;
        int currentQty = resource.getQuantityAvailable() != null ? resource.getQuantityAvailable() : 0;
        int newQty = Math.max(0, currentQty - qtyToDispatch);

        resource.setQuantityAvailable(newQty);

        if (newQty > 20) {
            resource.setStatus(ResourceStatus.AVAILABLE);
        } else if (newQty > 0) {
            resource.setStatus(ResourceStatus.LOW_STOCK);
        } else {
            resource.setStatus(ResourceStatus.OUT_OF_STOCK);
        }

        Resource updated = repository.save(resource);

        return mapToResponse(updated);
    }

    @Override
    public ResourceResponse restockResource(Long id, Integer quantity) {
        Resource resource = repository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Resource not found"));

        int qtyToAdd = (quantity != null && quantity > 0) ? quantity : 100;
        int currentQty = resource.getQuantityAvailable() != null ? resource.getQuantityAvailable() : 0;
        int newQty = currentQty + qtyToAdd;

        resource.setQuantityAvailable(newQty);

        if (newQty > 20) {
            resource.setStatus(ResourceStatus.AVAILABLE);
        } else if (newQty > 0) {
            resource.setStatus(ResourceStatus.LOW_STOCK);
        } else {
            resource.setStatus(ResourceStatus.OUT_OF_STOCK);
        }

        Resource updated = repository.save(resource);

        return mapToResponse(updated);
    }

    @Override
    public void deleteResource(Long id) {

        if (!repository.existsById(id)) {
            throw new ResourceNotFoundException("Resource not found");
        }

        repository.deleteById(id);
    }

    private ResourceResponse mapToResponse(Resource resource) {

        ResourceResponse response = new ResourceResponse();

        response.setId(resource.getId());
        response.setResourceName(resource.getResourceName());
        response.setResourceType(resource.getResourceType());
        response.setQuantityAvailable(resource.getQuantityAvailable());
        response.setUnit(resource.getUnit());
        response.setWarehouseLocation(resource.getWarehouseLocation());
        response.setStatus(resource.getStatus());
        response.setLastUpdated(resource.getLastUpdated());

        return response;
    }
}