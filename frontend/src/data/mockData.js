// RELIEFOPS Initial Mock Datasets (SRS Compliant for Standalone Frontend)

export const INITIAL_USERS = [
  {
    id: 1001,
    user_id: 1001,
    name: "Arjun Kumar",
    email: "citizen@reliefops.gov.in",
    mobile: "9876543210",
    phone: "+91 98765 43210",
    role: "CITIZEN",
    status: "ACTIVE",
    createdAt: "2026-06-10T10:00:00Z"
  },
  {
    id: 1002,
    user_id: 1002,
    name: "Inspector Rajesh V",
    email: "officer@reliefops.gov.in",
    mobile: "9876543211",
    phone: "+91 98765 43211",
    role: "FIELD_OFFICER",
    status: "ACTIVE",
    createdAt: "2026-06-10T10:00:00Z"
  },
  {
    id: 1003,
    user_id: 1003,
    name: "Dr. Priya Nair",
    email: "coordinator@reliefops.gov.in",
    mobile: "9876543212",
    phone: "+91 98765 43212",
    role: "COORDINATOR",
    status: "ACTIVE",
    createdAt: "2026-06-10T10:00:00Z"
  },
  {
    id: 1004,
    user_id: 1004,
    name: "Master Administrator",
    email: "admin@reliefops.gov.in",
    mobile: "9876543213",
    phone: "+91 98765 43213",
    role: "ADMIN",
    status: "ACTIVE",
    createdAt: "2026-06-10T10:00:00Z"
  },
  {
    id: 1005,
    user_id: 1005,
    name: "Vikram Rescue Volunteer",
    email: "volunteer@reliefops.gov.in",
    mobile: "9876543214",
    phone: "+91 98765 43214",
    role: "VOLUNTEER",
    status: "ACTIVE",
    createdAt: "2026-06-10T10:00:00Z"
  },
  {
    id: 1006,
    user_id: 1006,
    name: "Seva India Foundation",
    email: "ngo@reliefops.gov.in",
    mobile: "9876543215",
    phone: "+91 98765 43215",
    role: "NGO",
    orgName: "Seva India Foundation",
    status: "ACTIVE",
    createdAt: "2026-06-10T10:00:00Z"
  }
];

export const INITIAL_DISASTERS = [
  {
    id: "DIS-2026-001",
    title: "Wayanad Landslide & Flash Floods",
    type: "LANDSLIDE",
    severity: "CRITICAL",
    locationName: "Chooralmala & Meppadi",
    state: "Kerala",
    district: "Wayanad",
    lat: 11.605,
    lng: 76.083,
    radiusKm: 15,
    affectedPopulation: 4500,
    aiSeverityScore: 94.5,
    status: "ACTIVE",
    createdAt: new Date(Date.now() - 7200000).toISOString()
  },
  {
    id: "DIS-2026-002",
    title: "Brahmaputra River Inundation",
    type: "FLOOD",
    severity: "HIGH",
    locationName: "Kaziranga Basin",
    state: "Assam",
    district: "Golaghat",
    lat: 26.5775,
    lng: 93.1711,
    radiusKm: 25,
    affectedPopulation: 12000,
    aiSeverityScore: 82.0,
    status: "ACTIVE",
    createdAt: new Date(Date.now() - 14400000).toISOString()
  },
  {
    id: "DIS-2026-003",
    title: "Coastal Storm Surge Warning",
    type: "CYCLONE",
    severity: "MEDIUM",
    locationName: "Dhamra Port Coast",
    state: "Odisha",
    district: "Bhadrak",
    lat: 20.793,
    lng: 86.914,
    radiusKm: 30,
    affectedPopulation: 8500,
    aiSeverityScore: 64.0,
    status: "ACTIVE",
    createdAt: new Date(Date.now() - 28800000).toISOString()
  }
];

