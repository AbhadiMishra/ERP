import Employee from "../models/employee.model.js";
import { AppError } from "../utils/AppError.js";

// ✅ CREATE USER
export const createUserService = async (data) => {
    const user = await Employee.create(data);
    return user;
};

// ✅ GET ALL USERS
// export const getAllUsersService = async () => {
//     return await Employee.find().select("-password");
// };
export const getAllUsersService = async (query) => {
    // ✅ destructure query params
    const { role, name, page = 1, limit = 5, sort = "createdAt" } = query;

    const filter = {};

    // ✅ FILTER: role
    if (role) filter.role = role;

    // ✅ FILTER: name (case-insensitive search)
    if (name) {
        filter.name = { $regex: name, $options: "i" };
    }

    // ✅ FIX: convert page & limit to numbers (important)
    const pageNum = Number(page); // ✅ ADDED
    const limitNum = Number(limit); // ✅ ADDED

    // ✅ Pagination calculation
    const skip = (pageNum - 1) * limitNum; // ✅ MODIFIED

    // ✅ FETCH USERS
    const users = await Employee.find(filter)
        .select("-password")
        .sort(sort)
        .skip(skip)
        .limit(limitNum); // ✅ MODIFIED

    // ✅ ADDED: total count (without pagination)
    const total = await Employee.countDocuments(filter); // 🔥 IMPORTANT

    // ✅ FINAL RESPONSE
    return {
        users, // paginated data
        total, // total records
        page: pageNum, // current page
        limit: limitNum, // per page
    };
};

// ✅ GET SINGLE USER
export const getUserService = async (id) => {
    const user = await Employee.findById(id).select("-password");

    if (!user) {
        throw new AppError("Employee not found", 404);
    }

    return user;
};

// ✅ UPDATE USER
export const updateUserService = async (id, data) => {
    const user = await Employee.findByIdAndUpdate(id, data, {
        returnDocument: "after",
        runValidators: true,
    }).select("-password");

    if (!user) {
        throw new AppError("Employee not found", 404);
    }

    return user;
};

// ✅ DELETE USER
export const deleteUserService = async (id) => {
    const user = await Employee.findByIdAndDelete(id);

    if (!user) {
        throw new AppError("Employee not found", 404);
    }

    return user;
};

// Filtered Users
export const filteredUserService = async (query) => {
    const user = await Employee.find(query);
    return user;
};
