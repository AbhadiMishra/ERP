import { useState } from "react";
import {
    Box,
    Button,
    TextField,
    Typography,
    Radio,
    RadioGroup,
    FormControlLabel,
    FormControl,
    FormLabel,
    Stack,
} from "@mui/material";
import { toast } from "react-toastify";
import { adminAPI } from "../../api_gateway/api";

export default function NewUser() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        role: "employee", // default
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!form.name || !form.email || !form.password) {
            toast.error("All fields are required", { toastId: "fieldEmpty" });
            return;
        }

        try {
            setLoading(true);

            const res = await adminAPI.createUser({
                name: form.name,
                email: form.email,
                password: form.password,
                role: form.role,
            });

            console.log(res);
            if (!res.id) throw new Error(res.message);

            toast.success("Account created successfully", {
                toastId: "AccountCreated",
            });

            setForm({ name: "", email: "", password: "", role: "employee" });
        } catch (err) {
            toast.error(err.message || "Signup failed", { toastId: "Error" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box sx={{ width: "100%", maxWidth: 420, mx: "auto" }}>
            <Typography variant='h5' fontWeight={600} mb={3}>
                Create Account
            </Typography>

            <Box component='form' onSubmit={handleSubmit} noValidate>
                <Stack spacing={2}>
                    {/* NAME */}
                    <TextField
                        label='Name'
                        name='name'
                        value={form.name}
                        onChange={handleChange}
                        fullWidth
                    />

                    {/* EMAIL */}
                    <TextField
                        label='Email'
                        type='email'
                        name='email'
                        value={form.email}
                        onChange={handleChange}
                        fullWidth
                    />

                    {/* PASSWORD */}
                    <TextField
                        label='Password'
                        type='password'
                        name='password'
                        value={form.password}
                        onChange={handleChange}
                        fullWidth
                    />

                    {/* ROLE SELECTION */}
                    <FormControl>
                        <FormLabel>Is Admin?</FormLabel>
                        <RadioGroup
                            row
                            name='role'
                            value={form.role}
                            onChange={(e) =>
                                setForm((prev) => ({
                                    ...prev,
                                    role:
                                        e.target.value === "admin"
                                            ? "admin"
                                            : "employee",
                                }))
                            }>
                            <FormControlLabel
                                value='employee'
                                control={<Radio />}
                                label='No'
                            />
                            <FormControlLabel
                                value='admin'
                                control={<Radio />}
                                label='Yes'
                            />
                        </RadioGroup>
                    </FormControl>

                    {/* SUBMIT */}
                    <Button
                        type='submit'
                        variant='contained'
                        size='large'
                        disabled={loading}>
                        {loading ? "Creating..." : "Sign Up"}
                    </Button>
                </Stack>
            </Box>
        </Box>
    );
}
