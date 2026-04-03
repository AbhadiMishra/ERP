import User from "../models/user.model.js";
import Student from "../models/student.model.js";
import employeeModel from "../models/employee.model.js";

export const getDashboardStats = async () => {
    const [totalUsers, totalStudents] = await Promise.all([
        employeeModel.countDocuments(),
        Student.countDocuments(),
    ]);

    return { totalUsers, totalStudents };
};

export const createUserByAdminService = async (data) => {
    try {
        const { name, email, password, role } = data;
        console.log(data);
        // check existing user
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            console.log("user found");
            throw new Error("User already exists");
        }

        // create user
        const user = await User.create({
            name,
            email,
            password, // 🔥 will be hashed by pre-save
            role: role === "admin" ? "admin" : "user",
        });
        console.log(user);
        return {
            message: "User created successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        };
    } catch (e) {
        console.log(e);
    }
};
