import {
    Drawer,
    Box,
    Typography,
    TextField,
    Button,
    Stack,
    MenuItem,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { userAPI } from "../../api_gateway/api.js";

export default function EditDrawer({ open, onClose, employee }) {
    const queryClient = useQueryClient();

    const [form, setForm] = useState({
        id: "",
        experienceYears: "",
        educationLevel: "",
        location: "",
        salary: "",
    });

    const [error, setError] = useState("");

    // 🔹 Prefill when drawer opens
    useEffect(() => {
        if (employee) {
            setForm({
                id: employee._id,
                experienceYears: employee.Experience_Years || "",
                educationLevel: employee.Education_Level || "",
                location: employee.Location || "",
                salary: employee.Salary || "",
            });
        }
    }, [employee]);

    const handleChange = (e) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    // ✅ UPDATE MUTATION
    const updateMutation = useMutation({
        mutationFn: ({ id, data }) => userAPI.update(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries(["users"]);
            onClose();
        },
        onError: (err) => {
            setError(err || "Update failed");
        },
    });

    const handleUpdate = () => {
        if (!form.id) {
            setError("Invalid employee");
            return;
        }

        updateMutation.mutate({
            id: form.id,
            data: {
                experienceYears: Number(form.experienceYears),
                educationLevel: form.educationLevel,
                location: form.location,
                salary: Number(form.salary),
            },
        });
    };

    return (
        <Drawer anchor='right' open={open} onClose={onClose}>
            <Box sx={{ width: 350, p: 3 }}>
                <Typography variant='h6' mb={2}>
                    Edit Employee
                </Typography>

                <Stack spacing={2}>
                    <TextField
                        label='Experience'
                        name='experienceYears'
                        value={form.experienceYears}
                        onChange={handleChange}
                        type='number'
                        fullWidth
                    />

                    <TextField
                        select
                        label='Education'
                        name='educationLevel'
                        value={form.educationLevel}
                        onChange={handleChange}
                        fullWidth>
                        <MenuItem value='High School'>High School</MenuItem>
                        <MenuItem value='Diploma'>Diploma</MenuItem>
                        <MenuItem value='Bachelor'>Bachelor</MenuItem>
                        <MenuItem value='Master'>Master</MenuItem>
                        <MenuItem value='PhD'>PhD</MenuItem>
                    </TextField>

                    <TextField
                        label='Location'
                        name='location'
                        value={form.location}
                        onChange={handleChange}
                        fullWidth
                    />

                    <TextField
                        label='Salary'
                        name='salary'
                        type='number'
                        value={form.salary}
                        onChange={handleChange}
                        fullWidth
                    />

                    {error && <Typography color='error'>{error}</Typography>}

                    <Button
                        variant='contained'
                        onClick={handleUpdate}
                        disabled={updateMutation.isPending}>
                        {updateMutation.isPending ? "Updating..." : "Update"}
                    </Button>
                </Stack>
            </Box>
        </Drawer>
    );
}
