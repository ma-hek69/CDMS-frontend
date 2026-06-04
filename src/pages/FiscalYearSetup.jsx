// src/pages/FiscalYearSetup.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../hooks/auth-hooks';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import toast from 'react-hot-toast';

const FiscalYearSetup = () => {
  const { token, user } = useAuth();
  const [fiscalYears, setFiscalYears] = useState([]);
  const [newYearNepali, setNewYearNepali] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({ yearNepali: '', yearEnglish: '' });

  const API_BASE = 'https://localhost:7120/api';

  // Fetch fiscal years on mount
  useEffect(() => {
    if (!token) return;
    const fetchFiscalYears = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`${API_BASE}/FiscalYear`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setFiscalYears(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error('Failed to fetch fiscal years:', err);
        toast.error('Unable to load fiscal years. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchFiscalYears();
  }, [token]);

  // Convert Nepali year to English (2082 → 2025)
  const nepaliToEnglish = (nepaliStr) => {
    const num = parseInt(nepaliStr, 10);
    return isNaN(num) ? '' : (num - 57).toString();
  };

  // --- ADD NEW FISCAL YEAR ---
  // --- ADD NEW FISCAL YEAR (with correct inactive state & 409 handling) ---
// --- ADD NEW FISCAL YEAR (with correct index and inactive state) ---
const handleAdd = async (e) => {
  e.preventDefault();
  const trimmed = newYearNepali.trim();
  if (!trimmed || !/^\d{4}$/.test(trimmed)) {
    toast.error('Enter a valid 4-digit Nepali year (e.g., 2082)');
    return;
  }

  const yearEnglish = nepaliToEnglish(trimmed);
  const email = user?.email || 'system@coop.np';
  const now = new Date().toISOString();

  // 🔥 Prevent duplicate years (UX)
  const isDuplicate = fiscalYears.some(
    fy => fy.yearNepali === trimmed || fy.yearEnglish === yearEnglish
  );
  if (isDuplicate) {
    toast.error(`Fiscal year ${trimmed} already exists!`);
    return;
  }

  // 🔥 CALCULATE NEXT INDEX (critical for avoiding 409)
  const maxIndex = fiscalYears.length > 0 
    ? Math.max(...fiscalYears.map(fy => fy.index)) 
    : 0;
  const newIndex = maxIndex + 1;

  setSubmitting(true);
  try {
    const payload = {
      createdBy: email,
      createdDate: now,
      updatedBy: email,
      updatedDate: now,
      id: 0,
      yearNepali: trimmed,
      yearEnglish: yearEnglish,
      activeFiscalYear: false, // always inactive on create
      index: newIndex // ✅ auto-incremented — fixes 409 on index
    };

    const res = await axios.post(`${API_BASE}/FiscalYear`, payload, {
      headers: { 
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    // Enforce inactive in UI (in case backend overrides)
    const newFy = { ...res.data, activeFiscalYear: false };
    setFiscalYears(prev => [newFy, ...prev]);
    setNewYearNepali('');
    toast.success(`Fiscal year ${trimmed} added as inactive.`);
  } catch (err) {
    console.error('Add error:', err);
    let message = 'Failed to add fiscal year.';

    if (err.response?.status === 409) {
      message = err.response.data?.detail ||
                err.response.data?.title ||
                'Fiscal year or index already exists.';
    } else if (err.response?.status === 400) {
      message = 'Invalid data format.';
    } else if (err.response?.status === 401) {
      message = 'Session expired. Please log in again.';
    }

    toast.error(String(message));
  } finally {
    setSubmitting(false);
  }
};

  // --- START EDITING A ROW ---
  const startEdit = (fy) => {
    setEditingId(fy.id);
    setEditData({
      yearNepali: fy.yearNepali,
      yearEnglish: fy.yearEnglish
    });
  };

  // --- SAVE EDITED ROW ---
  const saveEdit = async (id) => {
    const { yearNepali, yearEnglish } = editData;
    if (!yearNepali || !yearEnglish) {
      toast.error('Both Nepali and English years are required.');
      return;
    }
    if (!/^\d{4}$/.test(yearNepali) || !/^\d{4}$/.test(yearEnglish)) {
      toast.error('Years must be 4-digit numbers (e.g., 2082, 2025).');
      return;
    }

    // Check for duplicates (excluding current row)
    const isDuplicate = fiscalYears.some(
      fy => fy.id !== id && (fy.yearNepali === yearNepali || fy.yearEnglish === yearEnglish)
    );
    if (isDuplicate) {
      toast.error(`Year ${yearNepali}/${yearEnglish} already exists!`);
      return;
    }

    try {
      const existing = fiscalYears.find((fy) => fy.id === id);
      const email = user?.email || 'system@coop.np';
      const now = new Date().toISOString();

      const payload = {
        ...existing,
        yearNepali,
        yearEnglish,
        updatedBy: email,
        updatedDate: now
      };

      await axios.put(`${API_BASE}/FiscalYear/${id}`, payload, {
        headers: { 
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      setFiscalYears((prev) =>
        prev.map((fy) => (fy.id === id ? payload : fy))
      );
      setEditingId(null);
      toast.success('Fiscal year updated successfully!');
    } catch (err) {
      console.error('Edit error:', err);
      let message = 'Failed to update fiscal year.';

      if (err.response?.status === 409) {
        message = 'Year already exists. Please choose a different one.';
      } else if (err.response?.status === 400) {
        message = 'Invalid year format.';
      }

      toast.error(message);
    }
  };

  // --- CANCEL EDIT ---
  const cancelEdit = () => {
    setEditingId(null);
    setEditData({ yearNepali: '', yearEnglish: '' });
  };

  // --- TOGGLE ACTIVE STATUS (only one active at a time) ---
  const toggleActive = async (id) => {
    const target = fiscalYears.find((fy) => fy.id === id);
    if (target?.activeFiscalYear) {
      toast.error('This fiscal year is already active.');
      return;
    }

    try {
      const email = user?.email || 'system@coop.np';
      const now = new Date().toISOString();

      // Deactivate currently active (if any)
      const currentActive = fiscalYears.find((fy) => fy.activeFiscalYear);
      if (currentActive) {
        const deactivatePayload = {
          ...currentActive,
          activeFiscalYear: false,
          updatedBy: email,
          updatedDate: now
        };
        await axios.put(`${API_BASE}/FiscalYear/${currentActive.id}`, deactivatePayload, {
          headers: { Authorization: `Bearer ${token}` }
        });
      }

      // Activate new one
      const activatePayload = {
        ...target,
        activeFiscalYear: true,
        updatedBy: email,
        updatedDate: now
      };
      await axios.put(`${API_BASE}/FiscalYear/${id}`, activatePayload, {
        headers: { Authorization: `Bearer ${token}` }
      });

      // Update local state
      setFiscalYears((prev) =>
        prev.map((fy) => ({
          ...fy,
          activeFiscalYear: fy.id === id
        }))
      );
      toast.success('Active fiscal year updated!');
    } catch (err) {
      console.error('Toggle active error:', err);
      toast.error('Failed to update active status. Please try again.');
    }
  };

  // --- DELETE FISCAL YEAR ---
  const handleDelete = async (id, yearNepali) => {
    const fy = fiscalYears.find((f) => f.id === id);
    if (fy?.activeFiscalYear) {
      toast.error('Cannot delete active fiscal year. Please activate another first.');
      return;
    }

    if (!window.confirm(`Delete fiscal year ${yearNepali}? This action cannot be undone.`)) {
      return;
    }

    try {
      await axios.delete(`${API_BASE}/FiscalYear/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setFiscalYears((prev) => prev.filter((fy) => fy.id !== id));
      toast.success('Fiscal year deleted successfully!');
    } catch (err) {
      console.error('Delete error:', err);
      let message = 'Failed to delete fiscal year.';
      
      if (err.response?.status === 409) {
        message = 'Cannot delete: this fiscal year is in use by other records.';
      }
      
      toast.error(message);
    }
  };

  // --- AUTO-UPDATE ENGLISH YEAR WHEN NEPALI CHANGES (IN EDIT MODE) ---
  const handleNepaliChange = (e) => {
    const value = e.target.value;
    setEditData((prev) => ({
      ...prev,
      yearNepali: value,
      yearEnglish: value ? nepaliToEnglish(value) : ''
    }));
  };

  return (
    <div className="p-6 bg-gradient-to-r from-white to-gray-50 rounded-xl shadow-lg max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">
        Fiscal Year Setup
      </h1>

      {/* Add New Fiscal Year Form */}
      <div className="bg-white p-6 rounded-xl shadow-md mb-8">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Add New Fiscal Year</h2>
        <form onSubmit={handleAdd} className="flex flex-col sm:flex-row gap-4 items-end">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nepali Fiscal Year
            </label>
            <input
              type="text"
              value={newYearNepali}
              onChange={(e) => setNewYearNepali(e.target.value)}
              placeholder="e.g., 2082"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              disabled={submitting}
            />
            <p className="mt-1 text-xs text-gray-500">
              Enter 4-digit Nepali year (e.g., <code>2082</code>). English year auto-calculated.
            </p>
          </div>
          <button
            type="submit"
            className="px-6 py-2.5 bg-[#022B69] text-white rounded-lg hover:bg-blue-800 disabled:opacity-60 flex items-center justify-center min-w-[120px]"
            disabled={submitting}
          >
            {submitting ? (
              <>
                <span className="animate-spin h-4 w-4 border-2 border-white rounded-full mr-2"></span>
                Adding...
              </>
            ) : (
              'Add Year'
            )}
          </button>
        </form>
      </div>

      {/* Fiscal Years Table */}
      {loading ? (
        <LoadingSpinner message="Loading fiscal years..." />
      ) : (
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <h2 className="text-xl font-semibold text-gray-700 p-4 border-b">
            Configured Fiscal Years
          </h2>
          {fiscalYears.length === 0 ? (
            <div className="text-center py-10 text-gray-500">
              No fiscal years configured yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Nepali Year
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      English Year
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {fiscalYears.map((fy) => (
                    <tr key={fy.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        {editingId === fy.id ? (
                          <input
                            type="text"
                            value={editData.yearNepali}
                            onChange={handleNepaliChange}
                            className="w-28 px-3 py-1.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                            autoFocus
                          />
                        ) : (
                          <span className="text-sm font-medium text-gray-900">{fy.yearNepali}</span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {editingId === fy.id ? (
                          <input
                            type="text"
                            value={editData.yearEnglish}
                            onChange={(e) => setEditData({ ...editData, yearEnglish: e.target.value })}
                            className="w-28 px-3 py-1.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                          />
                        ) : (
                          <span className="text-sm text-gray-500">{fy.yearEnglish}</span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {fy.activeFiscalYear ? (
                          <span className="px-3 py-1 inline-flex text-xs font-semibold rounded-full bg-green-100 text-green-800">
                            Active
                          </span>
                        ) : (
                          <button
                            onClick={() => toggleActive(fy.id)}
                            className="text-blue-600 hover:text-blue-800 text-sm font-medium underline"
                          >
                            Set as Active
                          </button>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm space-x-3">
                        {editingId === fy.id ? (
                          <>
                            <button
                              onClick={() => saveEdit(fy.id)}
                              className="text-green-600 hover:text-green-800 font-medium"
                            >
                              Save
                            </button>
                            <button
                              onClick={cancelEdit}
                              className="text-gray-600 hover:text-gray-800"
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              onClick={() => startEdit(fy)}
                              className="text-blue-600 hover:text-blue-800"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(fy.id, fy.yearNepali)}
                              className="text-red-600 hover:text-red-800 ml-2"
                              disabled={fy.activeFiscalYear}
                            >
                              Delete
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FiscalYearSetup;