package com.reliefops.resource.service;

import java.util.List;

import com.reliefops.resource.dto.ResourceRequest;
import com.reliefops.resource.dto.ResourceResponse;

public interface ResourceService {

    ResourceResponse createResource(ResourceRequest request);

    List<ResourceResponse> getAllResources();

    ResourceResponse getResourceById(Long id);

    ResourceResponse updateResource(Long id, ResourceRequest request);

    ResourceResponse dispatchResource(Long id, Integer quantity);

    ResourceResponse restockResource(Long id, Integer quantity);

    void deleteResource(Long id);

}