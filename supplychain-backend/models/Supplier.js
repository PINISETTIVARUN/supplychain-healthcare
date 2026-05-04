const mongoose = require("mongoose");

const supplierSchema = new mongoose.Schema(
  {
    supplierId: {
      type: String,
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: true,
    },
    contactPerson: String,
    email: String,
    phone: String,
    address: String,
    city: String,
    country: String,
    certifications: [String], // ISO, FDA, CE, etc.
    onTimeRate: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    delayRate: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    qualityScore: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    riskLevel: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Medium",
    },
    totalOrders: {
      type: Number,
      default: 0,
    },
    successfulDeliveries: {
      type: Number,
      default: 0,
    },
    averageLeadTime: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ["Active", "Inactive", "Suspended"],
      default: "Active",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Supplier", supplierSchema);
