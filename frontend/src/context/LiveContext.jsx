import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { 
  apiDisasters, 
  apiRequests, 
  apiResources, 
  apiShelters, 
  apiVolunteers, 
  apiAllocations, 
  apiAI, 
  apiStats 
} from "../services/api";

const LiveContext = createContext(undefined);

const INITIAL_AUDIT_LOGS = [
  {
    id: "LOG-1001",
    action: "CREATE_DISASTER",
    entity: "Disaster",
    entityId: "DIS-2024-001",
    details: "Chooralmala Landslide & Flood incident declared with Severity HIGH",
    performedBy: "Field Officer Rajesh",
    timestamp: new Date(Date.now() - 3600000).toISOString()
  },
  {
    id: "LOG-1002",
    action: "DISPATCH_RESOURCE",
    entity: "Resource",
    entityId: "RES-502",
    details: "Dispatched 2,500 Trauma Medicine Kits from Coimbatore Logistics Hub",
    performedBy: "Coordinator Priya",
    timestamp: new Date(Date.now() - 1800000).toISOString()
  },
  {
    id: "LOG-1003",
    action: "REGISTER_SHELTER",
    entity: "Shelter",
    entityId: "SHL-104",
    details: "St. Joseph Higher Secondary School Relief Camp opened (Capacity: 800)",
    performedBy: "NDMA Master Admin",
    timestamp: new Date(Date.now() - 900000).toISOString()
  }
];