export const INITIAL_REQUESTS = [
  {
    id: "REQ-1001",
    req_id: 1001,
    citizenId: 1001,
    citizenName: "Arjun Kumar",
    phone: "+91 98765 43210",
    title: "Trapped Elderly Citizens Near Riverbed",
    category: "EVACUATION",
    severity: "CRITICAL",
    urgency_level: "CRITICAL",
    disaster_type: "FLOOD",
    peopleCount: 4,
    affected_count: 4,
    address: "Chooralmala Market Road, Wayanad",
    district: "Wayanad",
    state: "Kerala",
    lat: 11.608,
    lng: 76.085,
    description: "Water levels rising fast above 5ft. Require immediate rescue boat and medical assistance.",
    severity_score: 92.5,
    aiSeverityScore: 92.5,
    priority_score: 96.0,
    status: "PENDING",
    createdAt: new Date(Date.now() - 3600000).toISOString()
  },
  {
    id: "REQ-1002",
    req_id: 1002,
    citizenId: 1005,
    citizenName: "Subhashini M",
    phone: "+91 94477 88990",
    title: "Urgent Insulin & Trauma First Aid Needed",
    category: "MEDICAL",
    severity: "HIGH",
    urgency_level: "HIGH",
    disaster_type: "LANDSLIDE",
    peopleCount: 2,
    affected_count: 2,
    address: "Mundakkai School Camp Perimeter",
    district: "Wayanad",
    state: "Kerala",
    lat: 11.595,
    lng: 76.092,
    description: "Two flood victims injured by debris require immediate wound dressing and diabetic medication.",
    severity_score: 78.0,
    aiSeverityScore: 78.0,
    priority_score: 81.5,
    status: "DISPATCHED",
    assignedVolunteerId: 1005,
    assignedVolunteerName: "Vikram Rescue Volunteer",
    createdAt: new Date(Date.now() - 5400000).toISOString()
  },
  {
    id: "REQ-1003",
    req_id: 1003,
    citizenId: 1006,
    citizenName: "Ramesh Babu",
    phone: "+91 91122 33445",
    title: "Dry Food Rations & Drinking Water Shortage",
    category: "FOOD_WATER",
    severity: "MEDIUM",
    urgency_level: "MEDIUM",
    disaster_type: "FLOOD",
    peopleCount: 15,
    affected_count: 15,
    address: "Meppadi Community Center",
    district: "Wayanad",
    state: "Kerala",
    lat: 11.554,
    lng: 76.121,
    description: "15 displaced villagers awaiting clean drinking water bottles and ready-to-eat meal packs.",
    severity_score: 58.5,
    aiSeverityScore: 58.5,
    priority_score: 60.0,
    status: "RESOLVED",
    assignedVolunteerId: 1005,
    assignedVolunteerName: "Vikram Rescue Volunteer",
    createdAt: new Date(Date.now() - 10800000).toISOString()
  }
];

export const INITIAL_RESOURCES = [
  {
    id: "RES-501",
    inventory_id: 501,
    depot_id: 1,
    name: "Ready-to-Eat Emergency Food Packs",
    category: "FOOD",
    resource_type: "FOOD_PACKET",
    quantity: 4500,
    total_stock: 5000,
    allocated_stock: 500,
    available_stock: 4500,
    unit: "Packs",
    locationName: "Ernakulam Central Warehouse",
    district: "Ernakulam",
    warehouseId: "WH-501",
    minThreshold: 500,
    lat: 9.9816,
    lng: 76.2999
  },
  {
    id: "RES-502",
    inventory_id: 502,
    depot_id: 1,
    name: "Medical Trauma & Surgical First-Aid Kits",
    category: "MEDICINE",
    resource_type: "MEDICINE_KIT",
    quantity: 850,
    total_stock: 1000,
    allocated_stock: 150,
    available_stock: 850,
    unit: "Kits",
    locationName: "Ernakulam Central Warehouse",
    district: "Ernakulam",
    warehouseId: "WH-502",
    minThreshold: 100,
    lat: 9.9816,
    lng: 76.2999
  },
  {
    id: "RES-503",
    inventory_id: 503,
    depot_id: 2,
    name: "Inflatable Evacuation Motorboats",
    category: "VEHICLE",
    resource_type: "SHELTER_BED",
    quantity: 32,
    total_stock: 40,
    allocated_stock: 8,
    available_stock: 32,
    unit: "Boats",
    locationName: "Kozhikode Marine Relief Depot",
    district: "Kozhikode",
    warehouseId: "WH-503",
    minThreshold: 5,
    lat: 11.2588,
    lng: 75.7804
  },
  {
    id: "RES-504",
    inventory_id: 504,
    depot_id: 2,
    name: "Clean Drinking Water Cans (20L)",
    category: "WATER",
    resource_type: "FOOD_PACKET",
    quantity: 2800,
    total_stock: 3000,
    allocated_stock: 200,
    available_stock: 2800,
    unit: "Cans",
    locationName: "Kozhikode Marine Relief Depot",
    district: "Kozhikode",
    warehouseId: "WH-504",
    minThreshold: 300,
    lat: 11.2588,
    lng: 75.7804
  }
];

