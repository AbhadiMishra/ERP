import mongoose from "mongoose";

const otpSchema = new mongoose.Schema(
    {
        email: { type: String, required: true, index: true },
        otp: { type: String, required: true },
        expiresAt: {
            type: Date,
            required: true,
            index: { expires: 0 }, // 🔥 auto delete when expired
        },
    },
    { timestamps: true },
);

export const Otp = mongoose.model("Otp", otpSchema);
