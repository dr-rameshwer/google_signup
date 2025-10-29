import express from "express";
import jwt from "jsonwebtoken";
import myModel from "../models/myModel.js";

const router = express.Router();

// Middleware to verify JWT
const verifyToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(" ")[1];
    if (!token) return res.status(401).json({ message: "No token provided" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await myModel.findById(decoded.id);
    next();
  } catch (err) {
    res.status(403).json({ message: "Invalid token" });
  }
};

// Protected route example
router.get("/me", verifyToken, (req, res) => {
  res.json({
    id: req.user._id,
    name: req.user.name,
    email: req.user.email,
    avatar: req.user.avatar,
  });
});

export default router;
