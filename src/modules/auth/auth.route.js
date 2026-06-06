import express from "express";
import {
  changePassword,
  googleCallback,
  login,
  loginWithGoogle,
  register,
  verifyOtp,
} from "./auth.controller.js";
import { authMiddleware } from "../../middleware/authMiddleware.js";

const router = express.Router();


router.post("/register", register);
router.post("/login", login);
router.post("/verify-otp",verifyOtp)
// router.post("/google", getGoogleAuthURL);
router.post("/google", loginWithGoogle);
router.get("/google/callback", googleCallback);
router.put("/change-password", authMiddleware, changePassword);


export default router;

