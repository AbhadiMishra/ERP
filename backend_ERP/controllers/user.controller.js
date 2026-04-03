import { asyncHandler } from "../utils/asyncHandler.js";
import * as service from "../services/user.service.js";

export const createUser = asyncHandler(async (req, res) => {
    const user = await service.createUserService(req.body);
    return res.status(201).json(user);
});

export const getAllUsers = asyncHandler(async (req, res) => {
    return res.json(await service.getAllUsersService(req.query));
});

export const getUser = asyncHandler(async (req, res) => {
    return res.json(await service.getUserService(req.params.id));
});

export const updateUser = asyncHandler(async (req, res) => {
    return res.json(await service.updateUserService(req.params.id, req.body));
});

export const deleteUser = asyncHandler(async (req, res) => {
    await service.deleteUserService(req.params.id);
    return res.json({ message: "Deleted" });
});

export const filterUser = asyncHandler(async (req, res) => {
    return res.json(await service.filteredUserService(req.query));
});
