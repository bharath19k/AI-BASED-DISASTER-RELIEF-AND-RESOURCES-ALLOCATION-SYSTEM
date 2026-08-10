package com.reliefops.allocation.dto;

public class AllocationResponse {

    private DisasterResponse disaster;
    private ResourceResponse resource;
    private VolunteerResponse volunteer;
    private ShelterResponse shelter;

    public AllocationResponse() {
    }

    public DisasterResponse getDisaster() {
        return disaster;
    }

    public void setDisaster(DisasterResponse disaster) {
        this.disaster = disaster;
    }

    public ResourceResponse getResource() {
        return resource;
    }

    public void setResource(ResourceResponse resource) {
        this.resource = resource;
    }

    public VolunteerResponse getVolunteer() {
        return volunteer;
    }

    public void setVolunteer(VolunteerResponse volunteer) {
        this.volunteer = volunteer;
    }

    public ShelterResponse getShelter() {
        return shelter;
    }

    public void setShelter(ShelterResponse shelter) {
        this.shelter = shelter;
    }
}