// src/components/ProtectedRoute.jsx
import React, { useContext, useEffect } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const ProtectedRoute = ({ children }) => {
  const { user, setShowLogin } = useContext(AppContext);
  const location = useLocation();

  useEffect(() => {
    if (!user) {
      // Show login popup when user tries to access a protected route
      setShowLogin(true);
    }
  }, [user, setShowLogin]);

  if (!user) {
    // Redirect to home page after showing login popup
    return <Navigate to="/" replace state={{ from: location }} />;
  }

  return children;
};

export default ProtectedRoute;
