package com.reliefops.shelter.config;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import com.reliefops.shelter.entity.Shelter;
import com.reliefops.shelter.entity.ShelterStatus;
import com.reliefops.shelter.repository.ShelterRepository;

@Configuration
public class ShelterDataInitializer {

    @Bean
    public CommandLineRunner initShelterData(ShelterRepository repository) {
        return args -> {
            if (repository.count() < 5) {
                List<Shelter> shelters = Arrays.asList(
                    create("St. Joseph Higher Secondary Relief Camp", "Chooralmala, Wayanad, Kerala", 800, 350, ShelterStatus.AVAILABLE, "Sister Rose", "+91 94321 09876"),
                    create("Government Arts College Community Shelter", "Coimbatore Main Road, Coimbatore, Tamil Nadu", 1200, 620, ShelterStatus.AVAILABLE, "Prof. Subramanian", "+91 98765 22002"),
                    create("Indoor Stadium Relief Center", "Periyar Salai, Chennai, Tamil Nadu", 1500, 940, ShelterStatus.AVAILABLE, "Officer Ramesh", "+91 98765 22003"),
                    create("Town Hall Disaster Relief Hub", "Mettur Road, Salem, Tamil Nadu", 600, 210, ShelterStatus.AVAILABLE, "Supervisor Mohan", "+91 98765 22004"),
                    create("Bhuj Community Hall Emergency Shelter", "Station Road, Bhuj, Gujarat", 900, 450, ShelterStatus.AVAILABLE, "Incharge Patel", "+91 98765 22005"),
                    create("Electronic City Disaster Complex", "Phase 1 Gate 2, Bangalore, Karnataka", 750, 380, ShelterStatus.AVAILABLE, "Coordinator Reddy", "+91 98765 22006"),
                    create("SIPCOT Worker Relief Center", "Industrial Area, Hosur, Tamil Nadu", 500, 190, ShelterStatus.AVAILABLE, "Inspector Murugan", "+91 98765 22007"),
                    create("Coonoor Government High School Shelter", "Mount Road, Coonoor, Nilgiris", 450, 310, ShelterStatus.AVAILABLE, "Teacher Selvi", "+91 98765 22008"),
                    create("Meenakshi College Emergency Camp", "Chithirai Street, Madurai, Tamil Nadu", 850, 410, ShelterStatus.AVAILABLE, "Warden Lakshmi", "+91 98765 22009"),
                    create("Velankanni Cyclone Relief Transit Center", "Beach Road, Nagapattinam, Tamil Nadu", 1100, 890, ShelterStatus.AVAILABLE, "Mary Alphonse", "+91 98765 22010"),
                    create("Silk Weavers Community Relief Hall", "Kanchipuram Main Town, Tamil Nadu", 400, 160, ShelterStatus.AVAILABLE, "Krishnan S", "+91 98765 22011"),
                    create("Mudumalai Forest Edge Transit Base", "Kargudi Post, Nilgiris", 300, 80, ShelterStatus.AVAILABLE, "Ranger David", "+91 98765 22012"),
                    create("Munnar Tea Association Shelter", "Mattupetty Road, Munnar, Kerala", 550, 420, ShelterStatus.FULL, "Manager Thomas", "+91 98765 22013"),
                    create("Gajuwaka Civic Relief Center", "NH16 Junction, Visakhapatnam, Andhra Pradesh", 650, 280, ShelterStatus.AVAILABLE, "Officer Srinivas", "+91 98765 22014"),
                    create("Srirangam Temple Pilgrims Transit Camp", "Kaveri Bank Road, Trichy, Tamil Nadu", 1000, 500, ShelterStatus.AVAILABLE, "Temple Trustee Mani", "+91 98765 22015")
                );
                repository.saveAll(shelters);
            }
        };
    }

    private Shelter create(String name, String location, Integer capacity, Integer occupied, ShelterStatus status, String contactPerson, String contactPhone) {
        Shelter s = new Shelter();
        s.setShelterName(name);
        s.setLocation(location);
        s.setCapacity(capacity);
        s.setOccupied(occupied);
        s.setStatus(status);
        s.setContactPerson(contactPerson);
        s.setContactPhone(contactPhone);
        s.setLastUpdated(LocalDateTime.now());
        return s;
    }
}
