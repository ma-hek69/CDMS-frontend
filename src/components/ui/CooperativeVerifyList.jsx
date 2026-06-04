import React, { useEffect, useState } from 'react';
import { Eye, AlertCircle, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuthSelectors } from '../../store/auth-store'; // 👈 Add this

const CooperativeTable = () => {
  const [cooperatives, setCooperatives] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Get token from Zustand store
  const token = useAuthSelectors.token(); // 👈

  useEffect(() => {
    const fetchCooperatives = async () => {
      if (!token) {
        setError('Authentication token missing');
        setLoading(false);
        return;
      }

      try {
        const response = await fetch('https://localhost:7120/api/DashboardReport/financial-coop-list', {
          headers: {
            'Authorization': `Bearer ${token}`, // 👈 Critical!
            'Content-Type': 'application/json'
          }
        });

        if (!response.ok) {
          const errorMsg = await response.text();
          console.error('API Error:', errorMsg);
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();

        const mapped = data.map((coop, index) => ({
          id: coop.id,
          name: coop.coopName,
          registrationNumber: coop.code,
          address: coop.address,
          type: `${coop.district}, ${coop.localLevel}`,
          members: (coop.male || 0) + (coop.female || 0) + (coop.others || 0),
          totalShare: coop.totalShare,
          totalShareAmount: coop.totalShareAmount,
          status: coop.status?.toLowerCase() || 'unverified', // normalize casing
        }));

        setCooperatives(mapped);
      } catch (err) {
        console.error('Fetch error:', err);
        setError('Failed to load cooperative data. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchCooperatives();
  }, [token]); // 👈 Re-fetch if token changes

  // ... rest of your component (unchanged)
console.log(cooperatives)
  const handleViewDetails = (cooperative) => {
    navigate(`/cooperative-verification/${cooperative.id}`);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'verified':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'registration':
        return 'bg-blue-100 text-blue-800';
      case 'unverified':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'verified':
        return <span className="w-4 h-4 bg-green-500 rounded-full mr-1"></span>;
      case 'pending':
        return <span className="w-4 h-4 bg-yellow-500 rounded-full mr-1"></span>;
      case 'registration':
        return <span className="w-4 h-4 bg-blue-500 rounded-full mr-1"></span>;
      case 'unverified':
        return <span className="w-4 h-4 bg-red-500 rounded-full mr-1"></span>;
      default:
        return <span className="w-4 h-4 bg-gray-500 rounded-full mr-1"></span>;
    }
  };

  // filter cooperatives
  const filteredCooperatives = cooperatives.filter(coop => {
    if (filter === 'all') return true;
    return coop.status === filter;
  });

  // dynamically get unique statuses for filter buttons
  const uniqueStatuses = ['all', ...Array.from(new Set(cooperatives.map(c => c.status)))];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <p className="text-lg text-[#022B69] text-center">
          Manage Financial Cooperative registrations and verification status
        </p>
      </div>

      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-1">
        <div className="bg-white rounded-lg shadow">
          {/* Filters */}
          <div className="p-4 border-b flex flex-wrap gap-2">
            {uniqueStatuses.map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === status
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)} ({cooperatives.filter(c => c.status === status).length})
              </button>
            ))}
          </div>

          {/* Loading */}
          {loading && (
            <div className="flex justify-center items-center py-10">
              <Loader2 className="animate-spin text-blue-600 mr-2" size={28} />
              <p className="text-gray-600 text-lg">Loading cooperatives...</p>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="flex justify-center items-center text-red-600 py-10">
              <AlertCircle className="mr-2" size={22} /> {error}
            </div>
          )}

          {/* Table */}
          {!loading && !error && filteredCooperatives.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead className="bg-[#022B69] text-white">
                  <tr>
                    <th className="px-6 py-3 border border-gray-300">S.No</th>
                    <th className="px-6 py-3 border border-gray-300">Cooperative Name</th>
                    <th className="px-6 py-3 border border-gray-300">Code</th>
                    <th className="px-6 py-3 border border-gray-300">Type</th>
                    <th className="px-6 py-3 border border-gray-300">Members</th>
                    <th className="px-6 py-3 border border-gray-300">Total Share</th>
                    <th className="px-6 py-3 border border-gray-300">Total Share Amount</th>
                    <th className="px-6 py-3 border border-gray-300">Status</th>
                    <th className="px-6 py-3 border border-gray-300">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredCooperatives.map((coop, index) => (
                    <tr key={coop.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 border border-gray-300">{index + 1}</td>
                      <td className="px-6 py-4 border border-gray-300">{coop.name}</td>
                      <td className="px-6 py-4 border border-gray-300">{coop.registrationNumber}</td>
                      <td className="px-6 py-4 border border-gray-300">{coop.type}</td>
                      <td className="px-6 py-4 border border-gray-300">{coop.members}</td>
                      <td className="px-6 py-4 border border-gray-300">{coop.totalShare}</td>
                      <td className="px-6 py-4 border border-gray-300">{coop.totalShareAmount}</td>
                      <td className="px-6 py-4 border border-gray-300">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(coop.status)}`}>
                          {getStatusIcon(coop.status)}
                          <span className="ml-1 capitalize">{coop.status}</span>
                        </span>
                      </td>
                      <td className="px-6 py-4 border border-gray-300">
                        <button
                          onClick={() => handleViewDetails(coop)}
                          className="inline-flex items-center px-3 py-1 rounded-md text-sm font-medium bg-blue-100 text-blue-700 hover:bg-blue-200 transition-colors"
                        >
                          <Eye className="w-4 h-4 mr-1" /> View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Empty state */}
          {!loading && !error && filteredCooperatives.length === 0 && (
            <div className="text-center py-12">
              <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No cooperatives found</h3>
              <p className="text-gray-500">No cooperatives match the selected filter criteria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CooperativeTable;
