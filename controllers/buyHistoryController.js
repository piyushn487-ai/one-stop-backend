const BuyHistory = require("../models/buyHistoryModel");

exports.saveBuyClick = async (req, res) => {
  try {
    const {
      userEmail,
      productId,
      name,
      brand,
      category,
      price,
      oldPrice,
      img,
      buyUrl,
    } = req.body;

    if (!userEmail || !name || !buyUrl) {
      return res.status(400).json({
        success: false,
        message: "userEmail, product name and buyUrl are required",
      });
    }

    const history = await BuyHistory.create({
      userEmail,
      productId,
      name,
      brand,
      category,
      price,
      oldPrice,
      img,
      buyUrl,
    });

    res.status(201).json({
      success: true,
      message: "Buy click saved",
      history,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error while saving buy history",
      error: error.message,
    });
  }
};

exports.getUserBuyHistory = async (req, res) => {
  try {
    const { userEmail } = req.params;

    const history = await BuyHistory.find({
      userEmail: userEmail.toLowerCase(),
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: history.length,
      history,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error while fetching buy history",
      error: error.message,
    });
  }
};
