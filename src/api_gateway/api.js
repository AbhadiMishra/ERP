import api from "./interceptors";
import { validateRequired } from "./validate";
import { asyncHandler } from "./asyncHandler";

// AUTH
export const authAPI = {
    login: (data) =>
        asyncHandler(async () => {
            validateRequired(data, ["email", "password"]);
            return await api.post("/login", data);
        }),

    logout: () =>
        asyncHandler(async () => {
            return await api.post("/logout");
        }),

    verify: () =>
        asyncHandler(async () => {
            return await api.get("/verify");
        }),
};

// USER
export const userAPI = {
    create: (data) =>
        asyncHandler(async () => {
            validateRequired(data, ["name", "email"]);
            return await api.post("/users", data);
        }),

    getAll: (page = 1, limit = 10) =>
        asyncHandler(async () => {
            const result = await api.get(`/users?page=${page}&limit=${limit}`);
            return result;
        }),

    getById: (id) =>
        asyncHandler(async () => {
            if (!id) throw new Error("User ID required");
            return await api.get(`/users/${id}`);
        }),

    update: (id, data) =>
        asyncHandler(async () => {
            if (!id) throw new Error("User ID required");
            return await api.put(`/users/${id}`, data);
        }),

    delete: (id) =>
        asyncHandler(async () => {
            if (!id) throw new Error("User ID required");
            return await api.delete(`/users/${id}`);
        }),
};

// STUDENT
export const studentAPI = {
    create: (data) =>
        asyncHandler(async () => {
            validateRequired(data, ["name", "age"]);
            return await api.post("/students", data);
        }),

    getAll: () =>
        asyncHandler(async () => {
            return await api.get("/students");
        }),

    getById: (id) =>
        asyncHandler(async () => {
            if (!id) throw new Error("Student ID required");
            return await api.get(`/students/${id}`);
        }),

    update: (id, data) =>
        asyncHandler(async () => {
            if (!id) throw new Error("Student ID required");
            return await api.put(`/students/${id}`, data);
        }),

    delete: (id) =>
        asyncHandler(async () => {
            if (!id) throw new Error("Student ID required");
            return await api.delete(`/students/${id}`);
        }),
};

// ADMIN
export const adminAPI = {
    dashboard: () =>
        asyncHandler(async () => {
            return await api.get("/admin/dashboard");
        }),

    createUser: (data) =>
        asyncHandler(async () => {
            return await api.post("/admin/create-user", data);
        }),
};
