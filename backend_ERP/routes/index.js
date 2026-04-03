import express from "express";
import authRoutes from "./auth.routes.js";
import userRoutes from "./user.routes.js";
import studentRoutes from "./student.routes.js";
import adminRoutes from "./admin.routes.js";
import { auth } from "../middlewares/auth.js";
import otpRoutes from "../routes/opt.routes.js";

const router = express.Router();

// 🔐 AUTH ROUTES
router.use("/", authRoutes);

// 👨‍💼 USERS
router.use("/users", auth, userRoutes);

// 🎓 STUDENTS
router.use("/students", auth, studentRoutes);

// 🛠 ADMIN
router.use("/admin", auth, adminRoutes);

// Forgot Password
router.use("/password", otpRoutes);

export default router;
