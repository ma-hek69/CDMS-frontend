// src/components/NepalCooperativeTable.jsx

import React from "react";
import { Search, Filter, Users, Building2, MapPin, Phone, Mail, Hash } from 'lucide-react';


const summaryData = [
    {
      province: "प्रदेश १",
      cooperatives: 1234,
      members: { male: 10000, female: 12000, others: 100, total: 22100 },
      totalShare: 50000000,
      totalShareAmount: 150000000,
    },
    {
      province: "मधेश प्रदेश",
      cooperatives: 1100,
      members: { male: 9000, female: 11500, others: 80, total: 20580 },
        totalShare: 45000000,
        totalShareAmount: 135000000,
    },
    {
      province: "बागमती प्रदेश",
      cooperatives: 1500,
      members: { male: 12500, female: 13700, others: 120, total: 26320 },
        totalShare: 60000000,
        totalShareAmount: 180000000,
    },
    {
      province: "गण्डकी प्रदेश",
      cooperatives: 950,
      members: { male: 8000, female: 9200, others: 60, total: 17260 },
        totalShare: 40000000,
        totalShareAmount: 120000000,
    },
    {
      province: "लुम्बिनी प्रदेश",
      cooperatives: 1020,
      members: { male: 7800, female: 8900, others: 50, total: 16750 },
        totalShare: 42000000,
        totalShareAmount: 126000000,                                                    
    },
    {
      province: "कर्णाली प्रदेश",
      cooperatives: 700,
      members: { male: 5500, female: 6300, others: 30, total: 11830 },
        totalShare: 30000000,
        totalShareAmount: 90000000,
    },
    {
      province: "सुदूरपश्चिम प्रदेश",
      cooperatives: 800,
      members: { male: 6200, female: 7100, others: 40, total: 13340 },
        totalShare: 35000000,
        totalShareAmount: 105000000,
    },
  ];

const totals = summaryData.reduce(
    (acc, curr) => ({
      cooperatives: acc.cooperatives + curr.cooperatives,
      male: acc.male + curr.members.male,
      female: acc.female + curr.members.female,
      others: acc.others + curr.members.others,
      total: acc.total + curr.members.total,
        totalShare: acc.totalShare + curr.totalShare,
        totalShareAmount: acc.totalShareAmount + curr.totalShareAmount,
    }),
    { cooperatives: 0, male: 0, female: 0, others: 0, total: 0, totalShare: 0, totalShareAmount: 0 }
  );
  
  export default function NepalCooperativeTable() {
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
                  <th className="border bg-[#022B69] p-3 text-center font-semibold" rowSpan={2}>
                    S.No.
                  </th>
                  <th className="border bg-[#022B69] p-3 text-center font-semibold" rowSpan={2}>
                    Province
                  </th>
                  <th className="border bg-[#022B69] p-3 text-center font-semibold" rowSpan={2}>
                    No. of<br />Cooperatives
                  </th>
                  <th className="border bg-[#022B69] p-3 text-center font-semibold" colSpan={4}>
                    No. of Members
                  </th>
                  <th className="border bg-[#022B69] p-3 text-center font-semibold" rowSpan={2}>
                    Total Share   </th>
                  <th className="border bg-[#022B69] p-3 text-center font-semibold" rowSpan={2}>
                    Total share Amount   </th>
                </tr>
                <tr className="bg-[#022B69] text-white">
                  <th className="border bg-[#022B69] p-3 text-center font-semibold">Male</th>
                  <th className="border bg-[#022B69] p-3 text-center font-semibold">Female</th>
                  <th className="border bg-[#022B69] p-3 text-center font-semibold">Others</th>
                  <th className="border bg-[#022B69] p-3 text-center font-semibold">Total</th>
                </tr>
            
              </thead>
              <tbody>
                {summaryData.map((prov, idx) => (
                  <tr key={prov.province} className="hover:bg-blue-50 transition-colors duration-200">
                    <td className="border border-gray-300 p-3 text-center font-medium text-gray-700">
                      {idx + 1}
                    </td>
                    <td className="border border-gray-300 p-3 font-medium text-gray-800">
                      {prov.province}
                    </td>
                    <td className="border border-gray-300 p-3 text-right font-semibold text-blue-600">
                      {prov.cooperatives.toLocaleString()}
                    </td>
                    <td className="border border-gray-300 p-3 text-right text-gray-700">
                      {prov.members.male.toLocaleString()}
                    </td>
                    <td className="border border-gray-300 p-3 text-right text-gray-700">
                      {prov.members.female.toLocaleString()}
                    </td>
                    <td className="border border-gray-300 p-3 text-right text-gray-700">
                      {prov.members.others.toLocaleString()}
                    </td>
                    <td className="border border-gray-300 p-3 text-right font-semibold text-green-600">
                      {prov.members.total.toLocaleString()}
                    </td>
                    <td className="border border-gray-300 p-3 text-right font-semibold text-green-600">
                      {prov.totalShare.toLocaleString()}
                    </td>
                    <td className="border border-gray-300 p-3 text-right font-semibold text-green-600">
                      {prov.totalShareAmount.toLocaleString()}
                    </td>
                  </tr>
                ))}
                <tr className="bg-gradient-to-r from-gray-100 to-gray-200 font-bold text-gray-800">
                  <td className="border border-gray-400 p-3 text-center" colSpan={2}>
                    <span className="text-lg">Total</span>
                  </td>
                  <td className="border border-gray-400 p-3 text-right text-blue-700 text-lg">
                    {totals.cooperatives.toLocaleString()}
                  </td>
                  <td className="border border-gray-400 p-3 text-right text-lg">
                    {totals.male.toLocaleString()}
                  </td>
                  <td className="border border-gray-400 p-3 text-right text-lg">
                    {totals.female.toLocaleString()}
                  </td>
                  <td className="border border-gray-400 p-3 text-right text-lg">
                    {totals.others.toLocaleString()}
                  </td>
                  <td className="border border-gray-400 p-3 text-right text-green-700 text-lg">
                    {totals.total.toLocaleString()}
                  </td>
                  <td className="border border-gray-400 p-3 text-right text-green-700 text-lg">
                    {totals.totalShare.toLocaleString()}
                  </td>
                  <td className="border border-gray-400 p-3 text-right text-green-700 text-lg">
                    {totals.totalShareAmount.toLocaleString()}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
    );
  }