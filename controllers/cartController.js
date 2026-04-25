const Cart = require("../models/cartModel");

// ADD TO CART
exports.addToCart = async (req, res) => {
    try {
        const { userEmail, productId } = req.body;

        const exists = await Cart.findOne({ userEmail, productId });

        if (exists) {
            exists.quantity += 1;
            await exists.save();

            return res.json({ success: true, message: "Quantity updated" });
        }

        const item = await Cart.create(req.body);

        res.json({ success: true, item });

    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// GET CART
exports.getCart = async (req, res) => {
    try {
        const items = await Cart.find({ userEmail: req.params.userEmail });
        res.json({ success: true, items });
    } catch (err) {
        res.status(500).json({ success: false });
    }
};

// REMOVE ITEM
exports.removeFromCart = async (req, res) => {
    try {
        const { userEmail, productId } = req.body;

        await Cart.deleteOne({ userEmail, productId });

        res.json({ success: true, message: "Removed" });

    } catch (err) {
        res.status(500).json({ success: false });
    }
};