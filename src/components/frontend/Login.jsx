import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Button, TextField, Typography, Stack } from "@mui/material";
import { toast } from "react-toastify";
import { authAPI } from "../api";
import { login, logout } from "../reduxStore/authSlice";
import { useDispatch, useSelector } from "react-redux";
import { validate } from "./Validators.js";

export default function Login() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const isAuth = useSelector((state) => state.auth.isAuthenticated);

    const [form, setForm] = useState({ email: "", password: "" });
    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState("");
    const [loading, setLoading] = useState(false);

    /* ---------------- HANDLERS ---------------- */

    const handleChange = (e) => {
        const { name, value } = e.target; // Fixed: was using name before defining it
        setErrors((prev) => ({ ...prev, [name]: null }));
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const validationErrors = validate(form);
        setErrors(validationErrors);
        if (Object.keys(validationErrors).length !== 0) return;

        try {
            setLoading(true);
            setServerError("");

            // Note: Assuming authAPI is an axios instance with a baseURL
            const response = await authAPI.post(`/api/login`, {
                email: form.email,
                password: form.password,
            });

            // If using your authSlice, we pass the user and role from the response
            dispatch(
                login({
                    user: response.data.user,
                    role: response.data.user?.role, // Added role mapping
                }),
            );

            toast.success("Welcome back!");
            navigate("/dashboard");
        } catch (err) {
            // Updated error handling to safely access nested properties
            const message =
                err.response?.data?.message || err.message || "Login failed";
            setServerError(message);
            toast.error(message);
        } finally {
            setLoading(false);
        }
    };

    // Redirect if already logged in, rather than logging them out automatically
    useEffect(() => {
        if (isAuth) {
            navigate("/dashboard");
        }
    }, [isAuth, navigate]);

    /* ---------------- UI ---------------- */

    return (
        <Box sx={{ width: "100%", maxWidth: 420 }}>
            <Typography variant='h4' fontWeight={700} mb={1}>
                my<span style={{ color: "#1976d2" }}>M</span>school
            </Typography>

            <Typography variant='h6'>Sign in to Edunext ERP</Typography>
            <Typography variant='body2' color='text.secondary' mb={3}>
                Enter your Admin credentials to continue
            </Typography>

            <Box component='form' onSubmit={handleSubmit} noValidate>
                <Stack spacing={2}>
                    <TextField
                        label='Email ID'
                        name='email'
                        value={form.email}
                        onChange={handleChange}
                        error={!!errors.email}
                        helperText={errors.email}
                        fullWidth
                    />

                    <TextField
                        label='Password'
                        type='password'
                        name='password'
                        value={form.password}
                        onChange={handleChange}
                        error={!!errors.password}
                        helperText={errors.password}
                        fullWidth
                    />

                    {serverError && (
                        <Typography color='error' variant='body2'>
                            {serverError}
                        </Typography>
                    )}

                    <Button
                        variant='text'
                        size='small'
                        sx={{ alignSelf: "flex-start" }}
                        onClick={() => navigate("/forgot")}>
                        Forgot Password?
                    </Button>

                    <Button
                        type='submit'
                        variant='contained'
                        size='large'
                        disabled={loading}>
                        {loading ? "Signing in..." : "Sign in"}
                    </Button>
                </Stack>
            </Box>
        </Box>
    );
}
