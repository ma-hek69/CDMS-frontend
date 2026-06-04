// src/api/auth-api.js


const API_BASE_URL = import.meta.env.VITE_BACKEND_URL;

export const authApi = {
  login: async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/User/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Login failed. Please check your credentials.');
    }
    let token = data.token;
    if (typeof token === 'object' && token.token) token = token.token;
    if (!token) throw new Error('No token received from server');

    return {
      token,
      user: data.user || { email: credentials.email }
    };
  },

  validateToken: async (token) => {
    try {
      const response = await fetch(`${API_BASE_URL}/User/ValidateToken`, {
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
      await fetch(`${API_BASE_URL}/User/Logout`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
    } catch (error) {
      console.warn('Server logout failed:', error);
    }
  }
};
