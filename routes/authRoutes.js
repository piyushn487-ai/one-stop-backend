const express = require("express");
const { registerUser, loginUser } = require("../controllers/authController");

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

module.exports = router;

// Additional route for getting user info
const { protect } = require("../middleware/authMiddleware");
const { getMe } = require("../controllers/authController");

router.get("/me", protect, getMe);