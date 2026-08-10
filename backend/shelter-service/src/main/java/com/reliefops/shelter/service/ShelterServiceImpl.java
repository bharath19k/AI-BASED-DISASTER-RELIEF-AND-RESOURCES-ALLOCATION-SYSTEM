package com.reliefops.shelter.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.reliefops.shelter.dto.ShelterRequest;
import com.reliefops.shelter.dto.ShelterResponse;
import com.reliefops.shelter.entity.Shelter;
import com.reliefops.shelter.entity.ShelterStatus;
import com.reliefops.shelter.exception.ResourceNotFoundException;
import com.reliefops.shelter.repository.ShelterRepository;

@Service
public class ShelterServiceImpl implements ShelterService {

    private final ShelterRepository repository;

    public ShelterServiceImpl(ShelterRepository repository) {
        this.repository = repository;
    }

    @Override
    public ShelterResponse createShelter(ShelterRequest request) {

        Shelter shelter = new Shelter();

        shelter.setShelterName(request.getShelterName());
        shelter.setLocation(request.getLocation());
        shelter.setCapacity(request.getCapacity());
        shelter.setOccupied(request.getOccupied());
        shelter.setContactPerson(request.getContactPerson());
        shelter.setContactPhone(request.getContactPhone());

        shelter.setStatus(
                request.getOccupied() >= request.getCapacity()
                        ? ShelterStatus.FULL
                        : ShelterStatus.AVAILABLE);

        shelter.setLastUpdated(LocalDateTime.now());

        return mapToResponse(repository.save(shelter));
    }

    @Override
    public List<ShelterResponse> getAllShelters() {
        return repository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public ShelterResponse getShelterById(Long id) {

        Shelter shelter = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Shelter not found"));

        return mapToResponse(shelter);
    }

    @Override
    public ShelterResponse updateShelter(Long id, ShelterRequest request) {

        Shelter shelter = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Shelter not found"));

        shelter.setShelterName(request.getShelterName());
        shelter.setLocation(request.getLocation());
        shelter.setCapacity(request.getCapacity());
        shelter.setOccupied(request.getOccupied());
        shelter.setContactPerson(request.getContactPerson());
        shelter.setContactPhone(request.getContactPhone());

        shelter.setStatus(
                request.getOccupied() >= request.getCapacity()
                        ? ShelterStatus.FULL
                        : ShelterStatus.AVAILABLE);

        shelter.setLastUpdated(LocalDateTime.now());

        return mapToResponse(repository.save(shelter));
    }

    @Override
    public void deleteShelter(Long id) {

        Shelter shelter = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Shelter not found"));

        repository.delete(shelter);
    }

    private ShelterResponse mapToResponse(Shelter shelter) {

        ShelterResponse response = new ShelterResponse();

        response.setId(shelter.getId());
        response.setShelterName(shelter.getShelterName());
        response.setLocation(shelter.getLocation());
        response.setCapacity(shelter.getCapacity());
        response.setOccupied(shelter.getOccupied());
        response.setStatus(shelter.getStatus());
        response.setContactPerson(shelter.getContactPerson());
        response.setContactPhone(shelter.getContactPhone());
        response.setLastUpdated(shelter.getLastUpdated());

        return response;
    }
}