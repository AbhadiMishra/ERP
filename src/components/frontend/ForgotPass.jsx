import { useState } from "react";
import {
    Box,
    Button,
    TextField,
    Typography,
    Stack,
    IconButton,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function ForgotPassword() {
    const navigate = useNavigate();

    const [step, setStep] = useState(1); // 🔥 controls flow

    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [token, setToken] = useState("");

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleBack = () => navigate(-1);

    /* ---------------- STEP 1: SEND OTP ---------------- */
    const handleSendOtp = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");

            const res = await axios.post(
                "http://localhost:3000/api/password/send-otp",
                { email },
            );

            setMessage(res.data.message);
            setStep(2); // 👉 move to OTP step
        } catch (err) {
            setError(err.response?.data?.message || "Failed to send OTP");
        } finally {
            setLoading(false);
        }
    };

    /* ---------------- STEP 2: VERIFY OTP ---------------- */
    const handleVerifyOtp = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");

            const res = await axios.post(
                "http://localhost:3000/api/password/verify-otp",
                { email, otp },
            );

            setToken(res.data.token); // 🔥 store token
            setMessage("OTP verified");
            setStep(3); // 👉 move to reset step
        } catch (err) {
            setError(err.response?.data?.message || "Invalid OTP");
        } finally {
            setLoading(false);
        }
    };

    /* ---------------- STEP 3: RESET PASSWORD ---------------- */
    const handleResetPassword = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");

            const res = await axios.post("/api/password/send-otp", {
                token,
                newPassword,
            });

            setMessage(res.data.message);

            // optional: redirect to login
            setTimeout(() => navigate("/login"), 1500);
        } catch (err) {
            setError(err.response?.data?.message || "Reset failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box sx={{ width: "100%", maxWidth: 420, mx: "auto", mt: 4 }}>
            <IconButton onClick={handleBack} sx={{ mb: 2 }}>
                <ArrowBackIcon />
            </IconButton>

            <Typography variant='h5' fontWeight={700}>
                Forgot Password
            </Typography>

            <Typography variant='body2' mb={2}>
                {step === 1 && "Enter your email"}
                {step === 2 && "Enter OTP sent to email"}
                {step === 3 && "Enter new password"}
            </Typography>

            <Box
                component='form'
                onSubmit={
                    step === 1
                        ? handleSendOtp
                        : step === 2
                          ? handleVerifyOtp
                          : handleResetPassword
                }>
                <Stack spacing={2}>
                    {/* STEP 1 */}
                    {step === 1 && (
                        <TextField
                            label='Email'
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            fullWidth
                        />
                    )}

                    {/* STEP 2 */}
                    {step === 2 && (
                        <TextField
                            label='OTP'
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                            fullWidth
                        />
                    )}

                    {/* STEP 3 */}
                    {step === 3 && (
                        <TextField
                            label='New Password'
                            type='password'
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            fullWidth
                        />
                    )}

                    {error && <Typography color='error'>{error}</Typography>}

                    {message && (
                        <Typography color='success.main'>{message}</Typography>
                    )}

                    <Button type='submit' variant='contained'>
                        {loading
                            ? "Please wait..."
                            : step === 1
                              ? "Send OTP"
                              : step === 2
                                ? "Verify OTP"
                                : "Reset Password"}
                    </Button>
                </Stack>
            </Box>
        </Box>
    );
}
