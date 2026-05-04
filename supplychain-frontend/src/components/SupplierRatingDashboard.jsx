import React, { useEffect, useState } from "react";
import api from "../api";
import { Card } from "./Card";
import { BarChart, RadarChart, LineChart, PieChart } from "recharts";

export const SupplierRatingDashboard = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [selectedSupplier, setSelectedSupplier] = useState(null);
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSuppliers = async () => {
      try {
        const response = await api.get("/suppliers");
        setSuppliers(response.data);
        if (response.data.length > 0) {
          setSelectedSupplier(response.data[0]);
        }
      } catch (error) {
        console.error("Error fetching suppliers:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchSuppliers();
  }, []);

  const getRiskColor = (risk) => {
    switch (risk) {
      case "Low":
        return "bg-green-100 text-green-800";
      case "Medium":
        return "bg-yellow-100 text-yellow-800";
      case "High":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getPerformanceScore = (supplier) => {
    return Math.round(
      ((supplier.onTimeRate * 0.4 +
        supplier.qualityScore * 0.4 +
        (100 - supplier.delayRate) * 0.2) /
        100) *
        100,
    );
  };

  const supplierChartData = suppliers.map((s) => ({
    name: s.name.substring(0, 10),
    "On-Time": s.onTimeRate,
    Quality: s.qualityScore,
    Performance: getPerformanceScore(s),
  }));

  const radarData = selectedSupplier
    ? [
        {
          category: "On-Time Rate",
          value: selectedSupplier.onTimeRate,
        },
        {
          category: "Quality Score",
          value: selectedSupplier.qualityScore,
        },
        {
          category: "Delivery Success",
          value:
            selectedSupplier.totalOrders > 0
              ? Math.round(
                  (selectedSupplier.successfulDeliveries /
                    selectedSupplier.totalOrders) *
                    100,
                )
              : 0,
        },
      ]
    : [];

  if (loading) {
    return <div className="text-center py-8">Loading suppliers...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Performance Overview */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Supplier Performance</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {suppliers.map((supplier) => (
            <Card
              key={supplier._id}
              className="cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => setSelectedSupplier(supplier)}
            >
              <div className="p-4">
                <h3 className="font-semibold text-sm mb-2">{supplier.name}</h3>
                <div className="mb-3">
                  <span
                    className={`inline-block px-2 py-1 rounded text-xs font-semibold ${getRiskColor(
                      supplier.riskLevel,
                    )}`}
                  >
                    {supplier.riskLevel} Risk
                  </span>
                </div>
                <div className="text-2xl font-bold text-blue-600">
                  {getPerformanceScore(supplier)}%
                </div>
                <p className="text-xs text-gray-500 mt-2">Overall Score</p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Comparison Chart */}
      <Card title="Performance Comparison">
        <div className="w-full h-64 flex items-center justify-center">
          <p className="text-gray-500">
            Chart component - requires Chart.js or D3.js integration
          </p>
        </div>
      </Card>

      {/* Selected Supplier Details */}
      {selectedSupplier && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Supplier Info */}
          <Card title={`${selectedSupplier.name} Details`}>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Supplier ID:</span>
                <span className="font-semibold">
                  {selectedSupplier.supplierId}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Contact:</span>
                <span className="font-semibold">
                  {selectedSupplier.contactPerson}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Email:</span>
                <span className="font-semibold text-sm">
                  {selectedSupplier.email}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Phone:</span>
                <span className="font-semibold">{selectedSupplier.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Location:</span>
                <span className="font-semibold">
                  {selectedSupplier.city}, {selectedSupplier.country}
                </span>
              </div>
              {selectedSupplier.certifications &&
                selectedSupplier.certifications.length > 0 && (
                  <div>
                    <span className="text-gray-600 block mb-2">
                      Certifications:
                    </span>
                    <div className="flex gap-2 flex-wrap">
                      {selectedSupplier.certifications.map((cert, idx) => (
                        <span
                          key={idx}
                          className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded"
                        >
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
            </div>
          </Card>

          {/* Performance Metrics */}
          <Card title="Performance Metrics">
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">On-Time Rate</span>
                  <span className="font-semibold">
                    {selectedSupplier.onTimeRate}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-green-500 h-2 rounded-full"
                    style={{
                      width: `${selectedSupplier.onTimeRate}%`,
                    }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Quality Score</span>
                  <span className="font-semibold">
                    {selectedSupplier.qualityScore}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-500 h-2 rounded-full"
                    style={{
                      width: `${selectedSupplier.qualityScore}%`,
                    }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Delivery Success</span>
                  <span className="font-semibold">
                    {selectedSupplier.totalOrders > 0
                      ? Math.round(
                          (selectedSupplier.successfulDeliveries /
                            selectedSupplier.totalOrders) *
                            100,
                        )
                      : 0}
                    %
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-purple-500 h-2 rounded-full"
                    style={{
                      width: `${
                        selectedSupplier.totalOrders > 0
                          ? Math.round(
                              (selectedSupplier.successfulDeliveries /
                                selectedSupplier.totalOrders) *
                                100,
                            )
                          : 0
                      }%`,
                    }}
                  ></div>
                </div>
              </div>

              <hr className="my-4" />

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-600 text-sm">Total Orders</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {selectedSupplier.totalOrders}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Avg Lead Time</p>
                  <p className="text-2xl font-bold text-green-600">
                    {selectedSupplier.averageLeadTime} days
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default SupplierRatingDashboard;
