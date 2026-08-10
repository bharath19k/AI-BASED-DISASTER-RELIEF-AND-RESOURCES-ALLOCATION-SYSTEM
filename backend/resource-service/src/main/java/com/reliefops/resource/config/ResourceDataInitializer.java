package com.reliefops.resource.config;

import java.util.Arrays;
import java.util.List;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import com.reliefops.resource.entity.Resource;
import com.reliefops.resource.entity.ResourceStatus;
import com.reliefops.resource.entity.ResourceType;
import com.reliefops.resource.repository.ResourceRepository;

@Configuration
public class ResourceDataInitializer {

    @Bean
    public CommandLineRunner initResourceData(ResourceRepository repository) {
        return args -> {
            if (repository.count() < 5) {
                List<Resource> resources = Arrays.asList(
                    create("Ready-to-Eat Food Packets", ResourceType.FOOD, 15000, "Packets", "Ernakulam Central Warehouse", ResourceStatus.AVAILABLE),
                    create("First Aid & Trauma Medicine Kits", ResourceType.MEDICINE, 2500, "Kits", "Coimbatore Logistics Hub", ResourceStatus.AVAILABLE),
                    create("Mineral Drinking Water Bottles (1L)", ResourceType.WATER, 30000, "Bottles", "Chennai Coastal Depot", ResourceStatus.AVAILABLE),
                    create("All-Weather Relief Tents (4-Person)", ResourceType.SHELTER, 1200, "Tents", "Salem Regional Stockyard", ResourceStatus.AVAILABLE),
                    create("Thermal Blankets & Sleeping Bags", ResourceType.CLOTHES, 8000, "Units", "Wayanad District Depot", ResourceStatus.AVAILABLE),
                    create("High-Capacity Power Generators (10kVA)", ResourceType.RESCUE_EQUIPMENT, 85, "Units", "Bangalore Disaster Depot", ResourceStatus.AVAILABLE),
                    create("Advanced Life Support Ambulances", ResourceType.RESCUE_EQUIPMENT, 24, "Vehicles", "Madurai Emergency Base", ResourceStatus.AVAILABLE),
                    create("Heavy Duty Submersible Water Pumps", ResourceType.RESCUE_EQUIPMENT, 40, "Units", "Hosur Industrial Stockyard", ResourceStatus.AVAILABLE),
                    create("Infant Milk Formula & Hygiene Kits", ResourceType.FOOD, 3500, "Kits", "Trichy Relief Depot", ResourceStatus.AVAILABLE),
                    create("Oxygen Concentrators (10LPM)", ResourceType.MEDICINE, 150, "Units", "Visakhapatnam Medical Depot", ResourceStatus.AVAILABLE)
                );
                repository.saveAll(resources);
            }
        };
    }

    private Resource create(String name, ResourceType type, Integer qty, String unit, String warehouse, ResourceStatus status) {
        Resource r = new Resource();
        r.setResourceName(name);
        r.setResourceType(type);
        r.setQuantityAvailable(qty);
        r.setUnit(unit);
        r.setWarehouseLocation(warehouse);
        r.setStatus(status);
        return r;
    }
}
