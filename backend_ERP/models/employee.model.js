import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Name is required"],
            trim: true,
        },

        employeeId: {
            type: Number,
            required: true,
            unique: true, // 🔥 important
            index: true,
        },

        age: { type: Number, required: true, min: 18, max: 65 },

        gender: {
            type: String,
            required: true,
            enum: ["Male", "Female", "Other"],
        },

        department: { type: String, required: true, trim: true },

        jobTitle: { type: String, required: true, trim: true },

        educationLevel: {
            type: String,
            required: true,
            enum: ["High School", "Diploma", "Bachelor", "Master", "PhD"],
        },

        experienceYears: { type: Number, required: true, min: 0, max: 50 },

        location: { type: String, required: true, trim: true },

        salary: { type: Number, required: true, min: 0 },
    },
    { timestamps: true },
);

export default mongoose.model("Employee", employeeSchema);
