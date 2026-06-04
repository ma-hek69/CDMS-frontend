// src/components/AuthProvider.js
import React, { useEffect, useState } from 'react';
import { useAuthStore } from '../store/auth-store';
import { useAuthInitialization } from '../hooks/auth-hooks';

const AuthProvider = ({ children }) => {
  const { isInitialized } = useAuthInitialization();
  const [isReady, setIsReady] = useState(false);
  
  useEffect(() => {
    if (isInitialized) {
      setIsReady(true);
    }
  }, [isInitialized]);
  
  // Show loading spinner while auth is initializing
  if (!isReady) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Initializing...</p>
        </div>
      </div>
    );
  }
  
  return <>{children}</>;
};

export default AuthProvider;