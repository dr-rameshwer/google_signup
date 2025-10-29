import "./config/passport.js"; //Run this file once to configure passport so that we can use it in routes

import apiRoutes from "./routes/api.js";
import authRoutes from "./routes/auth.js";
import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import passport from "passport";

dotenv.config();
const app = express();

app.use(passport.initialize()); // Initialize passport so that we can use it in routes

// Middlewares
app.use(express.json());
app.use(cors({ origin: process.env.FRONTEND_URL, credentials: true }));

// Routes
app.use("/auth", authRoutes);
app.use("/api", apiRoutes);

app.get("/", (req, res) => res.send("Google OAuth + JWT Server Running"));

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(process.env.PORT, () =>
      console.log(`Server running on http://localhost:${process.env.PORT}`)
    );
  })
  .catch((err) => console.error(" DB Error:", err));
