// src/hooks/auth-hooks.js
import { useEffect, useState, useMemo} from 'react';
import { useAuthStore, useSessionAuthStore, useAuthSelectors } from '../store/auth-store';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

// Main auth hook
export const useAuth = () => {
  const store = useAuthStore();
  
  return {
    user: store.user,
    token: store.token,
    isAuthenticated: store.isAuthenticated,
    isLoading: store.isLoading,
    error: store.error,
    remainingTime: store.getRemainingTime(),
    isTokenExpired: store.isTokenExpired(),
    
    // Actions
    login: store.login,
    logout: store.logout,
    checkTokenValidity: store.checkTokenValidity,

    refreshToken: store.refreshToken,
    clearError: store.clearError,
    getAuthHeader: store.getAuthHeader,
  };
};

// Login hook with enhanced error handling
export const useLogin = () => {
  const login = useAuthStore((state) => state.login);
  const isLoading = useAuthStore((state) => state.isLoading);
  
  const loginMutation = useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      // Additional success handling can be added here
      console.log('Login successful:', data);
    },
    onError: (error) => {
      // Additional error handling can be added here
      console.error('Login failed:', error);
    },
  });
  
  return {
    login: loginMutation.mutateAsync,
    isLoading: isLoading || loginMutation.isPending,
    error: loginMutation.error,
    isError: loginMutation.isError,
    isSuccess: loginMutation.isSuccess,
  };
};

// Logout hook
export const useLogout = () => {
  const logout = useAuthStore((state) => state.logout);
  const queryClient = useQueryClient();
  
  const logoutMutation = useMutation({
    mutationFn: logout,
    onSuccess: () => {
      // Clear all cached data
      queryClient.clear();
    },
  });
  
  return {
    logout: logoutMutation.mutateAsync,
    isLoading: logoutMutation.isPending,
  };
};

// Hook for authenticated API requests
export const useAuthenticatedQuery = (queryKey, queryFn, options = {}) => {
  const { token, isAuthenticated, checkTokenValidity } = useAuth();
  
  return useQuery({
    queryKey,
    queryFn: async (...args) => {
      // Check token validity before making request
      if (!checkTokenValidity()) {
        throw new Error('Authentication required');
      }
      
      // Add auth header to request
      const authHeader = { Authorization: `Bearer ${token}` };
      return queryFn(authHeader, ...args);
    },
    enabled: isAuthenticated && (options.enabled ?? true),
    ...options,
  });
};

// Hook for authenticated mutations
export const useAuthenticatedMutation = (mutationFn, options = {}) => {
  const { token, isAuthenticated, checkTokenValidity } = useAuth();
  
  return useMutation({
    mutationFn: async (variables) => {
      // Check token validity before making request
      if (!checkTokenValidity()) {
        throw new Error('Authentication required');
      }
      
      // Add auth header to request
      const authHeader = { Authorization: `Bearer ${token}` };
      return mutationFn(variables, authHeader);
    },
    ...options,
  });
};

