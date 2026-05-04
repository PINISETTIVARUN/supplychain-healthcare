// Advanced forecasting and prediction service

class PredictionService {
  // Moving average forecast
  static forecastDemandMovingAverage(history, window = 3) {
    if (!history || history.length < window) return 0;
    const recent = history.slice(-window);
    const avg = recent.reduce((sum, v) => sum + v, 0) / window;
    return Math.round(avg);
  }

  // Exponential smoothing forecast
  static forecastDemandExponentialSmoothing(history, alpha = 0.3) {
    if (!history || history.length === 0) return 0;
    if (history.length === 1) return history[0];

    let forecast = history[0];
    for (let i = 1; i < history.length; i++) {
      forecast = alpha * history[i] + (1 - alpha) * forecast;
    }
    return Math.round(forecast);
  }

  // Linear regression forecast
  static forecastDemandLinearRegression(history) {
    if (!history || history.length < 2) return 0;

    const n = history.length;
    const x = Array.from({ length: n }, (_, i) => i + 1);
    const y = history;

    // Calculate means
    const xMean = x.reduce((a, b) => a + b, 0) / n;
    const yMean = y.reduce((a, b) => a + b, 0) / n;

    // Calculate slope and intercept
    let numerator = 0;
    let denominator = 0;
    for (let i = 0; i < n; i++) {
      numerator += (x[i] - xMean) * (y[i] - yMean);
      denominator += (x[i] - xMean) ** 2;
    }

    const slope = numerator / denominator;
    const intercept = yMean - slope * xMean;

    // Predict next value
    const nextX = n + 1;
    const forecast = slope * nextX + intercept;
    return Math.round(Math.max(0, forecast)); // Ensure non-negative
  }

  // Seasonal forecast (assumes 7-day cycle for hospital)
  static forecastDemandSeasonal(history, seasonLength = 7) {
    if (!history || history.length < seasonLength * 2) {
      return this.forecastDemandMovingAverage(history);
    }

    // Get last season
    const lastSeason = history.slice(-seasonLength);
    const avgLastSeason = lastSeason.reduce((a, b) => a + b, 0) / seasonLength;

    // Get previous season
    const previousSeason = history.slice(-seasonLength * 2, -seasonLength);
    const avgPreviousSeason =
      previousSeason.reduce((a, b) => a + b, 0) / seasonLength;

    // Calculate trend
    const trend = avgLastSeason - avgPreviousSeason;

    // Forecast
    const forecast = avgLastSeason + trend;
    return Math.round(Math.max(0, forecast));
  }

  // Optimal order quantity (Economic Order Quantity - EOQ)
  static calculateOptimalOrderQuantity(
    annualDemand,
    orderingCost,
    holdingCost,
  ) {
    // EOQ = sqrt(2 * D * S / H)
    // D = annual demand, S = ordering cost, H = holding cost per unit per year
    if (annualDemand <= 0 || orderingCost <= 0 || holdingCost <= 0) {
      return 0;
    }
    const eoq = Math.sqrt((2 * annualDemand * orderingCost) / holdingCost);
    return Math.round(eoq);
  }

  // Reorder point calculation
  static calculateReorderPoint(dailyDemand, leadTimeDays, safetyStock) {
    // Reorder Point = (Daily Demand * Lead Time) + Safety Stock
    return Math.round(dailyDemand * leadTimeDays + safetyStock);
  }

  // Safety stock calculation
  static calculateSafetyStock(dailyDemand, leadTimeDays, serviceLevel = 0.95) {
    // Z-score for 95% service level ≈ 1.65
    const zScore = serviceLevel === 0.95 ? 1.65 : 1.28;
    const variability = Math.sqrt(leadTimeDays) * dailyDemand * 0.2; // Assume 20% variability
    return Math.round(zScore * variability);
  }

  // Calculate average inventory cost
  static calculateInventoryMetrics(
    orderQuantity,
    holdingCostPerUnit,
    orderingCostPerOrder,
    annualDemand,
  ) {
    if (
      orderQuantity <= 0 ||
      holdingCostPerUnit <= 0 ||
      orderingCostPerOrder <= 0
    ) {
      return {
        orderQuantity: 0,
        holdingCost: 0,
        orderingCost: 0,
        totalCost: 0,
      };
    }

    const averageInventory = orderQuantity / 2;
    const holdingCost = averageInventory * holdingCostPerUnit;
    const orderingCost = (annualDemand / orderQuantity) * orderingCostPerOrder;

    return {
      orderQuantity,
      holdingCost: Math.round(holdingCost),
      orderingCost: Math.round(orderingCost),
      totalCost: Math.round(holdingCost + orderingCost),
    };
  }

  // Supplier performance score
  static calculateSupplierPerformanceScore(
    onTimeRate,
    qualityScore,
    defectRate,
  ) {
    // Weighted scoring: 40% on-time, 40% quality, 20% defect
    const score =
      onTimeRate * 0.4 + qualityScore * 0.4 + (100 - defectRate) * 0.2;
    return Math.round(score);
  }

  // Demand variability (coefficient of variation)
  static calculateDemandVariability(history) {
    if (!history || history.length === 0) return 0;

    const mean = history.reduce((a, b) => a + b, 0) / history.length;
    const variance =
      history.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) /
      history.length;
    const stdDev = Math.sqrt(variance);

    return Math.round((stdDev / mean) * 100);
  }

  // Forecast accuracy (MAPE - Mean Absolute Percentage Error)
  static calculateForecastAccuracy(actualValues, forecastedValues) {
    if (actualValues.length !== forecastedValues.length) return 0;

    const errors = actualValues.map((actual, i) => {
      if (actual === 0) return 0;
      return Math.abs((actual - forecastedValues[i]) / actual);
    });

    const mape = (errors.reduce((a, b) => a + b, 0) / errors.length) * 100;
    return Math.round(100 - mape); // Return as accuracy percentage
  }

  // Price trend analysis
  static analyzePriceTrend(prices) {
    if (!prices || prices.length < 2) return "Stable";

    const firstHalf = prices.slice(0, Math.floor(prices.length / 2));
    const secondHalf = prices.slice(Math.floor(prices.length / 2));

    const avgFirst = firstHalf.reduce((a, b) => a + b, 0) / firstHalf.length;
    const avgSecond = secondHalf.reduce((a, b) => a + b, 0) / secondHalf.length;

    const percentageChange = ((avgSecond - avgFirst) / avgFirst) * 100;

    if (percentageChange > 5) return "Increasing";
    if (percentageChange < -5) return "Decreasing";
    return "Stable";
  }
}

module.exports = PredictionService;
