package com.reliefops.disaster.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import com.reliefops.disaster.entity.EmergencyRequest;
import com.reliefops.disaster.repository.EmergencyRequestRepository;
import com.reliefops.disaster.exception.ResourceNotFoundException;

@RestController
@RequestMapping("/api/requests")
public class RequestController {

    private final EmergencyRequestRepository repository;

    public RequestController(EmergencyRequestRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<EmergencyRequest> getAllRequests() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public EmergencyRequest getRequestById(@PathVariable Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Request not found with id: " + id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public EmergencyRequest createRequest(@RequestBody EmergencyRequest request) {
        return repository.save(request);
    }

    @PatchMapping("/{id}")
    public EmergencyRequest updateRequestStatus(@PathVariable Long id, @RequestBody Map<String, Object> updates) {
        EmergencyRequest request = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Request not found with id: " + id));

        if (updates.containsKey("status")) {
            request.setStatus(String.valueOf(updates.get("status")));
        }
        if (updates.containsKey("assignedVolunteerId")) {
            request.setAssignedVolunteerId(String.valueOf(updates.get("assignedVolunteerId")));
        }
        if (updates.containsKey("assignedVolunteerName")) {
            request.setAssignedVolunteerName(String.valueOf(updates.get("assignedVolunteerName")));
        }

        return repository.save(request);
    }
}
