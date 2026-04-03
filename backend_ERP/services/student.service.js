import Student from "../models/student.model.js";
import { AppError } from "../utils/AppError.js";

// ✅ CREATE STUDENT
export const createStudentService = async (data) => {
    const student = await Student.create(data);
    return student;
};

// ✅ GET ALL STUDENTS
export const getAllStudentsService = async () => {
    return await Student.find();
};

// ✅ GET SINGLE STUDENT
export const getStudentService = async (id) => {
    const student = await Student.findById(id);

    if (!student) {
        throw new AppError("Student not found", 404);
    }

    return student;
};

// ✅ UPDATE STUDENT
export const updateStudentService = async (id, data) => {
    const student = await Student.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true,
    });

    if (!student) {
        throw new AppError("Student not found", 404);
    }

    return student;
};

// ✅ DELETE STUDENT
export const deleteStudentService = async (id) => {
    const student = await Student.findByIdAndDelete(id);

    if (!student) {
        throw new AppError("Student not found", 404);
    }

    return student;
};
