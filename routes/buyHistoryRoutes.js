const express = require("express");
const router = express.Router();

const {
  saveBuyClick,
  getUserBuyHistory,
} = require("../controllers/buyHistoryController");

router.post("/click", saveBuyClick);
router.get("/:userEmail", getUserBuyHistory);


module.exports = router;