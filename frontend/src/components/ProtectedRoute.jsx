import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { canRoleAccessRoute } from "../config/permissions";

export const ProtectedRoute = ({ allowedRoles, children }) => {
  const { isAuthenticated, role, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0E1726] text-white flex items-center justify-center font-heading">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-[#00B4D8] border-t-transparent rounded-full animate-spin" />
          <span className="text-xs font-tech text-cyan-accent">Verifying Government RBAC Credentials...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth/login" replace state={{ from: location }} />;
  }

  const normalizedRole = String(role || "CITIZEN").toUpperCase().replace(/^ROLE_/, "");

  // Check explicit allowedRoles prop if provided
  if (allowedRoles && allowedRoles.length > 0) {
    const isAllowed = allowedRoles.some((r) => {
      const norm = String(r).toUpperCase().replace(/^ROLE_/, "");
      return norm === normalizedRole || normalizedRole === "ADMIN";
    });

    if (!isAllowed) {
      return <Navigate to="/auth/access-denied" replace />;
    }
  }

  // Also check route permission mapping
  if (!canRoleAccessRoute(normalizedRole, location.pathname)) {
    return <Navigate to="/auth/access-denied" replace />;
  }

  return <>{children}</>;
};
