package com.reliefops.shelter.service;

import java.util.List;

import com.reliefops.shelter.dto.ShelterRequest;
import com.reliefops.shelter.dto.ShelterResponse;

public interface ShelterService {

    ShelterResponse createShelter(ShelterRequest request);

    List<ShelterResponse> getAllShelters();

    ShelterResponse getShelterById(Long id);

    ShelterResponse updateShelter(Long id, ShelterRequest request);

    void deleteShelter(Long id);

}