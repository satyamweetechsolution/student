import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const uuid = localStorage.getItem("uuid"); // check UUID

  if (!uuid) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
