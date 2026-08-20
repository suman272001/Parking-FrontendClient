import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AdminRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-asphalt font-mono text-sm text-chalkdim">
        Loading...
      </div>
    );
  }

  if (!user || user.role !== "admin") return <Navigate to="/admin/login" replace />;

  return children;
}
