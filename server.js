const orderRoutes = require("./routes/orderRoutes");
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const wishlistRoutes = require("./routes/wishlistRoutes");
const cartRoutes = require("./routes/cartRoutes");
const buyHistoryRoutes = require("./routes/buyHistoryRoutes");
dotenv.config();
connectDB();

const app = express();


app.use(cors({
 origin: [
  "http://localhost:5500",
  "http://localhost:5501",
  "http://127.0.0.1:5500",
  "http://127.0.0.1:5501"
],
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("One Stop backend is running 🚀");
});
app.get("/test-products", (req, res) => {
  res.json({
    message: "Test products route working",
    mountedRoutes: [
      "/api/auth",
      "/api/orders",
      "/api/products",
      "/api/wishlist",
      "/api/cart",
      "/api/buy-history"
    ]
  });
}); 
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/products", productRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/buy-history", buyHistoryRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});