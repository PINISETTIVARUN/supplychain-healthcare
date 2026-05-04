const Product = require("../models/Product");

exports.getInventory = async (req, res) => {
  const data = await Product.find();
  res.json(data);
};

exports.addProduct = async (req, res) => {
  const item = await Product.create(req.body);
  res.json(item);
};
