package com.reliefops.volunteer.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import com.reliefops.volunteer.dto.VolunteerRequest;
import com.reliefops.volunteer.dto.VolunteerResponse;
import com.reliefops.volunteer.service.VolunteerService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/volunteers")
public class VolunteerController {

    private final VolunteerService volunteerService;

    public VolunteerController(VolunteerService volunteerService) {
        this.volunteerService = volunteerService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public VolunteerResponse registerVolunteer(
            @Valid @RequestBody VolunteerRequest request) {

        return volunteerService.registerVolunteer(request);
    }

    @GetMapping
    public List<VolunteerResponse> getAllVolunteers() {

        return volunteerService.getAllVolunteers();
    }

    @GetMapping("/{id}")
    public VolunteerResponse getVolunteerById(@PathVariable Long id) {

        return volunteerService.getVolunteerById(id);
    }

    @PutMapping("/{id}")
    public VolunteerResponse updateVolunteer(
            @PathVariable Long id,
            @Valid @RequestBody VolunteerRequest request) {

        return volunteerService.updateVolunteer(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteVolunteer(@PathVariable Long id) {

        volunteerService.deleteVolunteer(id);
    }
}