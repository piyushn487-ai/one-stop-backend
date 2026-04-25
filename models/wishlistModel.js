const mongoose = require("mongoose");

const wishlistSchema = new mongoose.Schema({
    userEmail: {
        type: String,
        required: true
    },
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model("Wishlist", wishlistSchema);