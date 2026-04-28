const express = require("express");
const { createOrder, getMyOrders } = require("../controllers/orderController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", createOrder);
router.get("/:userEmail", getMyOrders);

module.exports = router;