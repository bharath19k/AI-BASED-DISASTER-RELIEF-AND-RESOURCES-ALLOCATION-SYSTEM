import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export const Dashboard = () => {
  const { user, role, isLoading } = useAuth();

  if (isLoading) return null;
  if (!user) return <Navigate to="/auth/login" replace />;

  if (role === "CITIZEN") return <Navigate to="/citizen/dashboard" replace />;
  if (role === "VOLUNTEER") return <Navigate to="/volunteer/dashboard" replace />;
  if (role === "NGO") return <Navigate to="/ngo/dashboard" replace />;
  if (role === "FIELD_OFFICER" || role === "COORDINATOR") return <Navigate to="/officer/dashboard" replace />;
  if (role === "ADMIN") return <Navigate to="/admin/dashboard" replace />;

  return <Navigate to="/citizen/dashboard" replace />;
};
