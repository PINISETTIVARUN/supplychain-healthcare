const express = require("express");
const {
  getInventory,
  addProduct,
} = require("../controllers/productController");
const { verifyToken, allowRoles } = require("../middleware/auth");

const router = express.Router();

router.get("/", verifyToken, getInventory);
router.post("/", verifyToken, allowRoles("admin", "manager"), addProduct);

module.exports = router;
