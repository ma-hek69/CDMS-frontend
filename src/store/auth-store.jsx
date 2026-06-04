// src/store/auth-store.js
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { subscribeWithSelector } from 'zustand/middleware';
import toast from 'react-hot-toast';
import { jwtDecode } from "jwt-decode";

// Auth API functions
const API_BASE_URL = import.meta.env.VITE_BACKEND_URL;

const authApi = {
  login: async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/api/User/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Login failed. Please check your credentials.');
    }

    // Handle nested token structure
    let token = data.token;
    if (typeof data.token === 'object' && data.token.token) {
      token = data.token.token;
    }

    if (!token) {
      throw new Error('No token received from server');
    }

    return {
      token: token,
      user: data.user || { email: credentials.email }
    };
  },

  validateToken: async (token) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/User/ValidateToken`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      return response.ok;
    } catch (error) {
      return false;
    }
  },

  logout: async (token) => {
    try {
      await fetch(`${API_BASE_URL}/api/User/Logout`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
    } catch (error) {
      console.warn('Server logout failed:', error);
    }
  },

  register: async (emailData) => {
    const response = await fetch(`${API_BASE_URL}/api/User/register-email`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(emailData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Registration failed. Please try again.');
    }

    return data;
  },

  verifyOtp: async (otpData) => {
    const response = await fetch(`${API_BASE_URL}/api/User/verify-otp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(otpData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'OTP verification failed. Please try again.');
    }

    return data;
  }
};

// Helper functions
const calculateExpiryTime = () => {
  return new Date().getTime() + (8 * 60 * 60 * 1000); // 8 hours from now
};

const isTokenExpired = (expiryTime) => {
  if (!expiryTime) return true;
  return new Date().getTime() >= expiryTime;
};

const getRemainingTime = (expiryTime) => {
  if (!expiryTime) return 0;
  const remaining = expiryTime - new Date().getTime();
  return Math.max(0, remaining);
};

// Zustand store with persistence
export const useAuthStore = create(
  subscribeWithSelector(
    persist(
      (set, get) => ({
        // State
        user: null,
        token: null,
        tokenExpiry: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
        autoLogoutTimer: null,
        registrationData: null,

        // Actions
        login: async (credentials) => {
          set({ isLoading: true, error: null });

          try {
            const result = await authApi.login(credentials);
            const expiryTime = calculateExpiryTime();

            // Decode the token to extract role
            let decoded = {};
            try {
              decoded = jwtDecode(result.token);
            } catch (e) {
              console.warn('Failed to decode JWT token', e);
            }

            // Adjust this claim key based on your backend's JWT claims
            const roleClaimKey = 'http://schemas.microsoft.com/ws/2008/06/identity/claims/role';
            const role = decoded[roleClaimKey] || decoded.role || null;

            set({
              user: { ...result.user, role },  // Attach role to user object
              token: result.token,
              tokenExpiry: expiryTime,
              isAuthenticated: true,
              isLoading: false,
              error: null,
            });

            // Setup auto-logout timer
            get().setupAutoLogout();

            return result;
          } catch (error) {
            set({
              isLoading: false,
              error: error.message,
              user: null,
              token: null,
              tokenExpiry: null,
              isAuthenticated: false,
            });
            throw error;
          }
        },

        logout: async () => {
          const { token, autoLogoutTimer } = get();

          set({ isLoading: true });

          try {
            if (token) {
              await authApi.logout(token);
            }
          } catch (error) {
            console.warn('Logout API call failed:', error);
          } finally {
            if (autoLogoutTimer) {
              clearTimeout(autoLogoutTimer);
            }

            set({
              user: null,
              token: null,
              tokenExpiry: null,
              isAuthenticated: false,
              isLoading: false,
              error: null,
              autoLogoutTimer: null,
            });
          }
        },

        register: async (emailData) => {
          set({ isLoading: true, error: null });

          try {
            const result = await authApi.register(emailData);

            set({
              isLoading: false,
              error: null,
              registrationData: { email: emailData.email, ...result }
            });

            return result;
          } catch (error) {
            set({
              isLoading: false,
              error: error.message,
              registrationData: null
            });
            throw error;
          }
        },

        verifyOtp: async (otpData) => {
          set({ isLoading: true, error: null });

          try {
            const result = await authApi.verifyOtp(otpData);

            set({
              isLoading: false,
              error: null,
              registrationData: { ...get().registrationData, ...result }
            });

            return result;
          } catch (error) {
            set({
              isLoading: false,
              error: error.message
            });
            throw error;
          }
        },

        clearRegistrationData: () => {
          set({ registrationData: null });
        },

        getRemainingTime: (expiryTime) => {
          const expiry = expiryTime || get().tokenExpiry;
          return getRemainingTime(expiry);
        },

        isTokenExpired: (expiryTime) => {
          const expiry = expiryTime || get().tokenExpiry;
          return isTokenExpired(expiry);
        },

        checkTokenValidity: () => {
          const token = get().token;
          const expiry = get().tokenExpiry;

          if (!token || !expiry) return false;

          return !isTokenExpired(expiry);
        },

        setupAutoLogout: () => {
          const { tokenExpiry, autoLogoutTimer } = get();

          if (autoLogoutTimer) {
            clearTimeout(autoLogoutTimer);
          }

          if (tokenExpiry) {
            const remaining = getRemainingTime(tokenExpiry);
            if (remaining > 0) {
              const timer = setTimeout(() => {
                get().logout();
                toast.error('Session expired. Please login again.');
              }, remaining);

              set({ autoLogoutTimer: timer });
            }
          }
        },

        initializeAuth: async () => {
          const { token, tokenExpiry } = get();

          if (!token || !tokenExpiry) {
            return;
          }

          if (isTokenExpired(tokenExpiry)) {
            get().logout();
            return;
          }

          const isValid = await authApi.validateToken(token);
          if (!isValid) {
            get().logout();
            return;
          }

          set({ isAuthenticated: true });
          get().setupAutoLogout();
        },
      }),
      {
        name: 'auth-storage',
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => ({
          user: state.user,
          token: state.token,
          tokenExpiry: state.tokenExpiry,
          isAuthenticated: state.isAuthenticated,
        }),
      }
    )
  )
);

// Session storage for sensitive data (optional)
export const useSessionAuthStore = create(
  persist(
    (set, get) => ({
      sessionData: null,

      setSessionData: (data) => {
        set({ sessionData: data });
      },

      clearSessionData: () => {
        set({ sessionData: null });
      },

      getSessionData: () => {
        return get().sessionData;
      },
    }),
    {
      name: 'auth-session-store',
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);

// Selectors for optimized re-renders
export const useAuthSelectors = {
  user: () => useAuthStore((state) => state.user),
  token: () => useAuthStore((state) => state.token),
  isAuthenticated: () => useAuthStore((state) => state.isAuthenticated),
  isLoading: () => useAuthStore((state) => state.isLoading),
  error: () => useAuthStore((state) => state.error),
  remainingTime: () => useAuthStore((state) => state.getRemainingTime()),
  isTokenExpired: () => useAuthStore((state) => state.isTokenExpired()),
  role: () => useAuthStore((state) => state.user?.role), // role selector
};
