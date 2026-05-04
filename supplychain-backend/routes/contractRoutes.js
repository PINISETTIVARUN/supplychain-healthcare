const express = require("express");
const Contract = require("../models/Contract");
const Supplier = require("../models/Supplier");
const Product = require("../models/Product");

const router = express.Router();

// GET all contracts
router.get("/", async (req, res) => {
  try {
    const contracts = await Contract.find()
      .populate("supplier", "name supplierId")
      .populate("material", "name materialCode")
      .sort({ createdAt: -1 });
    res.json(contracts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET contracts by supplier
router.get("/supplier/:supplierId", async (req, res) => {
  try {
    const contracts = await Contract.find({ supplier: req.params.supplierId })
      .populate("supplier", "name")
      .populate("material", "name materialCode");
    res.json(contracts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET single contract
router.get("/:contractId", async (req, res) => {
  try {
    const contract = await Contract.findById(req.params.contractId)
      .populate("supplier")
      .populate("material");
    if (!contract) return res.status(404).json({ error: "Contract not found" });
    res.json(contract);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// CREATE new contract
router.post("/", async (req, res) => {
  try {
    const {
      contractId,
      supplier,
      material,
      startDate,
      endDate,
      unitPrice,
      minimumOrderQuantity,
      deliveryLeadDays,
      paymentTerms,
      certifications,
    } = req.body;

    // Validate supplier and material exist
    const supplierDoc = await Supplier.findById(supplier);
    const materialDoc = await Product.findById(material);

    if (!supplierDoc || !materialDoc) {
      return res.status(400).json({ error: "Invalid supplier or material ID" });
    }

    const contract = new Contract({
      contractId,
      supplier,
      material,
      startDate,
      endDate,
      unitPrice,
      minimumOrderQuantity,
      deliveryLeadDays,
      paymentTerms,
      certifications,
      status: "Active",
    });

    await contract.save();
    res.status(201).json(contract);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE contract
router.put("/:contractId", async (req, res) => {
  try {
    const contract = await Contract.findByIdAndUpdate(
      req.params.contractId,
      req.body,
      { new: true },
    );
    if (!contract) return res.status(404).json({ error: "Contract not found" });
    res.json(contract);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE contract
router.delete("/:contractId", async (req, res) => {
  try {
    const contract = await Contract.findByIdAndDelete(req.params.contractId);
    if (!contract) return res.status(404).json({ error: "Contract not found" });
    res.json({ message: "Contract deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Check expiring contracts and send alerts
router.post("/alerts/check-expiring", async (req, res) => {
  try {
    const today = new Date();
    const thirtyDaysFromNow = new Date(
      today.getTime() + 30 * 24 * 60 * 60 * 1000,
    );

    const expiringContracts = await Contract.find({
      endDate: { $gte: today, $lte: thirtyDaysFromNow },
      status: "Active",
    }).populate("supplier");

    let alertsSent = 0;
    for (const contract of expiringContracts) {
      const daysUntilExpiry = Math.ceil(
        (contract.endDate - today) / (1000 * 60 * 60 * 24),
      );
      console.log(
        `Contract ${contract.contractId} expires in ${daysUntilExpiry} days`,
      );
      alertsSent++;
    }

    res.json({
      message: `Checked ${expiringContracts.length} contracts, ${alertsSent} alerts sent`,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
