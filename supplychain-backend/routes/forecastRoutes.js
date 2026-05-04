const express = require("express");
const Product = require("../models/Product");
const PredictionService = require("../utils/predictionService");

const router = express.Router();

// GET basic forecast for all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();

    const forecast = products.map((p) => {
      const predicted = PredictionService.forecastDemandMovingAverage(
        p.usageHistory,
      );

      return {
        productId: p._id,
        materialCode: p.materialCode,
        name: p.name,
        warehouse: p.warehouse,
        currentStock: p.stock,
        reorderLevel: p.reorderLevel,
        predictedDailyUsage: predicted,
        daysOfStock: predicted > 0 ? Math.round(p.stock / predicted) : 0,
        risk: p.stock < predicted * 3 ? "HIGH" : "LOW",
      };
    });

    res.json(forecast);
  } catch (err) {
    console.error("Forecast error:", err);
    res.status(500).json({ message: "Forecast failed" });
  }
});

// GET advanced forecast for a specific product
router.get("/:productId/advanced", async (req, res) => {
  try {
    const product = await Product.findById(req.params.productId);
    if (!product) return res.status(404).json({ error: "Product not found" });

    const history = product.usageHistory;
    const dailyAvg = PredictionService.forecastDemandMovingAverage(history);

    const forecasts = {
      productId: product._id,
      materialCode: product.materialCode,
      name: product.name,
      forecasts: {
        movingAverage: PredictionService.forecastDemandMovingAverage(
          history,
          3,
        ),
        exponentialSmoothing:
          PredictionService.forecastDemandExponentialSmoothing(history, 0.3),
        linearRegression:
          PredictionService.forecastDemandLinearRegression(history),
        seasonal: PredictionService.forecastDemandSeasonal(history, 7),
      },
      variability: PredictionService.calculateDemandVariability(history),
      currentStock: product.stock,
      daysOfStock: dailyAvg > 0 ? Math.round(product.stock / dailyAvg) : 0,
    };

    res.json(forecasts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET optimization recommendations for a product
router.get("/:productId/optimize", async (req, res) => {
  try {
    const product = await Product.findById(req.params.productId);
    if (!product) return res.status(404).json({ error: "Product not found" });

    const dailyDemand =
      PredictionService.forecastDemandMovingAverage(product.usageHistory) || 20;
    const annualDemand = dailyDemand * 365;

    // Assuming typical values for hospital supplies
    const orderingCostPerOrder = 50; // Cost per order
    const holdingCostPerUnit = product.unitCost ? product.unitCost * 0.25 : 10; // 25% of unit cost

    const eoq = PredictionService.calculateOptimalOrderQuantity(
      annualDemand,
      orderingCostPerOrder,
      holdingCostPerUnit,
    );

    const safetyStock =
      PredictionService.calculateSafetyStock(dailyDemand, 5, 0.95) || 50;
    const reorderPoint =
      PredictionService.calculateReorderPoint(dailyDemand, 5, safetyStock) ||
      100;

    const metrics = PredictionService.calculateInventoryMetrics(
      eoq,
      holdingCostPerUnit,
      orderingCostPerOrder,
      annualDemand,
    );

    res.json({
      productId: product._id,
      materialCode: product.materialCode,
      name: product.name,
      currentStock: product.stock,
      reorderLevel: product.reorderLevel,
      recommendations: {
        optimalOrderQuantity: eoq,
        reorderPoint,
        safetyStock,
        recommendedReorderLevel: Math.max(reorderPoint, product.reorderLevel),
      },
      metrics,
      dailyDemand: Math.round(dailyDemand),
      annualDemand: Math.round(annualDemand),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

module.exports = router;
