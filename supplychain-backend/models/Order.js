const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    orderId: String,
    product: String,
    quantity: Number,
    status: {
      type: String,
      enum: ["Placed", "Shipped", "Delivered", "Delayed"],
      default: "Placed",
    },
    delayAlertSent: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Order", orderSchema);
