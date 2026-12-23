import { Router } from "express";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import { protect, adminOnly } from "../middleware/auth.js";
const router = Router();
router.post("/", protect, async (req, res, next) => {
  try {
    const { items, shippingAddress } = req.body;
    if (!Array.isArray(items) || !items.length || !shippingAddress?.trim())
      return res.status(400).json({ message: "Cart and shipping address are required." });
    const orderItems = [];
    let total = 0;
    for (const entry of items) {
      const quantity = Number(entry.quantity);
      if (!Number.isInteger(quantity) || quantity < 1) return res.status(400).json({ message: "Invalid quantity." });
      const product = await Product.findById(entry.productId);
      if (!product || product.stock < quantity) return res.status(400).json({ message: `Not enough stock for ${product?.name || "a product"}.` });
      product.stock -= quantity;
      await product.save();
      orderItems.push({ product: product._id, name: product.name, price: product.price, quantity });
      total += product.price * quantity;
    }
    const order = await Order.create({ user: req.user.id, items: orderItems, total, shippingAddress });
    res.status(201).json(order);
  } catch (e) { next(e); }
});
router.get("/my", protect, async (req, res, next) => {
  try { res.json(await Order.find({ user: req.user.id }).sort({ createdAt: -1 })); }
  catch (e) { next(e); }
});
router.get("/", protect, adminOnly, async (_req, res, next) => {
  try { res.json(await Order.find().populate("user", "name email").sort({ createdAt: -1 })); }
  catch (e) { next(e); }
});
router.patch("/:id/status", protect, adminOnly, async (req, res, next) => {
  try {
    const allowed = ["Placed", "Processing", "Shipped", "Delivered", "Cancelled"];
    if (!allowed.includes(req.body.status)) return res.status(400).json({ message: "Invalid order status." });
    const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!order) return res.status(404).json({ message: "Order not found." });
    res.json(order);
  } catch (e) { next(e); }
});
export default router;
