const Supplier = require("../models/Supplier");

exports.getSuppliers = async (req, res) => {
  try {
    const data = await Supplier.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.addSupplier = async (req, res) => {
  try {
    const supplier = await Supplier.create(req.body);
    res.json(supplier);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
