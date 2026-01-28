import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PrivateRoute = ({ children }) => {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    // Redirect them to /login, but save the current location they were trying to go to
    return <Navigate to="/login" state={{ from: location, message: "Please login to place an order" }} replace />;
  }

  return children;
};

export default PrivateRoute;