export const INITIAL_SHELTERS = [
  {
    id: "SHL-101",
    shelter_id: 101,
    name: "St. Joseph Higher Secondary School Relief Camp",
    location: "Meppadi Road, Wayanad",
    address: "Meppadi Road, Wayanad, Kerala",
    district: "Wayanad",
    capacity: 800,
    currentOccupancy: 340,
    occupied_count: 340,
    contactPerson: "Tehsildar Thomas K",
    contactPhone: "+91 94477 12345",
    contact_no: "9447712345",
    lat: 11.554,
    lng: 76.121
  },
  {
    id: "SHL-102",
    shelter_id: 102,
    name: "Mundakkai Community Hall & Emergency Center",
    location: "Mundakkai, Wayanad",
    address: "Mundakkai, Wayanad, Kerala",
    district: "Wayanad",
    capacity: 500,
    currentOccupancy: 410,
    occupied_count: 410,
    contactPerson: "Dr. Lakshmi R",
    contactPhone: "+91 94477 54321",
    contact_no: "9447754321",
    lat: 11.595,
    lng: 76.092
  },
  {
    id: "SHL-103",
    shelter_id: 103,
    name: "Kalpetta Town Auditorium Shelter",
    location: "Kalpetta, Wayanad",
    address: "Main Road, Kalpetta, Kerala",
    district: "Wayanad",
    capacity: 1200,
    currentOccupancy: 280,
    occupied_count: 280,
    contactPerson: "Officer Suresh Kumar",
    contactPhone: "+91 94477 99887",
    contact_no: "9447799887",
    lat: 11.610,
    lng: 76.082
  }
];

export const INITIAL_AUDIT_LOGS = [
  {
    id: "LOG-1001",
    action: "CREATE_DISASTER",
    entity: "Disaster",
    entityId: "DIS-2026-001",
    details: "Wayanad Landslide incident declared with Severity HIGH",
    performedBy: "Inspector Rajesh V",
    timestamp: new Date(Date.now() - 7200000).toISOString()
  },
  {
    id: "LOG-1002",
    action: "DISPATCH_RESOURCE",
    entity: "Resource",
    entityId: "RES-502",
    details: "Dispatched 200 Medical Kits from Ernakulam Central Warehouse",
    performedBy: "Dr. Priya Nair",
    timestamp: new Date(Date.now() - 3600000).toISOString()
  },
  {
    id: "LOG-1003",
    action: "REGISTER_SHELTER",
    entity: "Shelter",
    entityId: "SHL-101",
    details: "St. Joseph Higher Secondary School Camp opened (Capacity: 800)",
    performedBy: "Master Administrator",
    timestamp: new Date(Date.now() - 1800000).toISOString()
  }
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: "NOTIF-1",
    type: "ALERT",
    title: "HIGH SEVERITY SOS: Wayanad Sector",
    message: "Critical evacuation call received for 4 elderly citizens at Chooralmala.",
    read: false,
    timestamp: new Date(Date.now() - 1800000).toISOString()
  },
  {
    id: "NOTIF-2",
    type: "WARNING",
    title: "Resource Depot Alert: Medical Kits Low",
    message: "Medical trauma kit stock in Ernakulam Warehouse below safety threshold.",
    read: false,
    timestamp: new Date(Date.now() - 3600000).toISOString()
  }
];
