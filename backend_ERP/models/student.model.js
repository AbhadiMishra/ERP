import mongoose from "mongoose";

const gradeSchema = new mongoose.Schema(
    { grade: { type: Number, required: true, min: 0, max: 5 } },
    { _id: false },
);

const studentSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },

        age: { type: Number, required: true },

        gender: { type: String, enum: ["M", "F"], required: true },

        city: String,
        nationality: String,

        english: gradeSchema,
        math: gradeSchema,
        sciences: gradeSchema,
        language: gradeSchema,

        portfolio: { rating: { type: Number, min: 0, max: 5 } },
    },
    { timestamps: true },
);

export default mongoose.model("Student", studentSchema);
