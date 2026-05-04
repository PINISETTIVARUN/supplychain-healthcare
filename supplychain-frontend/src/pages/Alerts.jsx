import React, { useEffect, useState } from "react";
import api from "../api";
import { Card } from "../components/Card";

export const Alerts = () => {
  const [dashboard, setDashboard] = useState(null);
  const [critical, setCritical] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [dashRes, critRes] = await Promise.all([
        api.get("/monitoring/dashboard"),
        api.get("/monitoring/critical-alerts"),
      ]);
      setDashboard(dashRes.data);
      setCritical(critRes.data);
    } catch (error) {
      console.error("Error fetching alerts:", error);
    } finally {
      setLoading(false);
    }
  };

  const triggerCheck = async (type) => {
    try {
      if (type === "all") {
        await api.post("/monitoring/check-all");
      } else if (type === "stock") {
        await api.post("/monitoring/check-stock");
      } else if (type === "orders") {
        await api.post("/monitoring/check-delayed-orders");
      } else if (type === "contracts") {
        await api.post("/monitoring/check-contracts");
      }
      alert("Check completed. Alerts sent if needed.");
      await fetchData();
    } catch (error) {
      const errorMsg =
        error.response?.data?.error ||
        error.message ||
        "Error triggering check";
      alert(errorMsg);
      console.error("Error details:", error);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading alerts...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">🚨 Alert Management System</h1>
        <button
          onClick={() => triggerCheck("all")}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Run All Checks Now
        </button>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2 border-b">
        <button
          onClick={() => setActiveTab("overview")}
          className={`px-4 py-2 font-semibold ${
            activeTab === "overview"
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-gray-600"
          }`}
        >
          Overview
        </button>
        <button
          onClick={() => setActiveTab("stock")}
          className={`px-4 py-2 font-semibold ${
            activeTab === "stock"
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-gray-600"
          }`}
        >
          Low Stock
        </button>
        <button
          onClick={() => setActiveTab("orders")}
          className={`px-4 py-2 font-semibold ${
            activeTab === "orders"
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-gray-600"
          }`}
        >
          Delayed Orders
        </button>
        <button
          onClick={() => setActiveTab("contracts")}
          className={`px-4 py-2 font-semibold ${
            activeTab === "contracts"
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-gray-600"
          }`}
        >
          Expiring Contracts
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === "overview" && dashboard && (
        <div className="space-y-6">
          {/* Alert Stats */}
          <div className="grid grid-cols-4 gap-4">
            <Card className="p-4">
              <div className="text-center">
                <p className="text-gray-600 text-sm">Total Materials</p>
                <p className="text-3xl font-bold text-blue-600">
                  {dashboard.stats.total}
                </p>
              </div>
            </Card>

            <Card className="p-4">
              <div className="text-center">
                <p className="text-gray-600 text-sm">Low Stock</p>
                <p className="text-3xl font-bold text-red-600">
                  {dashboard.stats.lowStock}
                </p>
              </div>
            </Card>

            <Card className="p-4">
              <div className="text-center">
                <p className="text-gray-600 text-sm">Critical Stock</p>
                <p className="text-3xl font-bold text-orange-600">
                  {dashboard.stats.criticalStock}
                </p>
              </div>
            </Card>

            <Card className="p-4">
              <div className="text-center">
                <p className="text-gray-600 text-sm">Healthy</p>
                <p className="text-3xl font-bold text-green-600">
                  {dashboard.stats.healthy}
                </p>
              </div>
            </Card>
          </div>

          {/* Summary Stats */}
          <Card className="p-4">
            <h2 className="text-lg font-bold mb-4">📊 Critical Summary</h2>
            <div className="grid grid-cols-3 gap-4">
              <div className="p-3 bg-red-50 rounded">
                <p className="text-red-800 font-semibold">🏪 Low Stock Items</p>
                <p className="text-2xl font-bold text-red-600">
                  {critical?.summary?.lowStockCount || 0}
                </p>
                <button
                  onClick={() => triggerCheck("stock")}
                  className="mt-2 text-xs bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
                >
                  Check Now
                </button>
              </div>

              <div className="p-3 bg-orange-50 rounded">
                <p className="text-orange-800 font-semibold">
                  📦 Delayed Orders
                </p>
                <p className="text-2xl font-bold text-orange-600">
                  {critical?.summary?.delayedOrdersCount || 0}
                </p>
                <button
                  onClick={() => triggerCheck("orders")}
                  className="mt-2 text-xs bg-orange-600 text-white px-2 py-1 rounded hover:bg-orange-700"
                >
                  Check Now
                </button>
              </div>

              <div className="p-3 bg-yellow-50 rounded">
                <p className="text-yellow-800 font-semibold">
                  📋 Expiring Contracts
                </p>
                <p className="text-2xl font-bold text-yellow-600">
                  {critical?.summary?.expiringContractsCount || 0}
                </p>
                <button
                  onClick={() => triggerCheck("contracts")}
                  className="mt-2 text-xs bg-yellow-600 text-white px-2 py-1 rounded hover:bg-yellow-700"
                >
                  Check Now
                </button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Low Stock Tab */}
      {activeTab === "stock" && critical && (
        <Card>
          <h2 className="text-lg font-bold mb-4">🏪 Low Stock Materials</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100 border-b">
                <tr>
                  <th className="px-4 py-2 text-left">Material</th>
                  <th className="px-4 py-2 text-left">Code</th>
                  <th className="px-4 py-2 text-left">Current Stock</th>
                  <th className="px-4 py-2 text-left">Reorder Level</th>
                  <th className="px-4 py-2 text-left">Warehouse</th>
                  <th className="px-4 py-2 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {critical.details.lowStockProducts.length > 0 ? (
                  critical.details.lowStockProducts.map((product) => (
                    <tr key={product._id} className="border-b hover:bg-gray-50">
                      <td className="px-4 py-2 font-semibold">
                        {product.name}
                      </td>
                      <td className="px-4 py-2 text-sm">
                        {product.materialCode}
                      </td>
                      <td className="px-4 py-2 text-red-600 font-bold">
                        {product.stock}
                      </td>
                      <td className="px-4 py-2">{product.reorderLevel}</td>
                      <td className="px-4 py-2">{product.warehouse}</td>
                      <td className="px-4 py-2">
                        <span className="px-3 py-1 bg-red-100 text-red-800 rounded text-sm font-semibold">
                          Critical
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="6"
                      className="px-4 py-8 text-center text-gray-500"
                    >
                      ✅ All materials have adequate stock
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Delayed Orders Tab */}
      {activeTab === "orders" && critical && (
        <Card>
          <h2 className="text-lg font-bold mb-4">📦 Delayed Orders</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100 border-b">
                <tr>
                  <th className="px-4 py-2 text-left">Order ID</th>
                  <th className="px-4 py-2 text-left">Product</th>
                  <th className="px-4 py-2 text-left">Quantity</th>
                  <th className="px-4 py-2 text-left">Status</th>
                  <th className="px-4 py-2 text-left">Order Date</th>
                </tr>
              </thead>
              <tbody>
                {critical.details.delayedOrders.length > 0 ? (
                  critical.details.delayedOrders.map((order) => (
                    <tr key={order._id} className="border-b hover:bg-gray-50">
                      <td className="px-4 py-2 font-semibold">
                        {order.orderId}
                      </td>
                      <td className="px-4 py-2">{order.product}</td>
                      <td className="px-4 py-2">{order.quantity}</td>
                      <td className="px-4 py-2">
                        <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded text-sm font-semibold">
                          {order.status}
                        </span>
                      </td>
                      <td className="px-4 py-2">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-4 py-8 text-center text-gray-500"
                    >
                      ✅ No delayed orders
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Expiring Contracts Tab */}
      {activeTab === "contracts" && critical && (
        <Card>
          <h2 className="text-lg font-bold mb-4">📋 Expiring Contracts</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100 border-b">
                <tr>
                  <th className="px-4 py-2 text-left">Contract ID</th>
                  <th className="px-4 py-2 text-left">Supplier</th>
                  <th className="px-4 py-2 text-left">Expiry Date</th>
                  <th className="px-4 py-2 text-left">Status</th>
                  <th className="px-4 py-2 text-left">Days Left</th>
                </tr>
              </thead>
              <tbody>
                {critical.details.expiringContracts.length > 0 ? (
                  critical.details.expiringContracts.map((contract) => {
                    const daysLeft = Math.ceil(
                      (new Date(contract.endDate) - new Date()) /
                        (1000 * 60 * 60 * 24),
                    );
                    return (
                      <tr
                        key={contract._id}
                        className="border-b hover:bg-gray-50"
                      >
                        <td className="px-4 py-2 font-semibold">
                          {contract.contractId}
                        </td>
                        <td className="px-4 py-2">{contract.supplier?.name}</td>
                        <td className="px-4 py-2">
                          {new Date(contract.endDate).toLocaleDateString()}
                        </td>
                        <td className="px-4 py-2">
                          <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded text-sm font-semibold">
                            {contract.status}
                          </span>
                        </td>
                        <td className="px-4 py-2 font-bold text-yellow-600">
                          {daysLeft} days
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-4 py-8 text-center text-gray-500"
                    >
                      ✅ No expiring contracts
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
};

export default Alerts;
