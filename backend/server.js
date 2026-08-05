import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

import authRouter from "./routers/authRouter.js";
import taskRouter from "./routers/taskRouter.js";

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // Allow JSON body parsing

// Database Connection
const mongoURI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/todolist";
mongoose
  .connect(mongoURI)
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch((err) => console.error("MongoDB Connection Error:", err));

// API Routes
app.use("/api/auth", authRouter);
app.use("/api/tasks", taskRouter);

// Fallback checks
app.get("/", (req, res) => {
  res.send("Backend API Running successfully");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});