import { apiClient } from "./api";

export const authService = {
  login: async (email, password) => {
    const cleanEmail = (email || "").trim();
    const cleanPassword = (password || "").trim();

    if (!cleanEmail || !cleanPassword) {
      throw new Error("Invalid Email or Password");
    }

    const response = await apiClient.post("/api/users/login", {
      email: cleanEmail,
      password: cleanPassword
    });

    return response.data;
  },

  register: async (payload) => {
    let cleanPhone = (payload.phone || "").replace(/\D/g, "");
    if (cleanPhone.length > 10) cleanPhone = cleanPhone.slice(-10);
    while (cleanPhone.length < 10 && cleanPhone.length > 0) cleanPhone = "0" + cleanPhone;
    if (!cleanPhone) cleanPhone = "9876543210";

    let validRole = "CITIZEN";
    const rawRole = (payload.role || "").toUpperCase();
    if (rawRole === "ADMIN") validRole = "ADMIN";
    else if (rawRole === "FIELD_OFFICER" || rawRole === "VOLUNTEER") validRole = "FIELD_OFFICER";
    else if (rawRole === "COORDINATOR" || rawRole === "NGO") validRole = "COORDINATOR";

    const formattedPayload = {
      fullName: payload.fullName || payload.name || "Relief User",
      email: (payload.email || "").trim(),
      password: payload.password,
      phone: cleanPhone,
      role: validRole
    };

    const response = await apiClient.post("/api/users/register", formattedPayload);
    return response.data;
  },

  logout: () => {
    localStorage.removeItem("reliefops_token");
  },

  getToken: () => {
    return localStorage.getItem("reliefops_token");
  },

  isLoggedIn: () => {
    return !!localStorage.getItem("reliefops_token");
  }
};

export const apiAuth = authService;
export default authService;
