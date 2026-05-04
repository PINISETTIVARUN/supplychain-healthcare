const Product = require("../models/Product");
const Order = require("../models/Order");
const Contract = require("../models/Contract");

class MonitoringService {
  // Check all products for low stock
  static async checkLowStockLevels() {
    try {
      const products = await Product.find();
      let alertsTriggered = 0;

      for (const product of products) {
        if (product.stock < product.reorderLevel) {
          console.log(`Low stock alert for ${product.name}`);
          alertsTriggered++;
        }
      }

      console.log(
        `Stock check completed. ${alertsTriggered} alerts triggered.`,
      );
      return { checked: products.length, alerts: alertsTriggered };
    } catch (error) {
      console.error("Error checking stock levels:", error);
      return { error: error.message };
    }
  }

  // Check for delayed orders
  static async checkDelayedOrders() {
    try {
      const orders = await Order.find({
        status: { $in: ["Placed", "In Transit"] },
      });

      let alertsTriggered = 0;
      const today = new Date();

      for (const order of orders) {
        const ageInDays = Math.floor(
          (today - order.createdAt) / (1000 * 60 * 60 * 24),
        );

        // Alert if order is older than 7 days
        if (ageInDays > 7 && !order.delayAlertSent) {
          console.log(`Delayed order alert for ${order.orderId}`);
          await Order.findByIdAndUpdate(order._id, { delayAlertSent: true });
          alertsTriggered++;
        }
      }

      console.log(
        `Delayed order check completed. ${alertsTriggered} alerts triggered.`,
      );
      return { checked: orders.length, alerts: alertsTriggered };
    } catch (error) {
      console.error("Error checking delayed orders:", error);
      return { error: error.message };
    }
  }

  // Check for expiring contracts
  static async checkExpiringContracts() {
    try {
      const today = new Date();
      const thirtyDaysFromNow = new Date(
        today.getTime() + 30 * 24 * 60 * 60 * 1000,
      );

      const expiringContracts = await Contract.find({
        endDate: { $gte: today, $lte: thirtyDaysFromNow },
        status: "Active",
      }).populate("supplier");

      let alertsTriggered = 0;

      for (const contract of expiringContracts) {
        const daysUntilExpiry = Math.ceil(
          (contract.endDate - today) / (1000 * 60 * 60 * 24),
        );
        if (!contract.expirationAlertSent) {
          console.log(`Contract expiration alert for ${contract.contractId}`);
          await Contract.findByIdAndUpdate(contract._id, {
            expirationAlertSent: true,
          });
          alertsTriggered++;
        }
      }

      console.log(
        `Contract expiration check completed. ${alertsTriggered} alerts triggered.`,
      );
      return { checked: expiringContracts.length, alerts: alertsTriggered };
    } catch (error) {
      console.error("Error checking expiring contracts:", error);
      return { error: error.message };
    }
  }

  // Run all monitoring checks
  static async runAllChecks() {
    console.log("🔍 Running all monitoring checks...");
    const results = {
      timestamp: new Date(),
      stockCheck: await this.checkLowStockLevels(),
      delayedOrderCheck: await this.checkDelayedOrders(),
      contractCheck: await this.checkExpiringContracts(),
    };
    console.log("✅ All monitoring checks completed");
    return results;
  }
}

module.exports = MonitoringService;
