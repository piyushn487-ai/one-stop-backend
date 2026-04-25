const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product");
const connectDB = require("./config/db");

dotenv.config();

connectDB();

const products = [
{
  name: "Samsung Galaxy S22",
  brand: "Samsung",
  category: "mobile",
  price: 55000,
  oldPrice: 60000,
  img: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=900&q=80",
  rating: 4.5,
  tag: "Trending",
  productUrl: "https://www.flipkart.com",
  buyUrl: "https://www.flipkart.com"
},
{
  name: "Zara Men Hoodie",
  brand: "Zara",
  category: "men",
  price: 2300,
  oldPrice: 3000,
  img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80",
  rating: 4.2,
  tag: "Fashion",
  productUrl: "https://www.myntra.com",
  buyUrl: "https://www.myntra.com"
},
{
  name: "Nike Shoes",
  brand: "Nike",
  category: "men",
  price: 4000,
  oldPrice: 5000,
  img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
  rating: 4.6,
  tag: "Hot",
  productUrl: "https://www.myntra.com",
  buyUrl: "https://www.myntra.com"
},
{
  name: "Women Kurti",
  brand: "Meesho",
  category: "women",
  price: 999,
  oldPrice: 1500,
  img: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=900&q=80",
  rating: 4.1,
  tag: "Affordable",
  productUrl: "https://www.meesho.com",
  buyUrl: "https://www.meesho.com"
},
{
  name: "Smart Watch",
  brand: "Boat",
  category: "electronics",
  price: 1999,
  oldPrice: 2999,
  img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
  rating: 4.3,
  tag: "Trending",
  productUrl: "https://www.amazon.in",
  buyUrl: "https://www.amazon.in"
},
{
  name: "iPhone 14",
  brand: "Apple",
  category: "mobile",
  price: 70000,
  oldPrice: 75000,
  img: "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?auto=format&fit=crop&w=900&q=80",
  rating: 4.8,
  tag: "Best Seller",
  productUrl: "https://www.amazon.in",
  buyUrl: "https://www.amazon.in"
}
];

const seedProducts = async () => {
  try {
    await Product.deleteMany(); // purane delete
    await Product.insertMany(products);

    console.log(" Products seeded successfully");
    process.exit();
  } catch (error) {
    console.error(" Seed error:", error);
    process.exit(1);
  }
};

seedProducts();