// Hook for session timer
export const useSessionTimer = () => {
  const getRemainingTime = useAuthStore((state) => state.getRemainingTime);
  const isTokenExpired = useAuthStore((state) => state.isTokenExpired);
  const [remainingTime, setRemainingTime] = useState(getRemainingTime());
  
  useEffect(() => {
    const interval = setInterval(() => {
      setRemainingTime(getRemainingTime());
    }, 1000);
    
    return () => clearInterval(interval);
  }, [getRemainingTime]);
  
  const formatTime = (milliseconds) => {
    if (milliseconds <= 0) return '00:00:00';
    
    const hours = Math.floor(milliseconds / (1000 * 60 * 60));
    const minutes = Math.floor((milliseconds % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((milliseconds % (1000 * 60)) / 1000);
    
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };
  
  return {
    remainingTime,
    formattedTime: formatTime(remainingTime),
    isExpired: isTokenExpired(),
  };
};

// Hook for auth initialization
export const useAuthInitialization = () => {
  const initialize = useAuthStore((state) => state.initialize);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const [isInitialized, setIsInitialized] = useState(false);
  
  useEffect(() => {
    initialize();
    setIsInitialized(true);
  }, [initialize]);
  
  return {
    isInitialized,
    isAuthenticated,
  };
};

// Hook for auth status with optimized selectors
export const useAuthStatus = () => {
  const isAuthenticated = useAuthSelectors.isAuthenticated();
  const user = useAuthSelectors.user();
  const token = useAuthSelectors.token();
  const isLoading = useAuthSelectors.isLoading();
  const error = useAuthSelectors.error();
  const isTokenExpired = useAuthSelectors.isTokenExpired();
  
  return {
    isAuthenticated,
    user,
    token,
    isLoading,
    error,
    isTokenExpired,
    isInitialized: true, // Since we're using persistence, we can consider it initialized
  };
};

// Hook for session storage
export const useSessionStorage = () => {
  const setSessionData = useSessionAuthStore((state) => state.setSessionData);
  const clearSessionData = useSessionAuthStore((state) => state.clearSessionData);
  const getSessionData = useSessionAuthStore((state) => state.getSessionData);
  const sessionData = useSessionAuthStore((state) => state.sessionData);
  
  return {
    sessionData,
    setSessionData,
    clearSessionData,
    getSessionData,
  };
};

// Hook for auth error handling with automatic token refresh
export const useAuthErrorHandler = () => {
  const { refreshToken, logout } = useAuth();
  
  const handleAuthError = async (error) => {
    // Check if error is authentication related
    if (
      error?.response?.status === 401 || 
      error?.response?.status === 403 ||
      error?.status === 401 ||
      error?.status === 403 ||
      error?.message?.includes('token') ||
      error?.message?.includes('auth')
    ) {
      console.log('Auth error detected, attempting token refresh...');
      
      // Try to refresh token first
      const refreshSuccess = await refreshToken();
      
      if (!refreshSuccess) {
        // If refresh fails, logout user
        await logout();
        return true; // Indicates auth error was handled
      }
      
      return 'retry'; // Indicates request should be retried
    }
    
    return false; // Not an auth error
  };
  
  return { handleAuthError };
};

// Hook for protected routes
// export const useProtectedRoute = () => {
//   const { isAuthenticated, isLoading, checkTokenValidity } = useAuth();
  
//   useEffect(() => {
//     if (!isLoading && isAuthenticated) {
//       checkTokenValidity();
//     }
//   }, [isAuthenticated, isLoading, checkTokenValidity]);
  
//   return {
//     isAuthenticated,
//     isLoading,
//     canAccess: isAuthenticated && !isLoading,
//   };
// };

// ✅ Updated useProtectedRoute with role support
export const useProtectedRoute = ({ requiredRoles = [] } = {}) => {
  const { isAuthenticated, isLoading, user, checkTokenValidity } = useAuth();

  // Re-check token validity when needed
  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      checkTokenValidity();
    }
  }, [isAuthenticated, isLoading, checkTokenValidity]);

  // Compute access based on auth + roles
  const canAccess = useMemo(() => {
    if (isLoading) return false;
    if (!isAuthenticated) return false;

    // If no roles required, grant access
    if (requiredRoles.length === 0) return true;

    // Ensure user and roles exist
    const userRoles = user?.roles || [];
    
    // Check if user has at least one of the required roles
    return requiredRoles.some((role) => userRoles.includes(role));
  }, [isAuthenticated, isLoading, user?.roles, requiredRoles]);

  return {
    isAuthenticated,
    isLoading,
    canAccess,
    user,
  };
};

export const useRegister = () => {
  const register = useAuthStore((state) => state.register);
  const isLoading = useAuthStore((state) => state.isLoading);
  
  const registerMutation = useMutation({
    mutationFn: register,
    onSuccess: (data) => {
      console.log('Registration successful:', data);
    },
    onError: (error) => {
      console.error('Registration failed:', error);
    },
  });
  
  return {
    register: registerMutation.mutateAsync,
    isLoading: isLoading || registerMutation.isPending,
    error: registerMutation.error,
    isError: registerMutation.isError,
    isSuccess: registerMutation.isSuccess,
  };
};

// Verify OTP hook
export const useVerifyOtp = () => {
  const verifyOtp = useAuthStore((state) => state.verifyOtp);
  const isLoading = useAuthStore((state) => state.isLoading);
  
  const verifyOtpMutation = useMutation({
    mutationFn: verifyOtp,
    onSuccess: (data) => {
      console.log('OTP verification successful:', data);
    },
    onError: (error) => {
      console.error('OTP verification failed:', error);
    },
  });
  
  return {
    verifyOtp: verifyOtpMutation.mutateAsync,
    isLoading: isLoading || verifyOtpMutation.isPending,
    error: verifyOtpMutation.error,
    isError: verifyOtpMutation.isError,
    isSuccess: verifyOtpMutation.isSuccess,
  };
};