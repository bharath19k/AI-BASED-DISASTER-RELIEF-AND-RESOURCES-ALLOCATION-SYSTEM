package com.reliefops.volunteer.service;

import java.util.List;

import com.reliefops.volunteer.dto.VolunteerRequest;
import com.reliefops.volunteer.dto.VolunteerResponse;

public interface VolunteerService {

    VolunteerResponse registerVolunteer(VolunteerRequest request);

    VolunteerResponse getVolunteerById(Long id);

    List<VolunteerResponse> getAllVolunteers();

    VolunteerResponse updateVolunteer(Long id, VolunteerRequest request);

    void deleteVolunteer(Long id);
}