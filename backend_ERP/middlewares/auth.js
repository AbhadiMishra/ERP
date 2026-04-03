import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { AppError } from "../utils/AppError.js";

export const auth = asyncHandler(async (req, res, next) => {
    // 1. Get token from cookies
    const token = req.cookies.token;

    if (!token) {
        throw new AppError("Not authorized, please login", 401);
    }

    try {
        // 2. Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 3. Check if user still exists and attach to request
        const user = await User.findById(decoded.id).select("-password");

        if (!user) {
            throw new AppError(
                "The user belonging to this token no longer exists",
                401,
            );
        }

        // 4. Grant access to protected route
        req.user = user;
        next();
    } catch (error) {
        throw new AppError("Invalid or expired token", 401);
    }
});
