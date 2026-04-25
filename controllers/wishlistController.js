const Wishlist = require("../models/wishlistModel");

// ADD to wishlist
exports.addToWishlist = async (req, res) => {
    try {
        const userEmail = req.user.email;
        const { productId } = req.body;

        const exists = await Wishlist.findOne({ userEmail, productId });

        if (exists) {
            return res.json({ success: false, message: "Already in wishlist" });
        }

        const item = await Wishlist.create({ userEmail, productId });

        res.json({ success: true, item });

    } catch (error) {
        res.status(500).json({ success: false, message: "Error adding wishlist" });
    }
};

// GET logged-in user wishlist
exports.getWishlist = async (req, res) => {
    try {
        const userEmail = req.user.email;

        const items = await Wishlist.find({ userEmail }).populate("productId");

        res.json({ success: true, items });

    } catch (error) {
        res.status(500).json({ success: false, message: "Error fetching wishlist" });
    }
};

// REMOVE from wishlist
exports.removeFromWishlist = async (req, res) => {
    try {
        const userEmail = req.user.email;
        const { productId } = req.body;

        await Wishlist.findOneAndDelete({ userEmail, productId });

        res.json({ success: true, message: "Removed from wishlist" });

    } catch (error) {
        res.status(500).json({ success: false, message: "Error removing wishlist" });
    }
};