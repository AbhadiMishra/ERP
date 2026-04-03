import { asyncHandler } from "../utils/asyncHandler.js";
import { getDashboardStats } from "../services/admin.service.js";
import { createUserByAdminService } from "../services/admin.service.js";

export const getAdminDashboard = asyncHandler(async (req, res) => {
    res.json(await getDashboardStats());
});

export const createUserByAdmin = async (req, res) => {
    try {
        console.log("createuserbyadmin");
        const result = await createUserByAdminService(req.body);
        res.status(201).json(result);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
