import express from "express";
import { login, logout } from "../controllers/auth.controller.js";
import { verify } from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/login", login);
router.post("/logout", logout);
router.get("/verify", verify, (req, res) => {
    res.json({ user: req.user?._id, role: req.user?.role });
});

export default router;
