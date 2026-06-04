// src/components/Reports/CooperativeListTable.jsx
import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Users } from 'lucide-react';

export default function CooperativeListTable({ data = [] }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const navigate = useNavigate();

  // Derive unique districts from dynamic data
  const districts = useMemo(() => {
    return [...new Set(data.map(coop => coop.district))].sort();
  }, [data]);

  // Filter logic using props.data
  const filteredData = useMemo(() => {
    return data.filter(coop => {
      const matchesSearch = searchTerm === '' || 
        Object.values(coop).some(value => {
          if (typeof value === 'string') {
            return value.toLowerCase().includes(searchTerm.toLowerCase());
          }
          if (typeof value === 'number') {
            return value.toString().includes(searchTerm);
          }
          if (typeof value === 'object' && value !== null) {
            return Object.values(value).some(v => 
              v?.toString().toLowerCase().includes(searchTerm.toLowerCase())
            );
          }
          return false;
        });

      const matchesDistrict = selectedDistrict === '' || coop.district === selectedDistrict;
      return matchesSearch && matchesDistrict;
    });
  }, [data, searchTerm, selectedDistrict]);

  const handleRowClick = (coopId) => {
    navigate(`/cooperatives/${coopId}`);
  };

  return (
    <div>
      <div className="bg-white rounded-xl p-6 shadow-lg">
        <div className="flex items-center justify-center mb-6">
          <Users className="h-8 w-8 text-[#022B69] mr-3" />
          <h2 className="text-2xl font-bold text-[#022B69]">
            Financial Cooperative List
          </h2>
        </div>

        {/* Search and Filter */}
        <div className="mb-3 flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search ..."
                className="w-full md:w-84 pl-10 pr-4 py-3 border border-gray-300 rounded-lg transition-all duration-200"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="md:w-64">
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg transition-all duration-200 appearance-none"
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
              >
                <option value="">All Districts</option>
                {districts.map(district => (
                  <option key={district} value={district}>{district}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-lg border border-gray-200">
          <table className="min-w-full bg-white">
            <thead>
              <tr className="bg-[#022B69] text-white">
                <th className="border border-[#c2c2c2] p-3 text-center font-semibold" rowSpan={2}>S.No.</th>
                <th className="border border-[#c2c2c2] p-3 text-left font-semibold" rowSpan={2}>Coop. Name</th>
                <th className="border border-[#c2c2c2] p-3 text-center font-semibold" rowSpan={2}>Code</th>
                <th className="border border-[#c2c2c2] p-3 text-center font-semibold" rowSpan={2}>Phone</th>
                <th className="border border-[#c2c2c2] p-3 text-center font-semibold" rowSpan={2}>Email</th>
                <th className="border border-[#c2c2c2] p-3 text-center font-semibold" rowSpan={2}>District</th>
                <th className="border border-[#c2c2c2] p-3 text-center font-semibold" rowSpan={2}>Local Level</th>
                <th className="border border-[#c2c2c2] p-3 text-center font-semibold" rowSpan={2}>Address</th>
                <th className="border border-[#c2c2c2] p-3 text-center font-semibold" colSpan={3}>Members</th>
                <th className="border border-[#c2c2c2] p-3 text-center font-semibold" rowSpan={2}>Total Share</th>
                <th className="border border-[#c2c2c2] p-3 text-center font-semibold" rowSpan={2}>Total Share Amount (NPR)</th>
              </tr>
              <tr className="bg-[#022B69] text-white">
                <th className="border border-[#c2c2c2] p-3 text-center font-semibold">Male</th>
                <th className="border border-[#c2c2c2] p-3 text-center font-semibold">Female</th>
                <th className="border border-[#c2c2c2] p-3 text-center font-semibold">Others</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.length > 0 ? (
                filteredData.map((coop, index) => (
                  <tr
                    key={coop.id || index}
                    className="hover:bg-gray-50 cursor-pointer transition-colors duration-200 border-b border-gray-100"
                    onClick={() => handleRowClick(coop.id)}
                  >
                    <td className="border border-gray-200 p-3 text-center">{index + 1}</td>
                    <td className="border border-gray-200 p-3 font-semibold">{coop.name}</td>
                    <td className="border border-gray-200 p-3 text-center text-blue-600 font-mono">{coop.code}</td>
                    <td className="border border-gray-200 p-3 text-center">{coop.phone}</td>
                    <td className="border border-gray-200 p-3 text-center text-blue-600 truncate max-w-48">{coop.email}</td>
                    <td className="border border-gray-200 p-3 text-center font-medium">{coop.district}</td>
                    <td className="border border-gray-200 p-3 text-center">{coop.localLevel}</td>
                    <td className="border border-gray-200 p-3 text-center">{coop.address}</td>
                    <td className="border border-gray-200 p-3 text-right">{coop.members?.male?.toLocaleString() || '0'}</td>
                    <td className="border border-gray-200 p-3 text-right">{coop.members?.female?.toLocaleString() || '0'}</td>
                    <td className="border border-gray-200 p-3 text-right">{coop.members?.others?.toLocaleString() || '0'}</td>
                    <td className="border border-gray-200 p-3 text-right font-semibold text-green-600">
                      {coop.totalShare?.toLocaleString() || '0'}
                    </td>
                    <td className="border border-gray-200 p-3 text-right font-semibold text-green-600">
                      {coop.totalShareAmount?.toLocaleString() || '0'}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="13" className="text-center py-8 text-gray-500">
                    No cooperatives found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}