export const LiveProvider = ({ children }) => {
  const [disasters, setDisasters] = useState([]);
  const [requests, setRequests] = useState([]);
  const [resources, setResources] = useState([]);
  const [shelters, setShelters] = useState([]);
  const [volunteers, setVolunteers] = useState([]);
  const [allocations, setAllocations] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [auditLogs, setAuditLogs] = useState(INITIAL_AUDIT_LOGS);
  const [stats, setStats] = useState(null);
  const [isLiveConnected, setIsLiveConnected] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  // Persistent Dispatched Map stored in localStorage
  const [dispatchedMap, setDispatchedMap] = useState(() => {
    try {
      const saved = localStorage.getItem("reliefops_dispatched_res_ids");
      return saved ? JSON.parse(saved) : {};
    } catch (_) {
      return {};
    }
  });

  const isFetchingRef = React.useRef(false);

  const refreshAll = useCallback(async () => {
    if (isFetchingRef.current) return;
    isFetchingRef.current = true;

    try {
      const [disData, reqData, resData, shlData, volData, alcData, statsData] = await Promise.all([
        apiDisasters.getAll().catch(() => []),
        apiRequests.getAll().catch(() => []),
        apiResources.getAll().catch(() => []),
        apiShelters.getAll().catch(() => []),
        apiVolunteers.getAll().catch(() => []),
        apiAllocations.getAll().catch(() => []),
        apiStats.getSummary().catch(() => null)
      ]);

      const fetchedDisasters = Array.isArray(disData) ? disData : [];
      const fetchedRequests = Array.isArray(reqData) ? reqData : [];
      const fetchedResources = Array.isArray(resData) ? resData : [];
      const fetchedShelters = Array.isArray(shlData) ? shlData : [];
      const fetchedVolunteers = Array.isArray(volData) ? volData : [];
      const fetchedAllocations = Array.isArray(alcData) ? alcData : [];

      setDisasters(fetchedDisasters);
      setRequests(fetchedRequests);

      // Update resources from backend database response as source of truth
      setResources((prev) => {
        if (fetchedResources.length === 0) return prev;

        return fetchedResources.map((fRes) => {
          const fQty = fRes.quantityAvailable ?? fRes.quantity ?? 0;
          return {
            ...fRes,
            quantityAvailable: fQty,
            quantity: fQty,
            status: fQty > 20 ? "AVAILABLE" : fQty > 0 ? "LOW_STOCK" : "OUT_OF_STOCK"
          };
        });
      });

      setShelters(fetchedShelters);
      setVolunteers(fetchedVolunteers);
      setAllocations(fetchedAllocations);

      if (statsData) {
        setStats(statsData);
      } else {
        setStats({
          activeDisasters: fetchedDisasters.length,
          openEmergencyRequests: fetchedRequests.filter((r) => r.status === "PENDING").length,
          dispatchedRequests: fetchedRequests.filter((r) => r.status === "DISPATCHED").length,
          resolvedRequests: fetchedRequests.filter((r) => r.status === "RESOLVED").length,
          totalResources: fetchedResources.length,
          totalShelters: fetchedShelters.length,
          totalVolunteers: fetchedVolunteers.length,
          systemUptime: "99.98% (Eureka Online)"
        });
      }
    } catch (err) {
      console.error("Error refreshing live telemetry:", err);
    } finally {
      isFetchingRef.current = false;
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshAll();
    setIsLiveConnected(true);

    let bc = null;
    try {
      if (typeof window !== "undefined" && "BroadcastChannel" in window) {
        bc = new BroadcastChannel("reliefops_live_updates");
        bc.onmessage = () => {
          refreshAll();
        };
      }
    } catch (_) {}

    // Single controlled 30-second polling cycle
    const interval = setInterval(() => {
      refreshAll();
    }, 30000);

    return () => {
      if (bc) {
        try {
          bc.close();
        } catch (_) {}
      }
      clearInterval(interval);
    };
  }, []);

  const raiseEmergencyRequest = async (reqData) => {
    const newReq = await apiRequests.create(reqData);
    setRequests((prev) => [newReq, ...prev]);
    return newReq;
  };

  const dispatchResource = async (resourceId, quantity) => {
    const updated = await apiResources.dispatch(resourceId, quantity);
    const updatedObj = updated?.resource || updated;

    setDispatchedMap((prev) => {
      const next = { ...prev, [resourceId]: quantity };
      try {
        localStorage.setItem("reliefops_dispatched_res_ids", JSON.stringify(next));
      } catch (_) {}
      return next;
    });

    setResources((prev) =>
      prev.map((r) => {
        if (String(r.id) === String(resourceId)) {
          const currentQty = r.quantityAvailable ?? r.quantity ?? 50;
          const newQty = updatedObj.quantityAvailable ?? updatedObj.quantity ?? Math.max(0, currentQty - quantity);
          return {
            ...r,
            ...updatedObj,
            quantityAvailable: newQty,
            quantity: newQty
          };
        }
        return r;
      })
    );
    return updatedObj;
  };

  const updateRequestStatus = async (requestId, status, volunteerId, volunteerName) => {
    const updated = await apiRequests.updateStatus(requestId, status, volunteerId, volunteerName);
    setRequests((prev) =>
      prev.map((r) => (r.id === requestId ? { ...r, ...updated } : r))
    );
    return updated;
  };

  const syncExternalDisasters = async () => {
    await apiDisasters.syncExternal();
    await refreshAll();
  };

  const createNewDisaster = async (data) => {
    const created = await apiDisasters.create(data);
    setDisasters((prev) => [created, ...prev]);
    return created;
  };

  const createNewResource = async (data) => {
    const created = await apiResources.create(data);
    setResources((prev) => [...prev, created]);
    return created;
  };

  const createNewShelter = async (data) => {
    const created = await apiShelters.create(data);
    setShelters((prev) => [...prev, created]);
    return created;
  };

  const createNewVolunteer = async (data) => {
    const created = await apiVolunteers.create(data);
    setVolunteers((prev) => [...prev, created]);
    return created;
  };

  const restockResource = async (resourceId, quantity) => {
    const updated = await apiResources.restock(resourceId, quantity);
    const updatedObj = updated?.resource || updated;

    setResources((prev) =>
      prev.map((r) => {
        if (String(r.id) === String(resourceId)) {
          const currentQty = r.quantityAvailable ?? r.quantity ?? 0;
          const newQty = updatedObj.quantityAvailable ?? updatedObj.quantity ?? (currentQty + quantity);
          return {
            ...r,
            ...updatedObj,
            quantityAvailable: newQty,
            quantity: newQty,
            status: newQty > 20 ? "AVAILABLE" : newQty > 0 ? "LOW_STOCK" : "OUT_OF_STOCK"
          };
        }
        return r;
      })
    );
    return updatedObj;
  };

  return (
    <LiveContext.Provider
      value={{
        disasters,
        requests,
        resources,
        shelters,
        volunteers,
        allocations,
        notifications,
        auditLogs,
        stats,
        isLiveConnected,
        isLoading,
        dispatchedMap,
        refreshAll,
        raiseEmergencyRequest,
        dispatchResource,
        restockResource,
        updateRequestStatus,
        syncExternalDisasters,
        createNewDisaster,
        createNewResource,
        createNewShelter,
        createNewVolunteer
      }}
    >
      {children}
    </LiveContext.Provider>
  );
};

export const useLive = () => {
  const context = useContext(LiveContext);
  if (!context) {
    throw new Error("useLive must be used within a LiveProvider");
  }
  return context;
};
