const mongoose = require("mongoose");

const contractSchema = new mongoose.Schema(
  {
    contractId: {
      type: String,
      required: true,
      unique: true,
    },
    supplier: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Supplier",
      required: true,
    },
    material: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    unitPrice: {
      type: Number,
      required: true,
    },
    minimumOrderQuantity: {
      type: Number,
      default: 1,
    },
    deliveryLeadDays: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ["Active", "Expired", "Pending", "Terminated"],
      default: "Active",
    },
    paymentTerms: String,
    certifications: [String], // ISO, FDA, etc.
    notes: String,
    expirationAlertSent: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Contract", contractSchema);
