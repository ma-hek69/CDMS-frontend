// src/components/Reports/NepalCooperativeTable.jsx
import React from "react";
import { Building2 } from 'lucide-react';

export default function NepalCooperativeTable({ data = [] }) {
  // Compute totals from dynamic data
  const totals = data.reduce(
    (acc, curr) => ({
      cooperatives: acc.cooperatives + (curr.cooperatives || 0),
      male: acc.male + (curr.members?.male || 0),
      female: acc.female + (curr.members?.female || 0),
      others: acc.others + (curr.members?.others || 0),
      total: acc.total + (curr.members?.total || curr.members?.male + curr.members?.female + curr.members?.others || 0),
      totalShare: acc.totalShare + (curr.totalShare || 0),
      totalShareAmount: acc.totalShareAmount + (curr.totalShareAmount || 0),
    }),
    { 
      cooperatives: 0, male: 0, female: 0, others: 0, total: 0, 
      totalShare: 0, totalShareAmount: 0 
    }
  );

  return (
    <div className="bg-white rounded-xl p-6 shadow-lg">
      <div className="flex items-center justify-center mb-6">
        <Building2 className="h-8 w-8 text-[#022B69] mr-3" />
        <h2 className="text-2xl font-bold text-[#022B69]">
          नेपालका प्रदेश अनुसार सहकारी तथा सदस्य विवरण
        </h2>
      </div>
      
      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="min-w-full bg-white">
          <thead>
            <tr className="bg-[#022B69] text-white">
              <th className="border bg-[#022B69] p-3 text-center font-semibold" rowSpan={2}>S.No.</th>
              <th className="border bg-[#022B69] p-3 text-center font-semibold" rowSpan={2}>Province</th>
              <th className="border bg-[#022B69] p-3 text-center font-semibold" rowSpan={2}>No. of<br />Cooperatives</th>
              <th className="border bg-[#022B69] p-3 text-center font-semibold" colSpan={4}>No. of Members</th>
              <th className="border bg-[#022B69] p-3 text-center font-semibold" rowSpan={2}>Total Share</th>
              <th className="border bg-[#022B69] p-3 text-center font-semibold" rowSpan={2}>Total share Amount</th>
            </tr>
            <tr className="bg-[#022B69] text-white">
              <th className="border bg-[#022B69] p-3 text-center font-semibold">Male</th>
              <th className="border bg-[#022B69] p-3 text-center font-semibold">Female</th>
              <th className="border bg-[#022B69] p-3 text-center font-semibold">Others</th>
              <th className="border bg-[#022B69] p-3 text-center font-semibold">Total</th>
            </tr>
          </thead>
          <tbody>
            {data.length > 0 ? (
              data.map((prov, idx) => (
                <tr key={prov.province || idx} className="hover:bg-blue-50 transition-colors duration-200">
                  <td className="border border-gray-300 p-3 text-center">{idx + 1}</td>
                  <td className="border border-gray-300 p-3 font-medium">{prov.province}</td>
                  <td className="border border-gray-300 p-3 text-right font-semibold text-blue-600">
                    {(prov.cooperatives || 0).toLocaleString()}
                  </td>
                  <td className="border border-gray-300 p-3 text-right">{(prov.members?.male || 0).toLocaleString()}</td>
                  <td className="border border-gray-300 p-3 text-right">{(prov.members?.female || 0).toLocaleString()}</td>
                  <td className="border border-gray-300 p-3 text-right">{(prov.members?.others || 0).toLocaleString()}</td>
                  <td className="border border-gray-300 p-3 text-right font-semibold text-green-600">
                    {(prov.members?.total || (prov.members?.male + prov.members?.female + prov.members?.others) || 0).toLocaleString()}
                  </td>
                  <td className="border border-gray-300 p-3 text-right font-semibold text-green-600">
                    {(prov.totalShare || 0).toLocaleString()}
                  </td>
                  <td className="border border-gray-300 p-3 text-right font-semibold text-green-600">
                    {(prov.totalShareAmount || 0).toLocaleString()}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" className="text-center py-8 text-gray-500">No province data available.</td>
              </tr>
            )}
            
            {/* Totals Row */}
            {data.length > 0 && (
              <tr className="bg-gradient-to-r from-gray-100 to-gray-200 font-bold text-gray-800">
                <td className="border border-gray-400 p-3 text-center" colSpan={2}>
                  <span className="text-lg">Total</span>
                </td>
                <td className="border border-gray-400 p-3 text-right text-blue-700 text-lg">
                  {totals.cooperatives.toLocaleString()}
                </td>
                <td className="border border-gray-400 p-3 text-right text-lg">{totals.male.toLocaleString()}</td>
                <td className="border border-gray-400 p-3 text-right text-lg">{totals.female.toLocaleString()}</td>
                <td className="border border-gray-400 p-3 text-right text-lg">{totals.others.toLocaleString()}</td>
                <td className="border border-gray-400 p-3 text-right text-green-700 text-lg">{totals.total.toLocaleString()}</td>
                <td className="border border-gray-400 p-3 text-right text-green-700 text-lg">{totals.totalShare.toLocaleString()}</td>
                <td className="border border-gray-400 p-3 text-right text-green-700 text-lg">{totals.totalShareAmount.toLocaleString()}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}