import * as otpService from "../services/forgotpassword.js";

// 🔹 SEND OTP

export const sendOtpController = async (req, res) => {
    try {
        const { email } = req.body;

        const result = await otpService.sendOtp(email);

        res.status(200).json(result);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// 🔹 VERIFY OTP
export const verifyOtpController = async (req, res) => {
    try {
        const { email, otp } = req.body;

        const result = await otpService.verifyOtp(email, otp);

        res.status(200).json(result);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
// 🔹 RESET PASSWORD
export const resetPasswordController = async (req, res) => {
    try {
        const result = await otpService.resetPassword(
            req.body.token,
            req.body.newPassword,
        );
        res.status(200).json(result);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
