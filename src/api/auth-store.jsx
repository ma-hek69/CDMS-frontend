// src/api/auth-storage.js

let autoLogoutTimer = null;

function getStorage(type = 'local') {
  return type === 'session' ? window.sessionStorage : window.localStorage;
}

// Helper: Decode JWT (no dependencies)
function decodeJwt(token) {
  if (!token) return null;
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(base64));
  } catch {
    return null;
  }
}

// Extract role from token
function extractRole(token) {
  const decoded = decodeJwt(token);
  if (!decoded) return null;

  // Example: backend sends claim "role": "admin" or "cooperativeuser"
  return decoded.role || decoded.Role || decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"] || null;
}

export const tokenManager = {
  store: (token, { persist = true } = {}) => {
    const storage = getStorage(persist ? 'local' : 'session');
    const expiryTime = Date.now() + 8 * 60 * 60 * 1000; // 8 hours

    storage.setItem('authToken', token);
    storage.setItem('tokenExpiry', expiryTime.toString());

    // Remove from other storage
    getStorage(persist ? 'session' : 'local').removeItem('authToken');
    getStorage(persist ? 'session' : 'local').removeItem('tokenExpiry');

    tokenManager.setupAutoLogout({ persist });
  },

  get: () => {
    let token = localStorage.getItem('authToken');
    let expiry = localStorage.getItem('tokenExpiry');

    if (!token || !expiry) {
      token = sessionStorage.getItem('authToken');
      expiry = sessionStorage.getItem('tokenExpiry');
    }

    if (token && expiry) {
      const now = Date.now();
      if (now >= parseInt(expiry)) {
        tokenManager.remove();
        return null;
      }
      return token;
    }
    return null;
  },

  remove: () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('tokenExpiry');
    sessionStorage.removeItem('authToken');
    sessionStorage.removeItem('tokenExpiry');

    if (autoLogoutTimer) {
      clearTimeout(autoLogoutTimer);
      autoLogoutTimer = null;
    }
  },

  setupAutoLogout: ({ persist = true } = {}) => {
    if (autoLogoutTimer) clearTimeout(autoLogoutTimer);

    const storage = getStorage(persist ? 'local' : 'session');
    const expiry = storage.getItem('tokenExpiry');

    if (expiry) {
      const now = Date.now();
      const timeUntilExpiry = parseInt(expiry) - now;

      if (timeUntilExpiry > 0) {
        autoLogoutTimer = setTimeout(() => {
          tokenManager.remove();
          userManager.remove();

          window.dispatchEvent(new CustomEvent('auth-token-expired'));

          if (window.toast)
            window.toast.error('Your session has expired. Please log in again.');
        }, timeUntilExpiry);
      }
    }
  },

  getRemainingTime: () => {
    let expiry = localStorage.getItem('tokenExpiry') || sessionStorage.getItem('tokenExpiry');
    if (!expiry) return 0;
    return Math.max(0, parseInt(expiry) - Date.now());
  },

  isExpired: () => {
    let expiry = localStorage.getItem('tokenExpiry') || sessionStorage.getItem('tokenExpiry');
    if (!expiry) return true;
    return Date.now() >= parseInt(expiry);
  }
};

export const userManager = {
  store: (user, { persist = true, token = null } = {}) => {
    const storage = getStorage(persist ? 'local' : 'session');

    let updatedUser = { ...user };

    // Add extracted role (DO NOT BREAK old logic)
    if (token) {
      updatedUser.role = extractRole(token);
    }

    storage.setItem('userData', JSON.stringify(updatedUser));

    // Remove duplicate from other storage
    getStorage(persist ? 'session' : 'local').removeItem('userData');
  },

  get: () => {
    let raw = localStorage.getItem('userData') || sessionStorage.getItem('userData');
    return raw ? JSON.parse(raw) : null;
  },

  remove: () => {
    localStorage.removeItem('userData');
    sessionStorage.removeItem('userData');
  }
};
