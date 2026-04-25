const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    items: [
      {
        name: String,
        price: Number,
        quantity: Number,
        image: String,
        brand: String
      }
    ],
    total: {
      type: Number,
      required: true
    },
    name: String,
    address: String,
    phone: String,
    status: {
      type: String,
      default: "Placed"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Order", orderSchema);