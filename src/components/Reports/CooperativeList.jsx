// src/components/CooperativeListTable.jsx
import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import cooperativesData from '../../data/Cooperatives';
import { Search, Filter, Users, Building2, MapPin, Phone, Mail, Hash } from 'lucide-react';


export default function CooperativeListTable() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedDistrict, setSelectedDistrict] = useState('');
    const navigate = useNavigate();
  
    // Get unique districts for filter
    const districts = [...new Set(cooperativesData.map(coop => coop.district))].sort();
  
    // Filter and search logic
    const filteredData = useMemo(() => {
      return cooperativesData.filter(coop => {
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
                v.toString().toLowerCase().includes(searchTerm.toLowerCase())
              );
            }
            return false;
          });
  
        const matchesDistrict = selectedDistrict === '' || coop.district === selectedDistrict;
  
        return matchesSearch && matchesDistrict;
      });
    }, [searchTerm, selectedDistrict]);
  
    const handleRowClick = (coopId) => {
      console.log(`Navigate to cooperative ${coopId}`);
      navigate(`/cooperatives/${coopId}`);
    };
  
    return (
      <div>
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-center mb-6">
            <Users className="h-8 w-8 text-[] mr-3" />
            <h2 className="text-2xl font-bold text-[#022B69]">
              Financial Cooperative List
            </h2>
          </div>
  
          {/* Search and Filter Controls */}
          <div className="mb-3 flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search ..."
                  className="w-84 pl-10 pr-4 py-3 border border-gray-300 rounded-lg transition-all duration-200"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="md:w-64">
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <select
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg  transition-all duration-200 appearance-none bg-white"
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
                  <th className="border border-[#c2c2c2] p-3 text-center font-semibold" rowSpan={2}>
                    S.No.
                  </th>
                  <th className="border border-[#c2c2c2] p-3 text-left font-semibold" rowSpan={2}>
                    <div className="flex items-center">
                      Coop. Name
                    </div>
                  </th>
                  <th className="border border-[#c2c2c2] p-3 text-center font-semibold" rowSpan={2}>
                    <div className="flex items-center justify-center">
                      Code
                    </div>
                  </th>
                  <th className="border border-[#c2c2c2] p-3 text-center font-semibold" rowSpan={2}>
                    <div className="flex items-center justify-center">
                      Phone
                    </div>
                  </th>
                  <th className="border border-[#c2c2c2] p-3 text-center font-semibold" rowSpan={2}>
                    <div className="flex items-center justify-center">
                      Email
                    </div>
                  </th>
                  <th className="border border-[#c2c2c2] p-3 text-center font-semibold" rowSpan={2}>
                    <div className="flex items-center justify-center">
                      District
                    </div>
                  </th>
                  <th className="border border-[#c2c2c2] p-3 text-center font-semibold" rowSpan={2}>
                    Local Level
                  </th>
                  <th className="border border-[#c2c2c2] p-3 text-center font-semibold" rowSpan={2}>
                    Address
                  </th>
                  <th className="border border-[#c2c2c2] p-3 text-center font-semibold" colSpan={3}>
                    <div className="flex items-center justify-center">
                      Members
                    </div>
                  </th>
                  <th className="border border-[#c2c2c2] p-3 text-center font-semibold" rowSpan={2}>
                    Total Share
                  </th>
                  <th className="border border-[#c2c2c2] p-3 text-center font-semibold" rowSpan={2}>
                    Total Share Amount (NPR)
                  </th>
                </tr>
                <tr className="bg-[#022B69] text-white">
                  <th className="border border-[#c2c2c2] p-3 text-center font-semibold">Male</th>
                  <th className="border border-[#c2c2c2] p-3 text-center font-semibold">Female</th>
                  <th className="border border-[#c2c2c2] p-3 text-center font-semibold">Others</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((coop, index) => (
                  <tr
                    key={coop.id}
                    className="hover:bg-gray-50 cursor-pointer transition-colors duration-200 border-b border-gray-100"
                    onClick={() => handleRowClick(coop.id)}
                  >
                    <td className="border border-gray-200 p-3 text-center font-medium text-gray-700">
                      {index + 1}
                    </td>
                    <td className="border border-gray-200 p-3 font-semibold text-gray-800">
                      {coop.name}
                    </td>
                    <td className="border border-gray-200 p-3 text-center text-blue-600 font-mono">
                      {coop.code}
                    </td>
                    <td className="border border-gray-200 p-3 text-center text-gray-700">
                      {coop.phone}
                    </td>
                    <td className="border border-gray-200 p-3 text-center text-blue-600 truncate max-w-48">
                      {coop.email}
                    </td>
                    <td className="border border-gray-200 p-3 text-center font-medium text-gray-800">
                      {coop.district}
                    </td>
                    <td className="border border-gray-200 p-3 text-center text-gray-700">
                      {coop.localLevel}
                    </td>
                    <td className="border border-gray-200 p-3 text-center text-gray-700">
                      {coop.address}
                    </td>
                    <td className="border border-gray-200 p-3 text-right text-gray-700">
                      {coop.members.male.toLocaleString()}
                    </td>
                    <td className="border border-gray-200 p-3 text-right text-gray-700">
                      {coop.members.female.toLocaleString()}
                    </td>
                    <td className="border border-gray-200 p-3 text-right text-gray-700">
                      {coop.members.others.toLocaleString()}
                    </td>
                    <td className="border border-gray-200 p-3 text-right font-semibold text-green-600">
                      {coop.totalShare.toLocaleString()}
                    </td>
                    <td className="border border-gray-200 p-3 text-right font-semibold text-green-600">
                      {coop.totalShareAmount.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
  
          {filteredData.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-500 text-lg">
                No cooperatives found matching your search criteria.
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }