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
// CLEAR CART
exports.clearCart = async (req, res) => {
    try {
        const { userEmail } = req.body;

        await Cart.deleteMany({ userEmail });

        res.json({ success: true, message: "Cart cleared" });

    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

// UPDATE QUANTITY
exports.updateQuantity = async (req, res) => {
    try {
        const { userEmail, productId, quantity } = req.body;

        const item = await Cart.findOne({ userEmail, productId });

        if (!item) {
            return res.json({ success: false, message: "Item not found" });
        }

        if (quantity <= 0) {
            await Cart.deleteOne({ userEmail, productId });
            return res.json({ success: true, message: "Item removed" });
        }

        item.quantity = quantity;
        await item.save();

        res.json({ success: true, message: "Quantity updated" });

    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};