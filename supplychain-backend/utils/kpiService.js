const Product = require("../models/Product");
const Order = require("../models/Order");

exports.getKpis = async () => {
  const products = await Product.find();
  const orders = await Order.find();

  const lowStock = products.filter((p) => p.stock < p.reorderLevel).length;

  const delayedOrders = orders.filter((o) => o.status === "Delayed").length;

  return {
    totalProducts: products.length,
    lowStock,
    totalOrders: orders.length,
    delayedOrders,
  };
};
