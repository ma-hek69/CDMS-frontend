// src/components/ProtectedRoute.js
import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useProtectedRoute } from '../../hooks/auth-hooks';

const ProtectedRoute = ({ children, redirectTo = '/login' ,
  requiredRoles= []
}) => {
  const { isAuthenticated, isLoading, canAccess } = useProtectedRoute({ requiredRoles });
  const location = useLocation();
  
  // Show loading spinner or message while checking authentication
  if (isLoading) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <p>Verifying authentication...</p>
      </div>
    );
  }
  
  // Redirect to login if not authenticated or unauthorized
  if (!canAccess) {
    return <Navigate to={redirectTo} state={{ from: location }} replace />;
  }
  
  // Allow access to the protected route
  return children;
};

export default ProtectedRoute;
