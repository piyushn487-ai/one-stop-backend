const express = require("express");
const router = express.Router();
const {
    addToCart,
    getCart,
    removeFromCart,
    clearCart,
    updateQuantity
} = require("../controllers/cartController");

router.post("/add", addToCart);
router.get("/:userEmail", getCart);
router.post("/remove", removeFromCart);
router.post("/clear", clearCart);
router.post("/update", updateQuantity);

module.exports = router;