import React, { useEffect, useState } from "react";
import { Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import { useAuthSelectors } from "../store/auth-store"; // ✅ Adjust path as needed

function VerifyDetail() {
  const [coops, setCoops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ✅ Get token from Zustand auth store
  const token = useAuthSelectors.token();

  useEffect(() => {
    const fetchCoops = async () => {
      if (!token) {
        setError("Authentication required. Please log in.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          "https://localhost:7120/api/DashboardReport/manage-financial-coops",
          {
            headers: {
              "Authorization": `Bearer ${token}`, // ✅ Critical: send token
              "Content-Type": "application/json",
            },
          }
        );

        if (!response.ok) {
          const errorMsg = await response.text();
          console.error("API Error:", errorMsg);
          throw new Error(`Failed to fetch data (${response.status})`);
        }

        const data = await response.json();
        setCoops(data);
      } catch (err) {
        console.error("Fetch error:", err);
        setError(err.message || "Failed to fetch cooperative data.");
      } finally {
        setLoading(false);
      }
    };

    fetchCoops();
  }, [token]); // ✅ Re-run if token changes

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <CheckCircle2 className="text-green-600" size={26} />
        <h1 className="text-2xl font-semibold text-gray-800">
          Verified Cooperatives
        </h1>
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
        <div className="flex justify-center items-center text-red-600 py-4">
          <AlertCircle className="mr-2" size={22} /> {error}
        </div>
      )}

      {/* Table */}
      {!loading && !error && (
        <div className="overflow-x-auto bg-white shadow-md rounded-lg">
          <table className="min-w-full text-sm text-gray-700">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="p-3 text-left">S.No</th>
                <th className="p-3 text-left">Cooperative Name</th>
                <th className="p-3 text-left">Address</th>
                <th className="p-3 text-left">Registration No</th>
                <th className="p-3 text-left">Type</th>
                <th className="p-3 text-left">Members</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Submitted Date</th>
              </tr>
            </thead>
            <tbody>
              {coops.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center py-6 text-gray-500 italic">
                    No cooperatives found.
                  </td>
                </tr>
              ) : (
                coops.map((coop, index) => (
                  <tr
                    key={index}
                    className="hover:bg-gray-50 border-b transition-colors"
                  >
                    <td className="p-3">{coop.sNo}</td>
                    <td className="p-3 font-medium">{coop.coopName}</td>
                    <td className="p-3">{coop.address}</td>
                    <td className="p-3">{coop.registrationNo}</td>
                    <td className="p-3 uppercase">{coop.type}</td>
                    <td className="p-3">{coop.members}</td>
                    <td
                      className={`p-3 font-semibold ${
                        coop.status?.toLowerCase() === "verified"
                          ? "text-green-600"
                          : "text-yellow-600"
                      }`}
                    >
                      {coop.status}
                    </td>
                    <td className="p-3">
                      {coop.submittedDate
                        ? new Date(coop.submittedDate).toLocaleDateString()
                        : "—"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default VerifyDetail;