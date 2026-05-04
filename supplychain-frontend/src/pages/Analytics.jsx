import React, { useEffect, useState } from "react";
import api from "../api";
import { Card } from "../components/Card";

export const Analytics = () => {
  const [forecast, setForecast] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [analytics, setAnalytics] = useState({
    riskItems: [],
    topSuppliers: [],
    demandTrends: [],
  });
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [advancedForecast, setAdvancedForecast] = useState(null);
  const [optimization, setOptimization] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const [forecastRes, suppliersRes] = await Promise.all([
        api.get("/forecast"),
        api.get("/suppliers"),
      ]);

      setForecast(forecastRes.data);
      setSuppliers(suppliersRes.data);

      // Calculate analytics
      const riskItems = forecastRes.data
        .filter((item) => item.risk === "HIGH")
        .sort((a, b) => b.daysOfStock - a.daysOfStock);

      const topSuppliers = suppliersRes.data
        .sort((a, b) => b.qualityScore - a.qualityScore)
        .slice(0, 5);

      const demandTrends = forecastRes.data
        .map((item) => ({
          name: item.materialCode,
          predicted: item.predictedDailyUsage,
          stock: item.currentStock,
        }))
        .sort((a, b) => b.predicted - a.predicted);

      setAnalytics({
        riskItems,
        topSuppliers,
        demandTrends,
      });
    } catch (error) {
      console.error("Error fetching analytics:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAdvancedAnalysis = async (productId) => {
    try {
      const [advRes, optRes] = await Promise.all([
        api.get(`/forecast/${productId}/advanced`),
        api.get(`/forecast/${productId}/optimize`),
      ]);

      setAdvancedForecast(advRes.data);
      setOptimization(optRes.data);
    } catch (error) {
      console.error("Error fetching advanced analysis:", error);
    }
  };

  const handleProductSelect = (product) => {
    setSelectedProduct(product);
    fetchAdvancedAnalysis(product.productId);
  };

  const getRiskColor = (risk) => {
    return risk === "HIGH"
      ? "bg-red-100 text-red-800"
      : "bg-yellow-100 text-yellow-800";
  };

  if (loading) {
    return <div className="text-center py-8">Loading analytics...</div>;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Supply Chain Analytics</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-red-500 to-red-600 text-white">
          <div className="p-4">
            <p className="text-sm opacity-90">High Risk Items</p>
            <p className="text-3xl font-bold">{analytics.riskItems.length}</p>
          </div>
        </Card>
        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
          <div className="p-4">
            <p className="text-sm opacity-90">Top Suppliers</p>
            <p className="text-3xl font-bold">
              {analytics.topSuppliers.length}
            </p>
          </div>
        </Card>
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <div className="p-4">
            <p className="text-sm opacity-90">Total Materials</p>
            <p className="text-3xl font-bold">{forecast.length}</p>
          </div>
        </Card>
        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <div className="p-4">
            <p className="text-sm opacity-90">Avg Days in Stock</p>
            <p className="text-3xl font-bold">
              {forecast.length > 0
                ? Math.round(
                    forecast.reduce((sum, item) => sum + item.daysOfStock, 0) /
                      forecast.length,
                  )
                : 0}
            </p>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* High Risk Items */}
        <Card title="High Risk Items (Low Stock)">
          <div className="space-y-3">
            {analytics.riskItems.length > 0 ? (
              analytics.riskItems.slice(0, 5).map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-red-50 border border-red-200 rounded cursor-pointer hover:bg-red-100"
                  onClick={() => handleProductSelect(item)}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold text-sm">{item.name}</p>
                      <p className="text-xs text-gray-600">
                        {item.materialCode}
                      </p>
                    </div>
                    <span className="text-xs bg-red-600 text-white px-2 py-1 rounded">
                      {item.daysOfStock}d
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 mt-2">
                    Stock: {item.currentStock} | Daily:{" "}
                    {item.predictedDailyUsage}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-sm">No high-risk items</p>
            )}
          </div>
        </Card>

        {/* Top Suppliers by Quality */}
        <Card title="Top Suppliers (by Quality)">
          <div className="space-y-3">
            {analytics.topSuppliers.map((supplier, idx) => (
              <div
                key={idx}
                className="p-3 bg-blue-50 border border-blue-200 rounded"
              >
                <div className="flex justify-between items-start mb-2">
                  <p className="font-semibold text-sm">{supplier.name}</p>
                  <span className="text-xs bg-green-600 text-white px-2 py-1 rounded">
                    {supplier.qualityScore}%
                  </span>
                </div>
                <div className="space-y-1 text-xs">
                  <p>On-Time: {supplier.onTimeRate}%</p>
                  <p>Risk: {supplier.riskLevel}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Demand Trends */}
        <Card title="Top Demand Items">
          <div className="space-y-3">
            {analytics.demandTrends.slice(0, 5).map((item, idx) => (
              <div
                key={idx}
                className="p-3 bg-purple-50 border border-purple-200 rounded"
              >
                <div className="flex justify-between items-center mb-2">
                  <p className="font-semibold text-sm">{item.name}</p>
                  <span className="text-xs bg-purple-600 text-white px-2 py-1 rounded">
                    {item.predicted}/day
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-purple-600 h-2 rounded-full"
                    style={{
                      width: `${Math.min((item.predicted / 100) * 100, 100)}%`,
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Advanced Product Analysis */}
      {selectedProduct && advancedForecast && optimization && (
        <Card title={`Advanced Analysis: ${selectedProduct.name}`}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Forecast Methods Comparison */}
            <div>
              <h3 className="font-semibold mb-4">Forecast Comparison</h3>
              <div className="space-y-3">
                <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                  <p className="text-sm text-gray-600">Moving Average</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {advancedForecast.forecasts.movingAverage}
                  </p>
                </div>
                <div className="p-3 bg-green-50 border border-green-200 rounded">
                  <p className="text-sm text-gray-600">Exponential Smoothing</p>
                  <p className="text-2xl font-bold text-green-600">
                    {advancedForecast.forecasts.exponentialSmoothing}
                  </p>
                </div>
                <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                  <p className="text-sm text-gray-600">Linear Regression</p>
                  <p className="text-2xl font-bold text-purple-600">
                    {advancedForecast.forecasts.linearRegression}
                  </p>
                </div>
                <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                  <p className="text-sm text-gray-600">Seasonal Pattern</p>
                  <p className="text-2xl font-bold text-orange-600">
                    {advancedForecast.forecasts.seasonal}
                  </p>
                </div>
              </div>
            </div>

            {/* Optimization Recommendations */}
            <div>
              <h3 className="font-semibold mb-4">
                Optimization Recommendations
              </h3>
              <div className="space-y-3">
                <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                  <p className="text-sm text-gray-600">
                    Optimal Order Quantity
                  </p>
                  <p className="text-2xl font-bold text-blue-600">
                    {optimization.recommendations.optimalOrderQuantity}
                  </p>
                </div>
                <div className="p-3 bg-green-50 border border-green-200 rounded">
                  <p className="text-sm text-gray-600">Reorder Point</p>
                  <p className="text-2xl font-bold text-green-600">
                    {optimization.recommendations.reorderPoint}
                  </p>
                </div>
                <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                  <p className="text-sm text-gray-600">Safety Stock</p>
                  <p className="text-2xl font-bold text-purple-600">
                    {optimization.recommendations.safetyStock}
                  </p>
                </div>
                <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                  <p className="text-sm text-gray-600">Annual Holding Cost</p>
                  <p className="text-2xl font-bold text-orange-600">
                    ${optimization.metrics.holdingCost}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Variability */}
          <div className="mt-6 p-4 bg-gray-50 rounded border border-gray-200">
            <p className="text-sm text-gray-600">Demand Variability</p>
            <p className="text-2xl font-bold">
              {advancedForecast.variability}%
            </p>
            <p className="text-xs text-gray-500 mt-2">
              {advancedForecast.variability > 30
                ? "High variability - Consider higher safety stock"
                : advancedForecast.variability > 15
                  ? "Moderate variability - Standard safety stock recommended"
                  : "Low variability - Minimal safety stock needed"}
            </p>
          </div>
        </Card>
      )}

      {!selectedProduct && (
        <Card className="text-center py-8">
          <p className="text-gray-500">
            Click on a high-risk item to view advanced analysis
          </p>
        </Card>
      )}
    </div>
  );
};

export default Analytics;
