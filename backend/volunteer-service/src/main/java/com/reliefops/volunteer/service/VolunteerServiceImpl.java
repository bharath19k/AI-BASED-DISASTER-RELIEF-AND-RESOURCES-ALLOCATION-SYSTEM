package com.reliefops.volunteer.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.reliefops.volunteer.dto.VolunteerRequest;
import com.reliefops.volunteer.dto.VolunteerResponse;
import com.reliefops.volunteer.entity.Volunteer;
import com.reliefops.volunteer.entity.VolunteerStatus;
import com.reliefops.volunteer.exception.ResourceNotFoundException;
import com.reliefops.volunteer.repository.VolunteerRepository;

@Service
public class VolunteerServiceImpl implements VolunteerService {

    private final VolunteerRepository repository;

    public VolunteerServiceImpl(VolunteerRepository repository) {
        this.repository = repository;
    }

    @Override
    public VolunteerResponse registerVolunteer(VolunteerRequest request) {

        Volunteer volunteer = new Volunteer();

        volunteer.setFullName(request.getFullName());
        volunteer.setEmail(request.getEmail());
        volunteer.setPhone(request.getPhone());
        volunteer.setSkills(request.getSkills());
        volunteer.setLocation(request.getLocation());

        volunteer.setStatus(VolunteerStatus.AVAILABLE);
        volunteer.setRegisteredAt(LocalDateTime.now());

        return mapToResponse(repository.save(volunteer));
    }

    @Override
    public VolunteerResponse getVolunteerById(Long id) {

        Volunteer volunteer = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Volunteer not found"));

        return mapToResponse(volunteer);
    }

    @Override
    public List<VolunteerResponse> getAllVolunteers() {

        return repository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public VolunteerResponse updateVolunteer(Long id, VolunteerRequest request) {

        Volunteer volunteer = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Volunteer not found"));

        volunteer.setFullName(request.getFullName());
        volunteer.setEmail(request.getEmail());
        volunteer.setPhone(request.getPhone());
        volunteer.setSkills(request.getSkills());
        volunteer.setLocation(request.getLocation());

        return mapToResponse(repository.save(volunteer));
    }

    @Override
    public void deleteVolunteer(Long id) {

        Volunteer volunteer = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Volunteer not found"));

        repository.delete(volunteer);
    }

    private VolunteerResponse mapToResponse(Volunteer volunteer) {

        VolunteerResponse response = new VolunteerResponse();

        response.setId(volunteer.getId());
        response.setFullName(volunteer.getFullName());
        response.setEmail(volunteer.getEmail());
        response.setPhone(volunteer.getPhone());
        response.setSkills(volunteer.getSkills());
        response.setLocation(volunteer.getLocation());
        response.setStatus(volunteer.getStatus());
        response.setAssignedDisasterId(volunteer.getAssignedDisasterId());
        response.setRegisteredAt(volunteer.getRegisteredAt());

        return response;
    }
}