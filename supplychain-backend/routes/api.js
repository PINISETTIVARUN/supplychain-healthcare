const router = require("express").Router();
const Product = require("../models/Product");
const Order = require("../models/Order");

/* ================= ADD DATA (POSTMAN) ================= */

router.post("/products", async (req, res) => {
  const product = await Product.create(req.body);
  res.json(product);
});

router.post("/orders", async (req, res) => {
  const order = await Order.create(req.body);
  res.json(order);
});

/* ================= INVENTORY ================= */

router.get("/inventory", async (req, res) => {
  const data = await Product.find();
  res.json(data);
});

/* ================= ORDERS ================= */

router.get("/orders", async (req, res) => {
  const data = await Order.find().sort({ createdAt: -1 });
  res.json(data);
});

/* ================= KPIs ================= */

router.get("/kpis", async (req, res) => {
  const products = await Product.find();
  const orders = await Order.find();

  const lowStock = products.filter((p) => p.stock < p.reorderLevel).length;
  const delayed = orders.filter((o) => o.status === "Delayed").length;
  const delivered = orders.filter((o) => o.status === "Delivered").length;

  res.json({
    totalProducts: products.length,
    lowStock,
    totalOrders: orders.length,
    delayedOrders: delayed,
    deliveredOrders: delivered,
  });
});

/* ================= ALERTS ================= */

router.get("/alerts", async (req, res) => {
  const products = await Product.find();
  const orders = await Order.find();

  let alerts = [];

  products.forEach((p) => {
    if (p.stock < p.reorderLevel)
      alerts.push(`Low stock risk for ${p.name} at ${p.warehouse}`);
  });

  orders.forEach((o) => {
    if (o.status === "Delayed")
      alerts.push(`Delivery delay detected for Order ${o.orderId}`);
  });

  if (alerts.length === 0) alerts.push("No critical risks detected");

  res.json(alerts);
});

/* ================= REAL-TIME SIMULATION ================= */
/* auto change order status every 30 sec */

setInterval(async () => {
  const orders = await Order.find();
  if (orders.length === 0) return;

  const randomOrder = orders[Math.floor(Math.random() * orders.length)];

  if (randomOrder.status === "Placed") randomOrder.status = "Shipped";
  else if (randomOrder.status === "Shipped")
    randomOrder.status = Math.random() > 0.7 ? "Delayed" : "Delivered";

  await randomOrder.save();
  console.log("Auto-updated:", randomOrder.orderId, randomOrder.status);
}, 30000);

module.exports = router;
