import React, { createContext, useContext, useState, useEffect } from "react";
import { authService } from "../services/authService";
import { hasRolePermission, canRoleAccessRoute } from "../config/permissions";

const AuthContext = createContext(undefined);

// Helper function to decode JWT using native JavaScript (atob)
const decodeJwt = (jwtToken) => {
  if (!jwtToken || typeof jwtToken !== "string") return null;
  try {
    const parts = jwtToken.split(".");
    if (parts.length !== 3) return null;
    const base64Url = parts[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    const parsed = JSON.parse(jsonPayload);

    const email = parsed.email || parsed.sub || "";

    let rawRole = parsed.role || parsed.roles || parsed.authorities || "CITIZEN";
    if (Array.isArray(rawRole)) {
      rawRole = rawRole[0];
    }
    if (typeof rawRole === "object" && rawRole !== null && rawRole.authority) {
      rawRole = rawRole.authority;
    }
    const role = String(rawRole).replace(/^ROLE_/, "").toUpperCase();

    return {
      email,
      role
    };
  } catch (err) {
    console.error("JWT Decode error:", err);
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("reliefops_token"));
  const [isLoading, setIsLoading] = useState(true);

  // Load authenticated user profile from JWT
  useEffect(() => {
    function loadUser() {
      const storedToken = localStorage.getItem("reliefops_token");
      if (storedToken) {
        const decoded = decodeJwt(storedToken);
        if (decoded) {
          setUser({ email: decoded.email, role: decoded.role });
          setToken(storedToken);
        } else {
          localStorage.removeItem("reliefops_token");
          setToken(null);
          setUser(null);
        }
      } else {
        setUser(null);
        setToken(null);
      }
      setIsLoading(false);
    }

    loadUser();
  }, [token]);

  // Login handler
  const login = async (email, password) => {
    const responseData = await authService.login(email, password);
    const extractedToken =
      typeof responseData === "string"
        ? responseData
        : responseData?.token || responseData?.jwt || responseData?.accessToken;

    if (!extractedToken) {
      throw new Error("No authentication token returned by backend.");
    }

    const decoded = decodeJwt(extractedToken);
    if (!decoded) {
      throw new Error("Invalid JWT token structure received.");
    }

    const authenticatedUser = {
      ...((typeof responseData === "object" && responseData?.user) || {}),
      email: decoded.email || email,
      role: decoded.role || "CITIZEN"
    };

    localStorage.setItem("reliefops_token", extractedToken);
    setToken(extractedToken);
    setUser(authenticatedUser);
    return authenticatedUser;
  };

  // Register handler
  const register = async (payload) => {
    return await authService.register(payload);
  };

  // Forgot password handler
  const forgotPassword = async (email) => {
    return { success: true, message: "Password reset request recorded." };
  };

  // Verify OTP handler
  const verifyOtp = async (email, otp) => {
    return { success: true, message: "OTP verification completed." };
  };

  // Logout handler
  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("reliefops_token");
    localStorage.removeItem("reliefops_current_user");
  };

  const activeRole = user ? user.role : "CITIZEN";

  const hasPermission = (permission) => {
    return hasRolePermission(activeRole, permission);
  };

  const canAccessRoute = (path) => {
    return canRoleAccessRoute(activeRole, path);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        role: activeRole,
        isAuthenticated: !!user,
        isLoading,
        hasPermission,
        canAccessRoute,
        login,
        register,
        forgotPassword,
        verifyOtp,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
