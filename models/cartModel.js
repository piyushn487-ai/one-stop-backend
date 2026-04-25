const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({
    userEmail: {
        type: String,
        required: true
    },
    productId: {
        type: String,
        required: true
    },
    name: String,
    brand: String,
    category: String,
    price: Number,
    oldPrice: Number,
    img: String,
    rating: Number,
    review: Number,
    quantity: {
        type: Number,
        default: 1
    }
}, { timestamps: true });

module.exports = mongoose.model("Cart", cartSchema);