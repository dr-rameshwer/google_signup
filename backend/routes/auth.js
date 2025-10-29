import express from "express";
import jwt from "jsonwebtoken";
import passport from "passport";

const router = express.Router();

// /test is for testing of the server and route connection
router.get("/test", (req, res) => {
  res.send("Auth route connected");
});

// Step 1: Redirect to Google login
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

// Step 2: Google sends callback
router.get(
  "/google/callback",
  passport.authenticate("google", { session: false }),
  (req, res) => {
    const token = jwt.sign(
      { id: req.user._id, email: req.user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // Redirect to frontend with JWT token
    res.redirect(`${process.env.FRONTEND_URL}/success.html?token=${token}`);
  }
);

export default router;
