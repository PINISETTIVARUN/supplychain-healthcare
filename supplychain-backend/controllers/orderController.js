const Order = require("../models/Order");
const Product = require("../models/Product");

exports.getOrders = async (req, res) => {
  const data = await Order.find().sort({ createdAt: -1 });
  res.json(data);
};

exports.createOrder = async (req, res) => {
  const { product, quantity } = req.body;

  try {
    const order = await Order.create({
      orderId: "HC-" + Date.now(),
      product,
      quantity,
      status: "Placed",
    });

    // Update product stock and check for low stock alert
    const updatedProduct = await Product.findOneAndUpdate(
      { name: product },
      { $inc: { stock: -quantity } },
      { new: true },
    );

    // Check if stock is below reorder level
    if (updatedProduct && updatedProduct.stock < updatedProduct.reorderLevel) {
      console.log(`Low stock alert for ${product}`);
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateOrderStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const order = await Order.findByIdAndUpdate(id, { status }, { new: true });
  res.json(order);
};
