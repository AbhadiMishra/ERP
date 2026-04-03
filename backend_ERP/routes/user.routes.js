import express from "express";
import * as ctrl from "../controllers/user.controller.js";

import { authorize } from "../middlewares/authorize.js";

const router = express.Router();

router.post("/", authorize("admin"), ctrl.createUser);
router.get("/", authorize("admin", "employee"), ctrl.getAllUsers);
router.get("/:id", authorize("admin", "employee"), ctrl.getUser);
router.put("/:id", authorize("admin", "employee"), ctrl.updateUser);
router.delete("/:id", authorize("admin"), ctrl.deleteUser);

export default router;
