package com.reliefops.volunteer.config;

import java.util.Arrays;
import java.util.List;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import com.reliefops.volunteer.entity.Volunteer;
import com.reliefops.volunteer.entity.VolunteerStatus;
import com.reliefops.volunteer.repository.VolunteerRepository;

@Configuration
public class VolunteerDataInitializer {

    @Bean
    public CommandLineRunner initVolunteerData(VolunteerRepository volunteerRepo) {
        return args -> {
            if (volunteerRepo.count() < 5) {
                List<Volunteer> volunteers = Arrays.asList(
                    create("Dr. Ananya Sharma", "ananya.sharma@reliefops.org", "+91 98765 11001", "Medical Specialist, Trauma Care", "Coimbatore", VolunteerStatus.ASSIGNED, 1L),
                    create("Captain Vikram Singh", "vikram.singh@reliefops.org", "+91 98765 11002", "NDRF Search & Rescue, Boat Operator", "Ooty", VolunteerStatus.ASSIGNED, 2L),
                    create("Rajesh Kannan", "rajesh.kannan@reliefops.org", "+91 98765 11003", "Logistics & Warehouse Management", "Chennai", VolunteerStatus.AVAILABLE, null),
                    create("Priya Murugan", "priya.murugan@reliefops.org", "+91 98765 11004", "First Aid, Nurse Practitioner", "Salem", VolunteerStatus.ASSIGNED, 4L),
                    create("Suresh Kumar", "suresh.kumar@reliefops.org", "+91 98765 11005", "Firefighter, Hazmat Specialist", "Hosur", VolunteerStatus.AVAILABLE, null),
                    create("Deepak Patel", "deepak.patel@reliefops.org", "+91 98765 11006", "Seismic Structural Engineer", "Gujarat", VolunteerStatus.AVAILABLE, null),
                    create("Arun Varma", "arun.varma@reliefops.org", "+91 98765 11007", "Heavy Machinery & Excavator Operator", "Bangalore", VolunteerStatus.ASSIGNED, 6L),
                    create("Kavitha Nair", "kavitha.nair@reliefops.org", "+91 98765 11008", "Emergency Telecommunications, HAM Radio", "Wayanad", VolunteerStatus.ASSIGNED, 8L),
                    create("Manoj Prabhakar", "manoj.p@reliefops.org", "+91 98765 11009", "Drone Operator & Aerial Mapping", "Madurai", VolunteerStatus.AVAILABLE, null),
                    create("Senthil Kumaran", "senthil.k@reliefops.org", "+91 98765 11010", "Coastal Rescue, Diver", "Nagapattinam", VolunteerStatus.AVAILABLE, null),
                    create("Gita Subbu", "gita.s@reliefops.org", "+91 98765 11011", "Community Kitchen & Rations", "Kanchipuram", VolunteerStatus.AVAILABLE, null),
                    create("Forest Ranger David", "david.r@reliefops.org", "+91 98765 11012", "Wildfire Suppression & Offroad", "Mudumalai", VolunteerStatus.ASSIGNED, 12L),
                    create("Dr. Joseph Thomas", "joseph.t@reliefops.org", "+91 98765 11013", "Mountain Rescue, Paramedic", "Munnar", VolunteerStatus.AVAILABLE, null),
                    create("Ravi Teja", "ravi.teja@reliefops.org", "+91 98765 11014", "Hazardous Material Decontamination", "Visakhapatnam", VolunteerStatus.AVAILABLE, null),
                    create("Srinivasan K", "srinivasan.k@reliefops.org", "+91 98765 11015", "Civil Defense & Flood Barrier Installation", "Trichy", VolunteerStatus.AVAILABLE, null),
                    create("Meera Krishnan", "meera.k@reliefops.org", "+91 98765 11016", "Child Care & Psychological Counseling", "Cuddalore", VolunteerStatus.AVAILABLE, null),
                    create("Gopalakrishnan N", "gopal.n@reliefops.org", "+91 98765 11017", "High-Power Water Pump Technician", "Salem", VolunteerStatus.AVAILABLE, null),
                    create("Anthony Raj", "anthony.r@reliefops.org", "+91 98765 11018", "Lifeboat Diver & Marine Life Guard", "Kanyakumari", VolunteerStatus.AVAILABLE, null),
                    create("Dr. Preeti Reddy", "preeti.r@reliefops.org", "+91 98765 11019", "Epidemic Control & Sanitation", "Coimbatore", VolunteerStatus.AVAILABLE, null),
                    create("Subhash Bose", "subhash.b@reliefops.org", "+91 98765 11020", "Heavy Duty Truck Driver", "Bangalore", VolunteerStatus.AVAILABLE, null),
                    create("Revathi S", "revathi.s@reliefops.org", "+91 98765 11021", "Shelter Incharge & Registration", "Chennai", VolunteerStatus.AVAILABLE, null),
                    create("Karthik Raja", "karthik.r@reliefops.org", "+91 98765 11022", "Generator Repair & Electrical Grid", "Hosur", VolunteerStatus.AVAILABLE, null),
                    create("Dr. Balaji M", "balaji.m@reliefops.org", "+91 98765 11023", "Emergency Surgeon", "Wayanad", VolunteerStatus.AVAILABLE, null),
                    create("Sunita Devi", "sunita.d@reliefops.org", "+91 98765 11024", "Relief Goods Distributor", "Kutch", VolunteerStatus.AVAILABLE, null),
                    create("Venkatesh P", "venkatesh.p@reliefops.org", "+91 98765 11025", "Boat Engine Mechanic", "Nagapattinam", VolunteerStatus.AVAILABLE, null),
                    create("Lakshmi Priya", "lakshmi.p@reliefops.org", "+91 98765 11026", "Sanitation & Water Purification", "Madurai", VolunteerStatus.AVAILABLE, null),
                    create("Naveen Kumar", "naveen.k@reliefops.org", "+91 98765 11027", "Search Dog Handler", "Ooty", VolunteerStatus.AVAILABLE, null),
                    create("Sherin Philip", "sherin.p@reliefops.org", "+91 98765 11028", "Trauma Nurse", "Munnar", VolunteerStatus.AVAILABLE, null),
                    create("Dinesh Chandran", "dinesh.c@reliefops.org", "+91 98765 11029", "Safety Auditor & Inspector", "Visakhapatnam", VolunteerStatus.AVAILABLE, null),
                    create("Harish R", "harish.r@reliefops.org", "+91 98765 11030", "GIS Incident Mapper", "Chennai", VolunteerStatus.AVAILABLE, null)
                );
                volunteerRepo.saveAll(volunteers);
            }
        };
    }

    private Volunteer create(String name, String email, String phone, String skills, String location, VolunteerStatus status, Long disasterId) {
        Volunteer v = new Volunteer();
        v.setFullName(name);
        v.setEmail(email);
        v.setPhone(phone);
        v.setSkills(skills);
        v.setLocation(location);
        v.setStatus(status);
        v.setAssignedDisasterId(disasterId);
        return v;
    }
}
