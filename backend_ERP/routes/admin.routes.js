import express from "express";
import { getAdminDashboard } from "../controllers/admin.controller.js";
import { auth } from "../middlewares/auth.js";
import { authorize } from "../middlewares/authorize.js";
import { createUserByAdmin } from "../controllers/admin.controller.js";

const router = express.Router();

router.get("/dashboard", authorize("admin"), getAdminDashboard);
router.post("/create-user", authorize("admin"), createUserByAdmin);

export default router;
