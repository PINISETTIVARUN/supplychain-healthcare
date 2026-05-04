const express = require("express");
const {
  getOrders,
  createOrder,
  updateOrderStatus,
} = require("../controllers/orderController");
const { verifyToken, allowRoles } = require("../middleware/auth");

const router = express.Router();

router.get("/", verifyToken, getOrders);
router.post("/", verifyToken, allowRoles("admin", "manager"), createOrder);
router.put(
  "/:id/status",
  verifyToken,
  allowRoles("admin", "manager"),
  updateOrderStatus,
);

module.exports = router;
