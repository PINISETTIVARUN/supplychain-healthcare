require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const supplierRoutes = require("./routes/supplierRoutes");
const reportRoutes = require("./routes/reportRoutes");
const forecastRoutes = require("./routes/forecastRoutes");
const contractRoutes = require("./routes/contractRoutes");
const authRoutes = require("./routes/authRoutes");
const feedbackRoutes = require("./routes/feedbackRoutes");
const monitoringRoutes = require("./routes/monitoringRoutes");

const { getKpis } = require("./utils/kpiService");
const MonitoringService = require("./utils/monitoringService");

const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Mongo Connected"))
  .catch((e) => console.error(e));

app.use("/api/inventory", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/suppliers", supplierRoutes);
app.use("/api/report", reportRoutes);
app.use("/api/forecast", forecastRoutes);
app.use("/api/contracts", contractRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use("/api/monitoring", monitoringRoutes);

// Run monitoring checks every 6 hours
setInterval(
  () => {
    MonitoringService.runAllChecks();
  },
  6 * 60 * 60 * 1000,
);

// KPI
app.get("/api/kpis", async (req, res) => {
  const data = await getKpis();
  res.json(data);
});

// Alerts
app.get("/api/alerts", async (req, res) => {
  const Product = require("./models/Product");
  const Order = require("./models/Order");

  const products = await Product.find();
  const orders = await Order.find();

  const alerts = [];

  products.forEach((p) => {
    if (p.stock < p.reorderLevel) {
      alerts.push(`Low stock risk for ${p.name} at ${p.warehouse}`);
    }
  });

  orders.forEach((o) => {
    if (o.status === "Delayed") {
      alerts.push(`Delivery delay detected for Order ${o.orderId}`);
    }
  });

  res.json(alerts);
});

// Debug
app.get("/test", (req, res) => {
  res.send("Backend working");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Server running on", PORT));
