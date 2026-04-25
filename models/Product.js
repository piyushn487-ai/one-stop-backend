const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    brand: { type: String },
    category: { type: String, required: true },
    price: { type: Number, required: true },
    oldPrice: { type: Number, default: 0 },
    img: { type: String, default: "" },
    rating: { type: Number, default: 0 },
    review: { type: Number, default: 0 },
    tag: { type: String, default: "Trending" },
    productUrl: { type: String, default: "" },
    buyUrl: { type: String, default: "" },
    description: { type: String, default: "" },
    inStock: { type: Boolean, default: true },
    source: { type: String, default: "manual" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);