const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    materialCode: {
      type: String,
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: ["Medical Devices", "Pharmaceuticals", "Consumables", "Equipment"],
    },
    warehouse: String,
    stock: {
      type: Number,
      default: 0,
    },
    reorderLevel: {
      type: Number,
      required: true,
    },
    maxStock: {
      type: Number,
    },
    unit: {
      type: String,
      default: "pieces",
    },
    unitCost: Number,
    supplierId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Supplier",
    },
    usageHistory: {
      type: [Number],
      default: [12, 15, 14, 18, 20, 22, 19],
    },
    expiryDate: Date,
    batchNumber: String,
  },
  { timestamps: true },
);

module.exports = mongoose.model("Product", productSchema);
