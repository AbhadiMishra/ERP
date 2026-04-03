import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import connectDB from "./config/db.js";
import routes from "./routes/index.js";
import cors from "cors";

// 🔹 Load env variables
dotenv.config();

// 🔹 Create app
const app = express();

// 🔹 Core Middlewares
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// 🔹 Health check route
app.get("/", (req, res) => {
    res.send("API is running...");
});

// 🔹 API Routes
app.use("/api", routes);

// 🔹 Global Error Middleware
app.use((err, req, res, next) => {
    console.error("ERROR:", err);

    res.status(err.statusCode || 500).json({
        success: false,
        message: err.message || "Internal Server Error",
    });
});

// 🔹 Start Server ONLY after DB connects
const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        await connectDB();

        const server = app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

        // 🔴 Handle unhandled promise rejections
        process.on("unhandledRejection", (err) => {
            console.error("Unhandled Rejection:", err.message);
            server.close(() => process.exit(1));
        });

        // 🔴 Handle uncaught exceptions
        process.on("uncaughtException", (err) => {
            console.error("Uncaught Exception:", err.message);
            process.exit(1);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
