package com.reliefops.allocation.service;

import java.util.ArrayList;
import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import com.reliefops.allocation.dto.AllocationResponse;
import com.reliefops.allocation.dto.DisasterResponse;
import com.reliefops.allocation.dto.ResourceResponse;
import com.reliefops.allocation.dto.ShelterResponse;
import com.reliefops.allocation.dto.VolunteerResponse;
import com.reliefops.allocation.feign.DisasterClient;
import com.reliefops.allocation.feign.ResourceClient;
import com.reliefops.allocation.feign.ShelterClient;
import com.reliefops.allocation.feign.VolunteerClient;

@Service
public class AllocationServiceImpl implements AllocationService {

    private static final Logger log = LoggerFactory.getLogger(AllocationServiceImpl.class);

    private final DisasterClient disasterClient;
    private final ResourceClient resourceClient;
    private final VolunteerClient volunteerClient;
    private final ShelterClient shelterClient;

    public AllocationServiceImpl(
            DisasterClient disasterClient,
            ResourceClient resourceClient,
            VolunteerClient volunteerClient,
            ShelterClient shelterClient) {

        this.disasterClient = disasterClient;
        this.resourceClient = resourceClient;
        this.volunteerClient = volunteerClient;
        this.shelterClient = shelterClient;
    }

    @Override
    public List<AllocationResponse> getResourceAllocations() {
        List<DisasterResponse> disasters;
        try {
            disasters = disasterClient.getAllDisasters();
        } catch (Throwable t) {
            log.warn("Could not fetch disasters from DISASTER-SERVICE: {}", t.getMessage());
            disasters = new ArrayList<>();
        }
        if (disasters == null) disasters = new ArrayList<>();

        List<ResourceResponse> resources;
        try {
            resources = resourceClient.getAllResources();
        } catch (Throwable t) {
            log.warn("Could not fetch resources from RESOURCE-SERVICE: {}", t.getMessage());
            resources = new ArrayList<>();
        }
        if (resources == null) resources = new ArrayList<>();

        List<VolunteerResponse> volunteers;
        try {
            volunteers = volunteerClient.getAllVolunteers();
        } catch (Throwable t) {
            log.warn("Could not fetch volunteers from VOLUNTEER-SERVICE: {}", t.getMessage());
            volunteers = new ArrayList<>();
        }
        if (volunteers == null) volunteers = new ArrayList<>();

        List<ShelterResponse> shelters;
        try {
            shelters = shelterClient.getAllShelters();
        } catch (Throwable t) {
            log.warn("Could not fetch shelters from SHELTER-SERVICE: {}", t.getMessage());
            shelters = new ArrayList<>();
        }
        if (shelters == null) shelters = new ArrayList<>();

        List<AllocationResponse> allocations = new ArrayList<>();

        int size = Math.max(
                Math.max(disasters.size(), resources.size()),
                Math.max(volunteers.size(), shelters.size()));

        if (size == 0) {
            return allocations;
        }

        for (int i = 0; i < size; i++) {
            AllocationResponse allocation = new AllocationResponse();

            if (!disasters.isEmpty()) {
                allocation.setDisaster(disasters.get(i % disasters.size()));
            }
            if (!resources.isEmpty()) {
                allocation.setResource(resources.get(i % resources.size()));
            }
            if (!volunteers.isEmpty()) {
                allocation.setVolunteer(volunteers.get(i % volunteers.size()));
            }
            if (!shelters.isEmpty()) {
                allocation.setShelter(shelters.get(i % shelters.size()));
            }

            allocations.add(allocation);
        }

        return allocations;
    }
}