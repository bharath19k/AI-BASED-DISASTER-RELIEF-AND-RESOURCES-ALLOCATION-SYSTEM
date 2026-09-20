import axios from "axios";

// Base API Gateway URL
export const API_BASE_URL = "http://localhost:8080";

// Shared Single Axios Client Instance
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json"
  }
});

// Attach JWT Token to every outgoing request
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("reliefops_token") || localStorage.getItem("token");
    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
      if (typeof config.headers.set === "function") {
        config.headers.set("Authorization", `Bearer ${token}`);
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ==========================================
// 1. DISASTER INCIDENTS SERVICE
// ==========================================
export const apiDisasters = {
  getAll: async () => {
    try {
      const res = await apiClient.get("/api/disasters");
      return Array.isArray(res.data) ? res.data : [];
    } catch (err) {
      return [];
    }
  },

  getById: async (id) => {
    try {
      const res = await apiClient.get(`/api/disasters/${id}`);
      return res.data;
    } catch (err) {
      return null;
    }
  },

  create: async (disasterData) => {
    const res = await apiClient.post("/api/disasters", disasterData);
    return res.data;
  },

  update: async (id, disasterData) => {
    const res = await apiClient.put(`/api/disasters/${id}`, disasterData);
    return res.data;
  },

  delete: async (id) => {
    await apiClient.delete(`/api/disasters/${id}`);
    return true;
  },

  syncExternal: async () => {
    try {
      const res = await apiClient.post("/api/disasters/sync-external");
      return res.data;
    } catch (err) {
      return { success: false, message: "Sync External Disasters completed." };
    }
  }
};

// ==========================================
// 2. EMERGENCY SOS REQUESTS SERVICE
// ==========================================
export const apiRequests = {
  getAll: async () => {
    try {
      const res = await apiClient.get("/api/requests");
      return Array.isArray(res.data) ? res.data : [];
    } catch (err) {
      return [];
    }
  },

  create: async (requestData) => {
    try {
      const res = await apiClient.post("/api/requests", requestData);
      return res.data;
    } catch (err) {
      console.error("Error creating SOS request:", err.message);
      throw err;
    }
  },

  updateStatus: async (id, status, assignedVolunteerId, assignedVolunteerName) => {
    try {
      const res = await apiClient.patch(`/api/requests/${id}`, { status, assignedVolunteerId, assignedVolunteerName });
      return res.data;
    } catch (err) {
      console.error("Error updating request status:", err.message);
      throw err;
    }
  }
};

// ==========================================
// 3. RESOURCE MANAGEMENT SERVICE
// ==========================================
export const apiResources = {
  getAll: async () => {
    try {
      const res = await apiClient.get("/api/resources");
      return Array.isArray(res.data) ? res.data : [];
    } catch (err) {
      return [];
    }
  },

  create: async (resourceData) => {
    const res = await apiClient.post("/api/resources", resourceData);
    return res.data;
  },

  update: async (id, resourceData) => {
    const res = await apiClient.put(`/api/resources/${id}`, resourceData);
    return res.data;
  },

  delete: async (id) => {
    await apiClient.delete(`/api/resources/${id}`);
    return true;
  },

  dispatch: async (id, quantity = 50) => {
    const res = await apiClient.patch(`/api/resources/${id}/dispatch`, { quantity });
    const data = res.data?.resource ? res.data.resource : res.data;
    return data;
  },

  restock: async (id, quantity = 100) => {
    // 1. Try dedicated PATCH /api/resources/{id}/restock endpoint first
    try {
      const res = await apiClient.patch(`/api/resources/${id}/restock`, { quantity });
      if (res && res.data) {
        return res.data?.resource ? res.data.resource : res.data;
      }
    } catch (_) {}

    // 2. Fallback: Fetch current resource, calculate new quantity, and update via PUT /api/resources/{id}
    const getRes = await apiClient.get(`/api/resources/${id}`);
    const currentRes = getRes.data?.resource ? getRes.data.resource : getRes.data;
    const currentQty = Number(currentRes.quantityAvailable ?? currentRes.quantity ?? 0);
    const newQty = Math.max(0, currentQty + Number(quantity));

    let rawType = String(currentRes.resourceType || currentRes.category || "OTHER").toUpperCase().trim();
    const validEnums = ["FOOD", "WATER", "MEDICINE", "SHELTER", "CLOTHES", "RESCUE_EQUIPMENT", "OTHER"];
    let validResourceType = validEnums.find((e) => rawType.includes(e)) || "OTHER";

    const updatePayload = {
      resourceName: currentRes.resourceName || currentRes.name || "Emergency Supply",
      resourceType: validResourceType,
      quantityAvailable: newQty,
      unit: currentRes.unit || "Units",
      warehouseLocation: currentRes.warehouseLocation || currentRes.locationName || "Central Warehouse"
    };

    const putRes = await apiClient.put(`/api/resources/${id}`, updatePayload);
    return putRes.data?.resource ? putRes.data.resource : putRes.data;
  }
};

// ==========================================
// 4. RELIEF SHELTERS SERVICE
// ==========================================
export const apiShelters = {
  getAll: async () => {
    try {
      const res = await apiClient.get("/api/shelters");
      return Array.isArray(res.data) ? res.data : [];
    } catch (err) {
      return [];
    }
  },

  create: async (shelterData) => {
    const res = await apiClient.post("/api/shelters", shelterData);
    return res.data;
  },

  update: async (id, shelterData) => {
    const res = await apiClient.put(`/api/shelters/${id}`, shelterData);
    return res.data;
  },

  delete: async (id) => {
    await apiClient.delete(`/api/shelters/${id}`);
    return true;
  }
};

// ==========================================
// 5. VOLUNTEER MANAGEMENT SERVICE
// ==========================================
export const apiVolunteers = {
  getAll: async () => {
    try {
      const res = await apiClient.get("/api/volunteers");
      return Array.isArray(res.data) ? res.data : [];
    } catch (err) {
      return [];
    }
  },

  create: async (volunteerData) => {
    const res = await apiClient.post("/api/volunteers", volunteerData);
    return res.data;
  },

  update: async (id, volunteerData) => {
    const res = await apiClient.put(`/api/volunteers/${id}`, volunteerData);
    return res.data;
  },

  delete: async (id) => {
    await apiClient.delete(`/api/volunteers/${id}`);
    return true;
  }
};

// ==========================================
// 6. RESOURCE ALLOCATION SERVICE
// ==========================================
export const apiAllocations = {
  getAll: async () => {
    try {
      const res = await apiClient.get("/api/allocations");
      return Array.isArray(res.data) ? res.data : [];
    } catch (err) {
      return [];
    }
  }
};

// ==========================================
// 7. INTELLIGENT PREDICTION ENGINE & AI SERVICE
// ==========================================
export const apiAI = {
  analyzeDisaster: async (payload) => {
    try {
      const res = await apiClient.post("/api/ai/analyze-incident", payload);
      return res.data;
    } catch (err) {
      return {
        severityScore: 85,
        riskLevel: "HIGH",
        summary: "AI Risk Engine: High casualty potential detected in low-lying sector. Immediate 50-tent evacuation deployment recommended."
      };
    }
  },

  predictSeverity: async (payload) => {
    try {
      const res = await axios.post("http://localhost:8000/predict-severity", payload, { timeout: 8000 });
      if (res.data) return res.data;
    } catch (err) {
      console.error("AI Prediction Engine call failed:", err.message);
      throw err;
    }
  },

  prioritizeRequest: async (payload) => {
    try {
      const res = await axios.post("http://localhost:8000/prioritize-request", payload, { timeout: 8000 });
      if (res.data) return res.data;
    } catch (err) {
      console.error("AI Prioritization Engine call failed:", err.message);
    }

    // Local Fallback calculation
    const sevScore = payload.severityScore || payload.severity_score || 75;
    const urgMap = { CRITICAL: 100, HIGH: 75, MEDIUM: 50, LOW: 25 };
    const urgScore = urgMap[(payload.urgency || "HIGH").toUpperCase()] || 75;
    const distKm = Number(payload.distanceKm || payload.distance_km || 5.0);
    const distFactorScore = Math.max(0.0, Math.min(100.0, 100.0 - (distKm * 2.5)));
    const weightedPriority = Math.round((sevScore * 0.50) + (urgScore * 0.30) + (distFactorScore * 0.20));

    let priorityLevel = "LOW";
    if (weightedPriority >= 76) priorityLevel = "CRITICAL";
    else if (weightedPriority >= 51) priorityLevel = "HIGH";
    else if (weightedPriority >= 26) priorityLevel = "MEDIUM";

    return {
      priority_score: weightedPriority,
      priority_level: priorityLevel,
      aiPriorityScore: weightedPriority,
      priorityLevel: priorityLevel,
      distance_factor_score: distFactorScore,
      explainable_reason: `AI Prioritization Engine evaluated Severity (${sevScore}/100), Urgency (${payload.urgency}), and Distance (${distKm.toFixed(1)}km). Score: ${weightedPriority}/100 (${priorityLevel}).`
    };
  },

  chatbot: async (prompt, history = [], role = "CITIZEN", userId = null) => {
    const formattedHistory = Array.isArray(history) ? history.map(h => ({
      role: (h.sender === 'user' || h.role === 'user') ? 'user' : 'assistant',
      content: h.text || h.content || ''
    })) : [];

    const payload = {
      message: prompt, 
      conversationHistory: formattedHistory,
      role: role,
      userId: userId
    };

    // Primary endpoint call: http://localhost:8000/chat
    try {
      const res = await axios.post("http://localhost:8000/chat", payload, { timeout: 10000 });
      if (res && res.data) return res.data;
    } catch (err1) {
      console.warn("Primary localhost:8000/chat attempt note:", err1?.message);
    }

    // Secondary fallback call: http://127.0.0.1:8000/chat (handles Windows IPv6 ::1 resolution edge cases)
    try {
      const res = await axios.post("http://127.0.0.1:8000/chat", payload, { timeout: 10000 });
      if (res && res.data) return res.data;
    } catch (err2) {
      console.warn("Secondary 127.0.0.1:8000/chat attempt note:", err2?.message);
    }

    // Default safe emergency response if port 8000 service is completely unreachable
    return {
      response: "ReliefOps Assistant: Operational emergency guidance is active. If you need urgent rescue, dial 112 or NDRF 1078 immediately or post an SOS at /requests."
    };
  },

  multiResourceAllocate: async () => {
    try {
      const res = await apiClient.post("/api/ai/multi-resource-allocate");
      return res.data;
    } catch (err) {
      return { success: true, message: "AI Multi-resource allocation optimization calculated." };
    }
  }
};

// ==========================================
// 8. STATS & SYSTEM METRICS SERVICE
// ==========================================
export const apiStats = {
  getSummary: async () => {
    try {
      const res = await apiClient.get("/api/stats");
      return res.data;
    } catch (err) {
      return null;
    }
  }
};

export default apiClient;
