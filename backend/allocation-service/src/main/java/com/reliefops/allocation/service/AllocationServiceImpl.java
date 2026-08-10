package com.reliefops.allocation.service;

import java.util.ArrayList;
import java.util.List;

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

        List<DisasterResponse> disasters = disasterClient.getAllDisasters();
        List<ResourceResponse> resources = resourceClient.getAllResources();
        List<VolunteerResponse> volunteers = volunteerClient.getAllVolunteers();
        List<ShelterResponse> shelters = shelterClient.getAllShelters();

        List<AllocationResponse> allocations = new ArrayList<>();

        if (disasters.isEmpty()
                || resources.isEmpty()
                || volunteers.isEmpty()
                || shelters.isEmpty()) {

            return allocations;
        }

        int size = Math.min(
                Math.min(disasters.size(), resources.size()),
                Math.min(volunteers.size(), shelters.size()));

        for (int i = 0; i < size; i++) {

            AllocationResponse allocation = new AllocationResponse();

            allocation.setDisaster(disasters.get(i));
            allocation.setResource(resources.get(i));
            allocation.setVolunteer(volunteers.get(i));
            allocation.setShelter(shelters.get(i));

            allocations.add(allocation);
        }

        return allocations;
    }
}