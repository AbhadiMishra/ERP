import { Otp } from "../models/otp.model.js";
import User from "../models/user.model.js";
import crypto from "crypto";
import nodemailer from "nodemailer";
import jwt from "jsonwebtoken";

// 🔹 SEND OTP
// services/otp.service.js

export const sendOtp = async (email) => {
    console.log("Service email:", email);

    const user = await User.findOne({ email });
    if (!user) {
        throw new Error("User not found");
    }

    const rawOtp = Math.floor(100000 + Math.random() * 900000).toString();

    const hashedOtp = crypto.createHash("sha256").update(rawOtp).digest("hex");

    await Otp.deleteMany({ email });

    await Otp.create({
        email,
        otp: hashedOtp,
        expiresAt: new Date(Date.now() + 5 * 60 * 1000),
    });

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: { user: process.env.EMAIL, pass: process.env.EMAIL_PASS },
    });

    await transporter.sendMail({
        to: email,
        subject: "OTP for Password Reset",
        text: `Your OTP is ${rawOtp}`,
    });

    return { message: "OTP sent" };
};

// 🔹 VERIFY OTP

export const verifyOtp = async (email, otp) => {
    const record = await Otp.findOne({ email });

    if (!record) {
        throw new Error("OTP expired or not found");
    }

    const hashedOtp = crypto.createHash("sha256").update(otp).digest("hex");

    if (record.otp !== hashedOtp) {
        throw new Error("Invalid OTP");
    }

    const token = jwt.sign({ email }, process.env.JWT_SECRET, {
        expiresIn: "10m",
    });

    await Otp.deleteMany({ email });

    return { message: "OTP verified", token };
};

// 🔹 RESET PASSWORD
export const resetPassword = async (req, res) => {
    const { token, newPassword } = req.body;

    let decoded;

    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
        return res.status(401).json({ message: "Invalid or expired token" });
    }

    const user = await User.findOne({ email: decoded.email }).select(
        "+password",
    );

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    user.password = newPassword; // ⚠️ pre-save hook will hash
    await user.save();

    res.json({ message: "Password reset successful" });
};
