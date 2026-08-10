package com.reliefops.volunteer.dto;

import java.time.LocalDateTime;

import com.reliefops.volunteer.entity.VolunteerStatus;

public class VolunteerResponse {

    private Long id;
    private String fullName;
    private String email;
    private String phone;
    private String skills;
    private String location;
    private VolunteerStatus status;
    private Long assignedDisasterId;
    private LocalDateTime registeredAt;

    public VolunteerResponse() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getSkills() {
        return skills;
    }

    public void setSkills(String skills) {
        this.skills = skills;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public VolunteerStatus getStatus() {
        return status;
    }

    public void setStatus(VolunteerStatus status) {
        this.status = status;
    }

    public Long getAssignedDisasterId() {
        return assignedDisasterId;
    }

    public void setAssignedDisasterId(Long assignedDisasterId) {
        this.assignedDisasterId = assignedDisasterId;
    }

    public LocalDateTime getRegisteredAt() {
        return registeredAt;
    }

    public void setRegisteredAt(LocalDateTime registeredAt) {
        this.registeredAt = registeredAt;
    }
}