import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import Product from "../models/Product.js";
import User from "../models/User.js";
dotenv.config();
await mongoose.connect(process.env.MONGODB_URI);
const email = "admin@toodlestore.dev";
if (!await User.findOne({ email })) {
  await User.create({ name: "Store Admin", email, password: await bcrypt.hash("Admin123!", 12), role: "admin" });
  console.log("Demo admin created:", email);
} else console.log("Demo admin already exists.");
if (await Product.countDocuments() === 0) {
  await Product.insertMany([
    { name: "Everyday Tote", category: "Accessories", price: 699, stock: 18, description: "A roomy everyday carry-all.", image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=900" },
    { name: "Soft Knit Sweater", category: "Clothing", price: 1299, stock: 12, description: "A cosy layer for slower days.", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=900" },
    { name: "Minimal Desk Lamp", category: "Home", price: 999, stock: 9, description: "A warm glow for your workspace.", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900" },
    { name: "Daily Journal", category: "Stationery", price: 349, stock: 25, description: "Room for plans, thoughts and lists.", image: "https://images.unsplash.com/photo-1517842645767-c639042777db?w=900" },
    { name: "Classic Sneakers", category: "Footwear", price: 1899, stock: 7, description: "An easy everyday pair.", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900" },
    { name: "Ceramic Mug", category: "Home", price: 449, stock: 20, description: "Your new favourite tea or coffee mug.", image: "https://images.unsplash.com/photo-1514228742587-6b1558f?w=900" }
  ]);
  console.log("Sample products added.");
}
await mongoose.disconnect();
