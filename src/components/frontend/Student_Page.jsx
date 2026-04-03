import {
    Box,
    Grid,
    Card,
    CardContent,
    Typography,
    Avatar,
    Divider,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { authAPI } from "../api";

export default function StudentProfile() {
    const { id } = useParams(); // ✅ get id from URL
    const [student, setStudent] = useState(null);
    const [loading, setLoading] = useState(true);

    // ✅ Fetch student
    const fetchStudent = async () => {
        try {
            const res = await authAPI.get(`/student/${id}`);
            setStudent(res.data);
        } catch (err) {
            console.error("Error fetching student:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStudent();
    }, [id]);

    if (loading) return <Typography>Loading...</Typography>;
    if (!student) return <Typography>No student found</Typography>;

    return (
        <Box p={3}>
            <Typography variant='h5' fontWeight={600} mb={2}>
                Student ERP Profile
            </Typography>

            <Grid container spacing={3}>
                {/* LEFT PROFILE */}
                <Grid item xs={12} md={4}>
                    <Card sx={{ textAlign: "center", p: 2 }}>
                        <Avatar
                            sx={{
                                width: 120,
                                height: 120,
                                margin: "auto",
                                mb: 2,
                            }}>
                            {student.name?.[0]}
                        </Avatar>

                        <Typography variant='h6'>{student.name}</Typography>
                        <Typography color='text.secondary'>
                            ID: {student._id}
                        </Typography>

                        <Divider sx={{ my: 2 }} />

                        <Typography>City: {student.city}</Typography>
                        <Typography>
                            Nationality: {student.nationality}
                        </Typography>
                    </Card>
                </Grid>

                {/* RIGHT DETAILS */}
                <Grid item xs={12} md={8}>
                    {/* PERSONAL */}
                    <Card sx={{ mb: 2 }}>
                        <CardContent>
                            <Typography variant='h6'>
                                Personal Details
                            </Typography>
                            <Divider sx={{ mb: 2 }} />

                            <Typography>Age: {student.age}</Typography>
                            <Typography>Gender: {student.gender}</Typography>
                        </CardContent>
                    </Card>

                    {/* GRADES */}
                    <Card>
                        <CardContent>
                            <Typography variant='h6'>
                                Academic Performance
                            </Typography>
                            <Divider sx={{ mb: 2 }} />

                            <Typography>
                                English: {student.english?.grade}
                            </Typography>
                            <Typography>Math: {student.math?.grade}</Typography>
                            <Typography>
                                Science: {student.sciences?.grade}
                            </Typography>
                            <Typography>
                                Language: {student.language?.grade}
                            </Typography>
                            <Typography>
                                Portfolio: {student.portfolio?.rating}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
}
