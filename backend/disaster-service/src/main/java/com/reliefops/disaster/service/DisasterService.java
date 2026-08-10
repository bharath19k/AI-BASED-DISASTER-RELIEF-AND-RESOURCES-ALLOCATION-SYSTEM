package com.reliefops.disaster.service;

import java.util.List;

import com.reliefops.disaster.dto.DisasterRequest;
import com.reliefops.disaster.dto.DisasterResponse;
import com.reliefops.disaster.dto.ResourceResponse;

public interface DisasterService {

    DisasterResponse createDisaster(DisasterRequest request);

    List<DisasterResponse> getAllDisasters();

    DisasterResponse getDisasterById(Long id);

    DisasterResponse updateDisaster(Long id, DisasterRequest request);

    void deleteDisaster(Long id);

    // Feign
    List<ResourceResponse> getAvailableResources();

}