// src/config/constants.js

// API Configuration

// Query Client Configuration
export const QUERY_CLIENT_CONFIG = {
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      cacheTime: 1000 * 60 * 10, // 10 minutes
      retry: (failureCount, error) => {
        // Don't retry on auth errors
        if (error?.response?.status === 401 || error?.response?.status === 403) {
          return false;
        }
        return failureCount < 3;
      },
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: false,
    },
  },
};

// Auth Configuration
export const AUTH_CONFIG = {
  TOKEN_KEY: 'authToken',
  USER_KEY: 'userData',
  SESSION_TIMEOUT: 1000 * 60 * 60 * 24, // 24 hours
};

// UI Configuration
export const UI_CONFIG = {
  LOADING_DELAY: 200, // Delay before showing loading spinner
  ANIMATION_DURATION: 150, // Standard animation duration in ms
};

// Route Configuration
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  DASHBOARD: '/dashboard',
  PROFILE: '/profile',
  SETTINGS: '/settings',
    REGISTER: '/register',
    VERIFY_OTP: '/verify-otp',
    COOPERATIVE_FORM: '/cooperative-form',
    COOPERATIVE_DETAIL: '/cooperatives/:id',
    
};