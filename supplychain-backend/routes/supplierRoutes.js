const express = require("express");
const {
  getSuppliers,
  addSupplier,
} = require("../controllers/supplierController");

const router = express.Router();

router.get("/", getSuppliers);
router.post("/", addSupplier);

module.exports = router;
