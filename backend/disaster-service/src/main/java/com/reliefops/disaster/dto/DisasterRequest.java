package com.reliefops.disaster.dto;

import com.reliefops.disaster.entity.DisasterSeverity;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class DisasterRequest {

    @NotBlank
    private String title;

    private String description;

    @NotNull
    private DisasterSeverity severity;

    @NotBlank
    private String location;

    private Double latitude;

    private Double longitude;

    @NotBlank
    private String reportedBy;

    public DisasterRequest() {
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public DisasterSeverity getSeverity() {
        return severity;
    }

    public void setSeverity(DisasterSeverity severity) {
        this.severity = severity;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public Double getLatitude() {
        return latitude;
    }

    public void setLatitude(Double latitude) {
        this.latitude = latitude;
    }

    public Double getLongitude() {
        return longitude;
    }

    public void setLongitude(Double longitude) {
        this.longitude = longitude;
    }

    public String getReportedBy() {
        return reportedBy;
    }

    public void setReportedBy(String reportedBy) {
        this.reportedBy = reportedBy;
    }
}