// src/api/cooperativeApi.js
const API_BASE_URL = import.meta.env.VITE_BACKEND_URL;

const getAuthTokenFromStorage = () => {
  try {
    const raw = localStorage.getItem('auth-store');
    if (!raw) return null;
    
    const parsed = JSON.parse(raw);
    return parsed?.state?.token || null;
  } catch (err) {
    console.error('Failed to parse auth-store from localStorage', err);
    return null;
  }
};

// Define endpoint mapping for different steps
const STEP_ENDPOINTS = {
  'basic': '/cooperativeinfo/create',
  'address': '/CoopAddressInfo',
  'financial': '/CoopStrenght',
  'committee': '/CommitteDetail',
  'documents': '/coopdocumentsinfo'
};

export const cooperativeApi = {
  saveStep: async (stepId, data) => {
    const token = getAuthTokenFromStorage();
    const endpoint = STEP_ENDPOINTS[stepId] || '/cooperativeinfo/create';
    
    try {
      let requestData = data;
      
      // Special handling for committee step - send array of committee members
      if (stepId === 'committee') {
        // For committee step, send each member individually or as an array
        // depending on your API requirements
        if (Array.isArray(data)) {
          // If API expects individual member creation
          const results = [];
          for (const member of data) {
            const response = await fetch(`${API_BASE_URL}${endpoint}`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                ...(token ? { Authorization: `Bearer ${token}` } : {}),
              },
              body: JSON.stringify(member),
            });
            
            if (!response.ok) {
              const errorData = await response.json();
              throw new Error(errorData.message || `Failed to save committee member: ${member.memberFirstName}`);
            }
            
            results.push(await response.json());
          }
          return results;
        } else {
          requestData = data;
        }
      }
      
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(requestData),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to save step data');
      }
      
      return response.json();
    } catch (error) {
      console.error(`Error saving step ${stepId}:`, error);
      throw error;
    }
  },

  fetchCooperativeData: async (cooperativeId) => {
    const token = getAuthTokenFromStorage();
    
    try {
      const response = await fetch(`${API_BASE_URL}/cooperativeinfo/${cooperativeId}`, {
        headers: {
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      });
      
      if (!response.ok) {
        throw new Error('Failed to fetch cooperative data');
      }
      
      return response.json();
    } catch (error) {
      console.error('Error fetching cooperative data:', error);
      throw error;
    }
  },

  // Submit final form - could be a different endpoint
  submitFinalForm: async (finalData) => {
    const token = getAuthTokenFromStorage();
    
    try {
      const response = await fetch(`${API_BASE_URL}/cooperativeinfo/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(finalData),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to submit form');
      }
      
      return response.json();
    } catch (error) {
      console.error('Error submitting final form:', error);
      throw error;
    }
  },

  // Additional helper methods for specific data types
  saveFinancialData: async (financialData) => {
    const token = getAuthTokenFromStorage();
    
    try {
      const response = await fetch(`${API_BASE_URL}/CoopStrenght`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(financialData),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to save financial data');
      }
      
      return response.json();
    } catch (error) {
      console.error('Error saving financial data:', error);
      throw error;
    }
  },

  saveCommitteeMembers: async (committeeMembers) => {
    const token = getAuthTokenFromStorage();
    const results = [];
    
    try {
      // Save each committee member individually
      for (const member of committeeMembers) {
        const response = await fetch(`${API_BASE_URL}/CommitteeDetail`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          body: JSON.stringify(member),
        });
        
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || `Failed to save committee member: ${member.memberFirstName}`);
        }
        
        results.push(await response.json());
      }
      
      return results;
    } catch (error) {
      console.error('Error saving committee members:', error);
      throw error;
    }
  },

  saveDocuments: async (documentData) => {
    const token = getAuthTokenFromStorage();
    
    try {
      const response = await fetch(`${API_BASE_URL}/coopdocumentsinfo`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(documentData),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to save document data');
      }
      
      return response.json();
    } catch (error) {
      console.error('Error saving document data:', error);
      throw error;
    }
  }
};