import express from "express";
import { signup, login } from "./auth.controllers.js";
import { validateSignup } from "./middleware/validate.middleware.js";
import { protect } from "./middleware/auth.middleware.js";
const router = express.Router();


router.post("/login", login);
router.post("/signup", validateSignup, signup);
// In auth.routes.js
router.get("/", protect, (req, res) => {
  res.json({ message: "Welcome to Hans Studio Coding Notes", user: req.user });
});




export default router;

