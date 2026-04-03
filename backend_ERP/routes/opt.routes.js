import express from "express";
import {
    sendOtpController,
    verifyOtpController,
    resetPasswordController,
} from "../controllers/otp.js";

const router = express.Router();

// 🔹 OTP Routes
router.post("/send-otp", sendOtpController);
router.post("/verify-otp", verifyOtpController);
router.post("/reset-password", resetPasswordController);

export default router;
