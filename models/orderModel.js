const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
    userEmail: { type: String, required: true },
    name: String,
    address: String,
    phone: String,
    items: Array,
    total: Number,
    status: { type: String, default: "Placed Successfully" }
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);