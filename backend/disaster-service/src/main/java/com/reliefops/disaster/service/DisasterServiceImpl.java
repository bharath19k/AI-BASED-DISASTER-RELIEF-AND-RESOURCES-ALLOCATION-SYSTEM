package com.reliefops.disaster.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.reliefops.disaster.dto.DisasterRequest;
import com.reliefops.disaster.dto.DisasterResponse;
import com.reliefops.disaster.dto.ResourceResponse;
import com.reliefops.disaster.entity.Disaster;
import com.reliefops.disaster.entity.DisasterStatus;
import com.reliefops.disaster.exception.ResourceNotFoundException;
import com.reliefops.disaster.feign.ResourceClient;
import com.reliefops.disaster.repository.DisasterRepository;

@Service
public class DisasterServiceImpl implements DisasterService {

    private final DisasterRepository repository;
    private final ResourceClient resourceClient;

    public DisasterServiceImpl(DisasterRepository repository,
                               ResourceClient resourceClient) {
        this.repository = repository;
        this.resourceClient = resourceClient;
    }

    @Override
    public DisasterResponse createDisaster(DisasterRequest request) {

        Disaster disaster = new Disaster();

        disaster.setTitle(request.getTitle());
        disaster.setDescription(request.getDescription());
        disaster.setSeverity(request.getSeverity());
        disaster.setLocation(request.getLocation());
        disaster.setLatitude(request.getLatitude());
        disaster.setLongitude(request.getLongitude());
        disaster.setReportedBy(request.getReportedBy());
        disaster.setStatus(DisasterStatus.REPORTED);

        Disaster saved = repository.save(disaster);

        return mapToResponse(saved);
    }

    @Override
    public List<DisasterResponse> getAllDisasters() {

        return repository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public DisasterResponse getDisasterById(Long id) {

        Disaster disaster = repository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Disaster not found"));

        return mapToResponse(disaster);
    }

    @Override
    public DisasterResponse updateDisaster(Long id, DisasterRequest request) {

        Disaster disaster = repository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Disaster not found"));

        disaster.setTitle(request.getTitle());
        disaster.setDescription(request.getDescription());
        disaster.setSeverity(request.getSeverity());
        disaster.setLocation(request.getLocation());
        disaster.setLatitude(request.getLatitude());
        disaster.setLongitude(request.getLongitude());
        disaster.setReportedBy(request.getReportedBy());

        Disaster updated = repository.save(disaster);

        return mapToResponse(updated);
    }

    @Override
    public void deleteDisaster(Long id) {

        if (!repository.existsById(id)) {
            throw new ResourceNotFoundException("Disaster not found");
        }

        repository.deleteById(id);
    }

    // ===========================
    // Feign Client Method
    // ===========================

    @Override
    public List<ResourceResponse> getAvailableResources() {
        return resourceClient.getAllResources();
    }

    // ===========================

    private DisasterResponse mapToResponse(Disaster disaster) {

        DisasterResponse response = new DisasterResponse();

        response.setId(disaster.getId());
        response.setTitle(disaster.getTitle());
        response.setDescription(disaster.getDescription());
        response.setSeverity(disaster.getSeverity());
        response.setStatus(disaster.getStatus());
        response.setLocation(disaster.getLocation());
        response.setLatitude(disaster.getLatitude());
        response.setLongitude(disaster.getLongitude());
        response.setReportedBy(disaster.getReportedBy());
        response.setReportedTime(disaster.getReportedTime());

        return response;
    }

}