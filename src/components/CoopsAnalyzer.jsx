import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { useAuthSelectors } from '../store/auth-store'; 

// Function to map risk category to color
const getBarColor = (riskCategory, isAnomalous) => {
  if (isAnomalous) return "#FF6347"; // Tomato for anomalies
  switch (riskCategory) {
    case "Low":
      return "#4caf50"; // Green
    case "Medium":
      return "#ff9800"; // Orange
    case "High":
      return "#f44336"; // Red
    default:
      return "#8884d8"; // Default purple
  }
};

// Custom legend component
const RiskLegend = () => (
  <div className="flex flex-wrap justify-center space-x-6 mb-6">
    <div className="flex items-center space-x-2">
      <div className="w-4 h-4 bg-green-500 rounded-sm"></div>
      <span className="text-sm text-gray-700">Low Risk</span>
    </div>
    <div className="flex items-center space-x-2">
      <div className="w-4 h-4 bg-orange-500 rounded-sm"></div>
      <span className="text-sm text-gray-700">Medium Risk</span>
    </div>
    <div className="flex items-center space-x-2">
      <div className="w-4 h-4 bg-red-500 rounded-sm"></div>
      <span className="text-sm text-gray-700">High Risk</span>
    </div>
    <div className="flex items-center space-x-2">
      <div className="w-4 h-4 bg-[#FF6347] rounded-sm"></div>
      <span className="text-sm text-gray-700">Anomalous</span>
    </div>
  </div>
);

// Tooltip customization
const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
        <p className="font-bold text-gray-800">{data.cooperativeInfoName}</p>
        <p className="text-gray-700">Debt/Equity: {data.debtToEquityRatio.toFixed(2)}</p>
        <p className="text-gray-700">Current Ratio: {data.currentRatio.toFixed(2)}</p>
        <p className="text-gray-700">Risk: {data.riskCategory}</p>
        {data.isDataAnomalous && (
          <p className="text-red-600">Anomaly: {data.anomalyReason || "Unknown"}</p>
        )}
      </div>
    );
  }
  return null;
};

function CoopsAnalyzer() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ✅ Get token from Zustand store
  const token = useAuthSelectors.token();
  const isAuthenticated = useAuthSelectors.isAuthenticated();

  useEffect(() => {
    const fetchRiskData = async () => {
      if (!isAuthenticated || !token) {
        setError('Authentication required to view risk analysis.');
        setLoading(false);
        return;
      }

      try {
        const res = await axios.get(
          'https://localhost:7120/api/admin/FinancialAnalysis/assess-risk',
          {
            headers: {
              'Authorization': `Bearer ${token}`, // ✅ Critical: send token
              'Content-Type': 'application/json',
            }
          }
        );
        setData(res.data || []);
        setError(null);
      } catch (error) {
        console.error("Error fetching cooperative risk data:", error);
        if (error.response?.status === 401) {
          setError('Session expired. Please log in again.');
        } else if (error.response?.status === 403) {
          setError('You do not have permission to view risk analysis.');
        } else {
          setError('Failed to load risk data. Please try again later.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchRiskData();
  }, [isAuthenticated, token]); // ✅ Re-run if auth state changes

  // ✅ Show auth error if any
  if (error) {
    return (
      <div className="p-6 text-center">
        <div className="bg-red-50 text-red-700 p-4 rounded-lg border border-red-200 max-w-2xl mx-auto">
          <p className="font-medium">{error}</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return <p className="text-center mt-10 text-gray-600">Loading risk data...</p>;
  }

  if (!data.length) {
    return <p className="text-center mt-10 text-gray-500">No risk data available.</p>;
  }

  return (
    <div className="p-6 bg-gradient-to-r from-white to-gray-50 rounded-xl shadow-lg">
      <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">Cooperative Risk Analyzer</h1>

      {/* Legend */}
      <RiskLegend />

      {/* Chart Section */}
      <div className="mb-8 bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-4 text-center">
          Debt-to-Equity Ratio Analysis
        </h2>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            <XAxis
              dataKey="cooperativeInfoName"
              angle={-25}
              textAnchor="end"
              interval={0}
              tick={{ fill: "#555", fontSize: 12 }}
            />
            <YAxis tick={{ fill: "#555", fontSize: 12 }} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="debtToEquityRatio" name="Debt to Equity Ratio">
              {data.map((entry) => (
                <Cell
                  key={`cell-${entry.cooperativeInfoId}`}
                  fill={getBarColor(entry.riskCategory, entry.isDataAnomalous)}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Cooperative Cards */}
      <h2 className="text-2xl font-semibold mb-4 text-gray-700 text-center">Cooperative Details</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map((coop) => (
          <div
            key={coop.cooperativeInfoId}
            className={`bg-white p-4 rounded-xl shadow-md border-l-4 ${
              coop.riskCategory === "Low"
                ? "border-green-500"
                : coop.riskCategory === "Medium"
                ? "border-orange-500"
                : "border-red-500"
            }`}
          >
            <h3 className="font-bold text-gray-800 text-lg mb-2">{coop.cooperativeInfoName}</h3>
            <p>
              <span className="font-medium">Debt/Equity:</span> {coop.debtToEquityRatio.toFixed(2)}
            </p>
            <p>
              <span className="font-medium">Current Ratio:</span> {coop.currentRatio.toFixed(2)}
            </p>
            <p>
              <span className="font-medium">Risk:</span>{" "}
              <span
                className={`font-bold ${
                  coop.riskCategory === "Low"
                    ? "text-green-600"
                    : coop.riskCategory === "Medium"
                    ? "text-orange-600"
                    : "text-red-600"
                }`}
              >
                {coop.riskCategory}
              </span>
            </p>
            {coop.isDataAnomalous && (
              <p className="text-red-600 mt-1 text-sm">
                ⚠ {coop.anomalyReason || "Anomalous Data"}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default CoopsAnalyzer;