import { Box, Button, Grid, Paper, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import DataTable from "./DataTable";
import Sidebar from "./SideBar";
import { useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import { logout } from "../reduxStore/authSlice";
import { authAPI, adminAPI } from "../../api_gateway/api.js"; // ✅ MODIFIED: added adminAPI
import { useMutation, useQuery } from "@tanstack/react-query"; // ✅ MODIFIED

export default function Dashboard() {
    const [open, setOpen] = useState(false);

    const navigate = useNavigate();
    const dispatch = useDispatch();

    // 🔹 LOGOUT MUTATION
    const logoutMutation = useMutation({
        mutationFn: authAPI.logout,
        onSuccess: () => {
            dispatch(logout());
            navigate("/");
        },
        onError: (error) => {
            console.error("Logout failed:", error);
        },
    });

    // ✅ FETCH ADMIN DASHBOARD DATA
    const {
        data: panelData, // ✅ MODIFIED: rename data
        isLoading: isPanelLoading, // ✅ MODIFIED
        isError: isPanelError, // ✅ MODIFIED
    } = useQuery({
        queryKey: ["admin-dashboard"], // ✅ MODIFIED: unique key
        queryFn: adminAPI.dashboard,
    });
    console.log(panelData);

    // ✅ Extract stats safely
    const stats = panelData || {}; // backend should return stats object

    useEffect(() => {
        document.body.classList.add("dashboard");
        return () => document.body.classList.remove("dashboard");
    }, []);

    return (
        <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#f5f7fb" }}>
            {/* SIDEBAR */}
            <Sidebar open={open} />

            {/* MAIN CONTENT */}
            <Box component='main' sx={{ flexGrow: 1, p: 3, m: 2 }}>
                {/* ACTION BUTTONS */}
                <Box mb={2}>
                    <Button
                        size='small'
                        variant='contained'
                        onClick={() => setOpen(!open)}
                        sx={{ m: 1 }}>
                        Menu
                    </Button>

                    <Button
                        size='small'
                        variant='contained'
                        onClick={() => navigate("/signup")}
                        sx={{ m: 1 }}>
                        Add Employee
                    </Button>

                    <Button
                        size='small'
                        variant='contained'
                        onClick={() => navigate("/newuser")}
                        sx={{ m: 1 }}>
                        Add Users
                    </Button>

                    <Button
                        size='small'
                        variant='contained'
                        color='error'
                        onClick={() => logoutMutation.mutate()}
                        disabled={logoutMutation.isPending}
                        sx={{ m: 1 }}>
                        {logoutMutation.isPending ? "Logging out..." : "Logout"}
                    </Button>
                </Box>

                {/* ✅ DASHBOARD SUMMARY (CONNECTED TO API) */}
                {isPanelLoading ? (
                    <Typography>Loading dashboard...</Typography> // ✅ ADDED
                ) : isPanelError ? (
                    <Typography color='error'>
                        Failed to load dashboard
                    </Typography> // ✅ ADDED
                ) : (
                    <Grid container spacing={2} mb={3}>
                        <Grid item xs={12} md={4}>
                            <Paper sx={{ p: 2 }}>
                                <Typography variant='h4'>
                                    {stats.totalStudents || 0}{" "}
                                    {/* ✅ MODIFIED */}
                                </Typography>
                                <Typography color='text.secondary'>
                                    Total Students
                                </Typography>
                            </Paper>
                        </Grid>

                        <Grid item xs={12} md={4}>
                            <Paper sx={{ p: 2 }}>
                                <Typography variant='h4'>
                                    {stats.totalUsers || 0} {/* ✅ MODIFIED */}
                                </Typography>
                                <Typography color='text.secondary'>
                                    Total Employee(s)
                                </Typography>
                            </Paper>
                        </Grid>
                    </Grid>
                )}

                {/* TABLE */}
                <DataTable />
            </Box>
        </Box>
    );
}
