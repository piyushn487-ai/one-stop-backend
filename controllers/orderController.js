const Order = require("../models/orderModel");

// CREATE ORDER
const createOrder = async (req, res) => {
  try {
    const { items, total, name, address, phone, userEmail } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const order = await Order.create({
      userEmail,
      items,
      total,
      name,
      address,
      phone
    });

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ORDERS BY EMAIL
const getMyOrders = async (req, res) => {
  try {
    const { userEmail } = req.params;

    const orders = await Order.find({ userEmail }).sort({ createdAt: -1 });

    res.json({
      success: true,
      orders
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createOrder,
  getMyOrders
};