package com.reliefops.disaster.config;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import com.reliefops.disaster.entity.Disaster;
import com.reliefops.disaster.entity.DisasterSeverity;
import com.reliefops.disaster.entity.DisasterStatus;
import com.reliefops.disaster.entity.EmergencyRequest;
import com.reliefops.disaster.repository.DisasterRepository;
import com.reliefops.disaster.repository.EmergencyRequestRepository;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner initDisasterData(
            DisasterRepository disasterRepo,
            EmergencyRequestRepository requestRepo) {
        return args -> {
            if (disasterRepo.count() < 5) {
                List<Disaster> disasters = Arrays.asList(
                    createDisaster("Flood in Coimbatore", "Heavy monsoon rainfall caused river inundation in low-lying residential sectors.", DisasterSeverity.HIGH, DisasterStatus.REPORTED, "Coimbatore", 11.0168, 76.9558, "officer.coimbatore@reliefops.gov.in"),
                    createDisaster("Landslide in Ooty", "Major hill slope failure blocking Nilgiri Ghat Road near Coonoor.", DisasterSeverity.CRITICAL, DisasterStatus.IN_PROGRESS, "Ooty, Nilgiris", 11.4102, 76.6950, "collector.nilgiris@reliefops.gov.in"),
                    createDisaster("Cyclone Storm Surge - Chennai", "Severe Cyclonic Storm Mandous landfall warning along Marina coast.", DisasterSeverity.CRITICAL, DisasterStatus.REPORTED, "Chennai Coast", 13.0827, 80.2707, "neoc.chennai@reliefops.gov.in"),
                    createDisaster("Industrial Fire - Salem", "Chemical warehouse fire in Mettur Industrial Complex requiring foam tenders.", DisasterSeverity.HIGH, DisasterStatus.IN_PROGRESS, "Salem", 11.6643, 78.1460, "fire.salem@reliefops.gov.in"),
                    createDisaster("Earthquake Tremor - Kutch Gujarat", "Magnitude 5.4 seismic tremor reported in Bhuj seismic zone.", DisasterSeverity.MEDIUM, DisasterStatus.REPORTED, "Bhuj, Gujarat", 23.2420, 69.6669, "sdma.gujarat@reliefops.gov.in"),
                    createDisaster("Building Collapse - Bangalore", "Commercial multi-story structure collapse in Electronic City Phase 1.", DisasterSeverity.CRITICAL, DisasterStatus.IN_PROGRESS, "Bangalore", 12.9716, 77.5946, "bbmp.disaster@reliefops.gov.in"),
                    createDisaster("Chemical Leak - Hosur Industrial Estate", "Ammonia gas pipeline leak at SIPCOT Phase 2 manufacturing unit.", DisasterSeverity.HIGH, DisasterStatus.RESOLVED, "Hosur", 12.7409, 77.8253, "hazmat.hosur@reliefops.gov.in"),
                    createDisaster("Heavy Rainfall & Flash Floods - Wayanad", "Cloudburst causing rapid water level rise in Vythiri and Chooralmala.", DisasterSeverity.CRITICAL, DisasterStatus.IN_PROGRESS, "Wayanad, Kerala", 11.6050, 76.0830, "collector.wayanad@reliefops.gov.in"),
                    createDisaster("Urban Inundation - Madurai City", "Submerged underpass roads and stranded public transport near Meenakshi zone.", DisasterSeverity.MEDIUM, DisasterStatus.REPORTED, "Madurai", 9.9252, 78.1198, "corporation.madurai@reliefops.gov.in"),
                    createDisaster("Coastal Erosion & High Waves - Nagapattinam", "Sea ingress impacting coastal fishing hamlets near Velankanni.", DisasterSeverity.MEDIUM, DisasterStatus.REPORTED, "Nagapattinam", 10.7672, 79.8449, "coastal.nagai@reliefops.gov.in"),
                    createDisaster("Monsoon Submergence - Kanchipuram", "Palhar river overflow threatening agricultural fields and residential blocks.", DisasterSeverity.MEDIUM, DisasterStatus.RESOLVED, "Kanchipuram", 12.8342, 79.7036, "revenue.kanchi@reliefops.gov.in"),
                    createDisaster("Wildfire Outbreak - Mudumalai Tiger Reserve", "Dry season forest fire spreading across Kargudi range buffer zones.", DisasterSeverity.HIGH, DisasterStatus.IN_PROGRESS, "Mudumalai", 11.5623, 76.5342, "forest.mudumalai@reliefops.gov.in"),
                    createDisaster("Landslide & Debris Flow - Munnar", "Tea plantation slope collapse disrupting Mattupetty dam connectivity.", DisasterSeverity.HIGH, DisasterStatus.REPORTED, "Munnar, Idukki", 10.0889, 77.0595, "kdsma.idukki@reliefops.gov.in"),
                    createDisaster("Gas Tanker Leakage - Visakhapatnam", "LPG tanker overturn on National Highway 16 near Gajuwaka junction.", DisasterSeverity.HIGH, DisasterStatus.RESOLVED, "Visakhapatnam", 17.6868, 83.2185, "apdisaster.vizag@reliefops.gov.in"),
                    createDisaster("Kaveri River Overflow - Trichy", "High water release from Mettur dam causing bank erosion in Srirangam.", DisasterSeverity.MEDIUM, DisasterStatus.REPORTED, "Tiruchirappalli", 10.7905, 78.7047, "pwd.trichy@reliefops.gov.in"),
                    createDisaster("Cyclone Depression Warning - Cuddalore", "Depression over Bay of Bengal approaching Cuddalore port perimeter.", DisasterSeverity.HIGH, DisasterStatus.REPORTED, "Cuddalore", 11.7480, 79.7714, "sdma.cuddalore@reliefops.gov.in"),
                    createDisaster("Dam Surplus Discharge Alert - Mettur", "Mettur Reservoir reaching full capacity of 120 feet with 50,000 cusecs outflow.", DisasterSeverity.MEDIUM, DisasterStatus.IN_PROGRESS, "Mettur, Salem", 11.7862, 77.8009, "wrd.mettur@reliefops.gov.in"),
                    createDisaster("High Tide Tidal Ingress - Kanyakumari", "Rough sea conditions with 4-meter waves disrupting coastal ferry operations.", DisasterSeverity.LOW, DisasterStatus.RESOLVED, "Kanyakumari", 8.0883, 77.5385, "maritime.kanyakumari@reliefops.gov.in")
                );
                disasterRepo.saveAll(disasters);
            }

            if (requestRepo.count() == 0) {
                List<EmergencyRequest> requests = Arrays.asList(
                    createRequest("Chooralmala Market Rescue", "EVACUATION", "CRITICAL", "Family of 6 trapped on roof due to fast rising landslide mudflow.", 6, "Chooralmala Market Road, Wayanad", "Wayanad", "Kerala", 11.605, 76.083, "+91 98877 66554", "Priya Nair", "usr-101", "PENDING"),
                    createRequest("Meppadi Hospital Medical Emergency", "MEDICAL", "CRITICAL", "Urgent requirement for blood plasma and trauma care oxygen cylinders.", 12, "Meppadi Community Health Center, Wayanad", "Wayanad", "Kerala", 11.552, 76.121, "+91 98765 43210", "Dr. Arvind Ramesh", "usr-102", "DISPATCHED"),
                    createRequest("Velachery Water Logging Triage", "RESCUE", "HIGH", "Senior citizens stranded in ground floor apartment without electricity.", 4, "TNHB Colony 10th Street, Velachery, Chennai", "Chennai", "Tamil Nadu", 12.981, 80.218, "+91 94433 22110", "Karthik Subramanian", "usr-103", "PENDING"),
                    createRequest("Ooty Coonoor Ghat Landslide Trapped Vehicle", "RESCUE", "CRITICAL", "Tourist bus stuck between fallen trees and boulders on NH-181.", 22, "Coonoor Ghat Road Mile 14, Ooty", "Nilgiris", "Tamil Nadu", 11.351, 76.794, "+91 91234 56789", "Driver Selvam", "usr-104", "DISPATCHED"),
                    createRequest("Salem Chemical Warehouse Fire Evacuation", "EVACUATION", "HIGH", "Dense toxic smoke spreading to nearby weaver colony residential sector.", 45, "SIPCOT Industrial Complex Gate 3, Mettur, Salem", "Salem", "Tamil Nadu", 11.782, 77.812, "+91 99887 76655", "Worker Rajesh", "usr-105", "PENDING"),
                    createRequest("Gujarat Bhuj Earthquake Temporary Tent Need", "FOOD_WATER", "MEDIUM", "Village community needing clean drinking water and temporary tarpaulins.", 80, "Dhamadka Village, Bhuj, Kutch", "Kutch", "Gujarat", 23.251, 69.912, "+91 98989 12345", "Patel Jignesh", "usr-106", "PENDING"),
                    createRequest("Hosur Gas Leak Oxygen Mask Triage", "MEDICAL", "HIGH", "School students experiencing minor asphyxiation and burning throat.", 15, "SIPCOT Phase 2 School Road, Hosur", "Krishnagiri", "Tamil Nadu", 12.735, 77.831, "+91 97865 43210", "Principal Meenakshi", "usr-107", "RESOLVED"),
                    createRequest("Coimbatore Singanallur Low-Lying Inundation", "EVACUATION", "MEDIUM", "20 households requesting boat evacuation to high ground school camp.", 30, "Singanallur Lake View Layout, Coimbatore", "Coimbatore", "Tamil Nadu", 10.998, 77.021, "+91 96543 21098", "Ramanathan V", "usr-108", "PENDING"),
                    createRequest("Madurai Temple Street Food Packet Relief", "FOOD_WATER", "LOW", "Submerged ground kitchens requiring cooked food packets and milk powder.", 50, "South Chithirai Street, Madurai", "Madurai", "Tamil Nadu", 9.918, 78.119, "+91 95432 10987", "Lakshmi Ammal", "usr-109", "DISPATCHED"),
                    createRequest("Wayanad Relief Camp Infant Formula Need", "MEDICAL", "HIGH", "Infant milk formula, diapers, and sanitary pads needed for 30 mothers.", 35, "St. Joseph Higher Secondary Relief Camp, Wayanad", "Wayanad", "Kerala", 11.612, 76.091, "+91 94321 09876", "Sister Rose", "usr-110", "PENDING"),
                    createRequest("Trichy Srirangam Island Flood Isolation", "EVACUATION", "HIGH", "Kaveri water encircling agrarian dwellings near Kollidam bank.", 18, "Akhanda Kaveri Bank, Srirangam, Trichy", "Tiruchirappalli", "Tamil Nadu", 10.862, 78.692, "+91 93210 98765", "Sundaram M", "usr-111", "PENDING"),
                    createRequest("Saidapet Bridge Power Generator Requirement", "RESCUE", "MEDIUM", "High-capacity diesel generator required for emergency relief pumping station.", 1, "Saidapet Canal Bank Road, Chennai", "Chennai", "Tamil Nadu", 13.021, 80.224, "+91 92109 87654", "Engineer Anand", "usr-112", "DISPATCHED"),
                    createRequest("Bangalore Electronic City Collapse Search", "RESCUE", "CRITICAL", "Concrete slab collapse requiring hydraulic cutters and sniffer dog unit.", 8, "Phase 1 Industrial Layout, Bangalore", "Bangalore", "Karnataka", 12.845, 77.661, "+91 91098 76543", "Supervisor Reddy", "usr-113", "DISPATCHED"),
                    createRequest("Munnar Tea Garden Slope Evacuation", "EVACUATION", "HIGH", "Mudslide threatening tea plantation worker quarters.", 25, "Lockhart Estate Division 2, Munnar", "Idukki", "Kerala", 10.051, 77.082, "+91 90987 65432", "Union Leader Thomas", "usr-114", "PENDING"),
                    createRequest("Cuddalore Port Fisherman Distress Signal", "RESCUE", "CRITICAL", "Trawler engine failure 3 nautical miles off Cuddalore coast.", 5, "Offshore Cuddalore Fishing Harbor", "Cuddalore", "Tamil Nadu", 11.732, 79.785, "+91 89876 54321", "Captain Murugesan", "usr-115", "PENDING"),
                    createRequest("Nagapattinam Cyclone Shelter Blankets Requirement", "FOOD_WATER", "MEDIUM", "100 blankets and sleeping mats needed for coastal evacuees.", 100, "Cyclone Relief Shelter 4, Velankanni", "Nagapattinam", "Tamil Nadu", 10.682, 79.839, "+91 88765 43210", "Camp Incharge Mary", "usr-116", "RESOLVED"),
                    createRequest("Kanchipuram Weavers Colony Rations Supply", "FOOD_WATER", "LOW", "Rice bags and pulses required for flood affected weaver families.", 60, "Silk Weavers Colony, Kanchipuram", "Kanchipuram", "Tamil Nadu", 12.821, 79.712, "+91 87654 32109", "Society Sec Krishnan", "usr-117", "PENDING"),
                    createRequest("Visakhapatnam Port Oxygen Cylinder Request", "MEDICAL", "CRITICAL", "Industrial gas leak exposure patients requiring oxygen concentrators.", 10, "Gajuwaka Government Hospital, Visakhapatnam", "Visakhapatnam", "Andhra Pradesh", 17.691, 83.201, "+91 86543 21098", "Dr. Srinivas Rao", "usr-118", "DISPATCHED"),
                    createRequest("Mettur Dam Outflow Lowland Alert Evacuation", "EVACUATION", "MEDIUM", "Discharge reaching 60,000 cusecs; lowland farmers need tractor transport.", 40, "Kaveri River Bed Colony, Mettur", "Salem", "Tamil Nadu", 11.791, 77.795, "+91 85432 10987", "Village Head Periasamy", "usr-119", "PENDING"),
                    createRequest("Kanyakumari High Wave Coastal Rescue", "RESCUE", "HIGH", "Rough sea conditions stranded 3 tourists on coastal rock formation.", 3, "Sunset Point Rocks, Kanyakumari", "Kanyakumari", "Tamil Nadu", 8.079, 77.541, "+91 84321 09876", "Coast Guard Watch", "usr-120", "RESOLVED")
                );
                requestRepo.saveAll(requests);
            }
        };
    }

    private Disaster createDisaster(String title, String description, DisasterSeverity severity, DisasterStatus status, String location, Double lat, Double lng, String reportedBy) {
        Disaster d = new Disaster();
        d.setTitle(title);
        d.setDescription(description);
        d.setSeverity(severity);
        d.setStatus(status);
        d.setLocation(location);
        d.setLatitude(lat);
        d.setLongitude(lng);
        d.setReportedBy(reportedBy);
        d.setReportedTime(LocalDateTime.now().minusHours((long)(Math.random() * 48)));
        return d;
    }

    private EmergencyRequest createRequest(String title, String category, String severity, String description, Integer peopleCount, String address, String district, String state, Double lat, Double lng, String phone, String citizenName, String citizenId, String status) {
        EmergencyRequest req = new EmergencyRequest();
        req.setTitle(title);
        req.setCategory(category);
        req.setSeverity(severity);
        req.setDescription(description);
        req.setPeopleCount(peopleCount);
        req.setAddress(address);
        req.setDistrict(district);
        req.setState(state);
        req.setLat(lat);
        req.setLng(lng);
        req.setPhone(phone);
        req.setCitizenName(citizenName);
        req.setCitizenId(citizenId);
        req.setStatus(status);
        req.setCreatedAt(LocalDateTime.now().minusHours((long)(Math.random() * 24)));
        return req;
    }
}
