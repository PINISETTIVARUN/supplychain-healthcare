const express = require("express");
const Product = require("../models/Product");
const Order = require("../models/Order");
const Contract = require("../models/Contract");
const MonitoringService = require("../utils/monitoringService");
const { verifyToken, allowRoles } = require("../middleware/auth");

const router = express.Router();

// Test endpoint - no auth required (for debugging)
router.get("/test", async (req, res) => {
  try {
    const productCount = await Product.countDocuments();
    const orderCount = await Order.countDocuments();
    const contractCount = await Contract.countDocuments();

    res.json({
      status: "ok",
      database: {
        products: productCount,
        orders: orderCount,
        contracts: contractCount,
      },
      message: "Monitoring service is operational",
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Debug endpoint - check user info
router.get("/debug/user", verifyToken, (req, res) => {
  res.json({
    user: req.user,
    message: "User info from token",
  });
});

// Trigger manual stock check
router.post(
  "/check-stock",
  verifyToken,
  allowRoles("admin"),
  async (req, res) => {
    try {
      const result = await MonitoringService.checkLowStockLevels();
      res.json({
        message: "Stock check completed",
        ...result,
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
);

// Trigger manual delayed order check
router.post(
  "/check-delayed-orders",
  verifyToken,
  allowRoles("admin"),
  async (req, res) => {
    try {
      const result = await MonitoringService.checkDelayedOrders();
      res.json({
        message: "Delayed order check completed",
        ...result,
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
);

// Trigger manual contract expiration check
router.post(
  "/check-contracts",
  verifyToken,
  allowRoles("admin"),
  async (req, res) => {
    try {
      const result = await MonitoringService.checkExpiringContracts();
      res.json({
        message: "Contract expiration check completed",
        ...result,
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
);

// Run all monitoring checks
router.post(
  "/check-all",
  verifyToken,
  allowRoles("admin"),
  async (req, res) => {
    try {
      const results = await MonitoringService.runAllChecks();
      res.json(results);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
);

// Get critical alerts summary
router.get(
  "/critical-alerts",
  verifyToken,
  allowRoles("admin"),
  async (req, res) => {
    try {
      // Products below reorder level
      const lowStockProducts = await Product.find({
        $expr: { $lt: ["$stock", "$reorderLevel"] },
      }).select("name materialCode stock reorderLevel warehouse");

      // Orders delayed (older than 7 days)
      const delayedOrders = await Order.find({
        status: { $in: ["Placed", "In Transit"] },
        createdAt: { $lt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
      }).select("orderId product quantity status createdAt");

      // Contracts expiring within 30 days
      const today = new Date();
      const thirtyDaysFromNow = new Date(
        today.getTime() + 30 * 24 * 60 * 60 * 1000,
      );

      const expiringContracts = await Contract.find({
        endDate: { $gte: today, $lte: thirtyDaysFromNow },
        status: "Active",
      })
        .populate("supplier", "name")
        .select("contractId endDate status supplier");

      res.json({
        summary: {
          lowStockCount: lowStockProducts.length,
          delayedOrdersCount: delayedOrders.length,
          expiringContractsCount: expiringContracts.length,
        },
        details: {
          lowStockProducts,
          delayedOrders,
          expiringContracts,
        },
        timestamp: new Date(),
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
);

// Get stock monitoring dashboard data
router.get("/dashboard", verifyToken, allowRoles("admin"), async (req, res) => {
  try {
    const products = await Product.find().select(
      "name stock reorderLevel warehouse",
    );

    const alertStats = {
      total: products.length,
      lowStock: products.filter((p) => p.stock < p.reorderLevel).length,
      criticalStock: products.filter((p) => p.stock < p.reorderLevel * 0.5)
        .length,
      healthy: products.filter((p) => p.stock >= p.reorderLevel).length,
    };

    const productsNearThreshold = products
      .filter((p) => p.stock < p.reorderLevel)
      .sort((a, b) => {
        const ratioA = a.stock / a.reorderLevel;
        const ratioB = b.stock / b.reorderLevel;
        return ratioA - ratioB;
      })
      .slice(0, 10);

    res.json({
      stats: alertStats,
      criticalProducts: productsNearThreshold,
      timestamp: new Date(),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
