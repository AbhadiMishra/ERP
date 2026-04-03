import express from "express";
import * as ctrl from "../controllers/student.controller.js";
import { auth } from "../middlewares/auth.js";
import { authorize } from "../middlewares/authorize.js";

const router = express.Router();

router.post("/", auth, authorize("admin"), ctrl.createStudent);
router.get("/", auth, authorize("admin","employee"), ctrl.getAllStudents);
router.get("/:id", auth, authorize("admin","employee","student"), ctrl.getStudent);
router.put("/:id", auth, authorize("admin","employee"), ctrl.updateStudent);
router.delete("/:id", auth, authorize("admin"), ctrl.deleteStudent);

export default router;