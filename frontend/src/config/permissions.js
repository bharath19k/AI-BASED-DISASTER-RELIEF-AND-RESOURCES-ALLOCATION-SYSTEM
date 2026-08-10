export const PERMISSIONS = {
  // SOS Emergency Requests
  SOS_CREATE: "sos:create",
  SOS_VIEW_ALL: "sos:view_all",
  SOS_VIEW_OWN: "sos:view_own",
  SOS_MANAGE: "sos:manage", // Accept, Dispatch, Resolve

  // Disasters
  DISASTERS_VIEW: "disasters:view",
  DISASTERS_MANAGE: "disasters:manage", // Create, Update, Delete, Sync

  // Resources
  RESOURCES_VIEW: "resources:view",
  RESOURCES_MANAGE: "resources:manage", // Add, Update, Dispatch stock

  // Volunteers
  VOLUNTEERS_VIEW: "volunteers:view",
  VOLUNTEERS_MANAGE: "volunteers:manage", // Register, Assign, Update status
  VOLUNTEER_VIEW_DASHBOARD: "volunteer:view_dashboard",
  VOLUNTEER_VIEW_MISSIONS: "volunteer:view_missions",
  VOLUNTEER_ACCEPT_MISSION: "volunteer:accept_mission",
  VOLUNTEER_UPDATE_MISSION: "volunteer:update_mission",
  VOLUNTEER_COMPLETE_MISSION: "volunteer:complete_mission",

  // Shelters
  SHELTERS_VIEW: "shelters:view",
  SHELTERS_MANAGE: "shelters:manage", // Register, Update capacity

  // Allocations
  ALLOCATIONS_VIEW: "allocations:view",
  ALLOCATIONS_MANAGE: "allocations:manage",

  // Reports & AI
  REPORTS_VIEW: "reports:view",
  AI_PREDICT: "ai:predict",

  // Users & System Admin
  USERS_MANAGE: "users:manage",
  ADMIN_ALL: "admin:all"
};

export const ROLE_PERMISSIONS = {
  ADMIN: [
    PERMISSIONS.SOS_CREATE,
    PERMISSIONS.SOS_VIEW_ALL,
    PERMISSIONS.SOS_VIEW_OWN,
    PERMISSIONS.SOS_MANAGE,
    PERMISSIONS.DISASTERS_VIEW,
    PERMISSIONS.DISASTERS_MANAGE,
    PERMISSIONS.RESOURCES_VIEW,
    PERMISSIONS.RESOURCES_MANAGE,
    PERMISSIONS.VOLUNTEERS_VIEW,
    PERMISSIONS.VOLUNTEERS_MANAGE,
    PERMISSIONS.VOLUNTEER_VIEW_DASHBOARD,
    PERMISSIONS.VOLUNTEER_VIEW_MISSIONS,
    PERMISSIONS.VOLUNTEER_ACCEPT_MISSION,
    PERMISSIONS.VOLUNTEER_UPDATE_MISSION,
    PERMISSIONS.VOLUNTEER_COMPLETE_MISSION,
    PERMISSIONS.SHELTERS_VIEW,
    PERMISSIONS.SHELTERS_MANAGE,
    PERMISSIONS.ALLOCATIONS_VIEW,
    PERMISSIONS.ALLOCATIONS_MANAGE,
    PERMISSIONS.REPORTS_VIEW,
    PERMISSIONS.AI_PREDICT,
    PERMISSIONS.USERS_MANAGE,
    PERMISSIONS.ADMIN_ALL
  ],

  NGO: [
    PERMISSIONS.SOS_CREATE,
    PERMISSIONS.SOS_VIEW_ALL,
    PERMISSIONS.SOS_VIEW_OWN,
    PERMISSIONS.DISASTERS_VIEW,
    PERMISSIONS.RESOURCES_VIEW,
    PERMISSIONS.RESOURCES_MANAGE,
    PERMISSIONS.SHELTERS_VIEW,
    PERMISSIONS.ALLOCATIONS_VIEW,
    PERMISSIONS.ALLOCATIONS_MANAGE,
    PERMISSIONS.REPORTS_VIEW,
    PERMISSIONS.AI_PREDICT
  ],

  FIELD_OFFICER: [
    PERMISSIONS.SOS_CREATE,
    PERMISSIONS.SOS_VIEW_ALL,
    PERMISSIONS.SOS_VIEW_OWN,
    PERMISSIONS.SOS_MANAGE,
    PERMISSIONS.DISASTERS_VIEW,
    PERMISSIONS.VOLUNTEERS_VIEW,
    PERMISSIONS.VOLUNTEERS_MANAGE,
    PERMISSIONS.VOLUNTEER_VIEW_DASHBOARD,
    PERMISSIONS.SHELTERS_VIEW,
    PERMISSIONS.SHELTERS_MANAGE,
    PERMISSIONS.REPORTS_VIEW
  ],

  VOLUNTEER: [
    PERMISSIONS.SOS_VIEW_ALL,
    PERMISSIONS.VOLUNTEER_VIEW_DASHBOARD,
    PERMISSIONS.VOLUNTEER_VIEW_MISSIONS,
    PERMISSIONS.VOLUNTEER_ACCEPT_MISSION,
    PERMISSIONS.VOLUNTEER_UPDATE_MISSION,
    PERMISSIONS.VOLUNTEER_COMPLETE_MISSION
  ],

  CITIZEN: [
    PERMISSIONS.SOS_CREATE,
    PERMISSIONS.SOS_VIEW_OWN,
    PERMISSIONS.DISASTERS_VIEW
  ]
};

export const ROUTE_PERMISSIONS = {
  "/landing": ["ADMIN", "NGO", "FIELD_OFFICER", "VOLUNTEER", "CITIZEN"],
  "/dashboard": ["ADMIN", "NGO", "FIELD_OFFICER", "VOLUNTEER", "CITIZEN"],
  "/map": ["ADMIN", "NGO", "FIELD_OFFICER", "VOLUNTEER", "CITIZEN"],
  "/requests": ["ADMIN", "NGO", "FIELD_OFFICER", "VOLUNTEER", "CITIZEN"],
  "/resources": ["ADMIN", "NGO"],
  "/volunteers": ["ADMIN", "FIELD_OFFICER"],
  "/shelters": ["ADMIN", "NGO", "FIELD_OFFICER"],
  "/allocations": ["ADMIN", "NGO", "FIELD_OFFICER"],
  "/ai-prediction": ["ADMIN", "NGO"],
  "/reports": ["ADMIN", "NGO", "FIELD_OFFICER"],
  "/volunteer/dashboard": ["ADMIN", "FIELD_OFFICER", "VOLUNTEER"],
  "/admin/dashboard": ["ADMIN"]
};

export const hasRolePermission = (role, permission) => {
  const normalizedRole = String(role || "CITIZEN").toUpperCase().replace(/^ROLE_/, "");
  const permissions = ROLE_PERMISSIONS[normalizedRole] || ROLE_PERMISSIONS.CITIZEN;
  return permissions.includes(permission) || permissions.includes(PERMISSIONS.ADMIN_ALL);
};

export const canRoleAccessRoute = (role, path) => {
  const normalizedRole = String(role || "CITIZEN").toUpperCase().replace(/^ROLE_/, "");
  if (normalizedRole === "ADMIN") return true;

  const allowedRoles = ROUTE_PERMISSIONS[path];
  if (!allowedRoles) return true; // Unspecified paths default allowed if authenticated
  return allowedRoles.includes(normalizedRole);
};
