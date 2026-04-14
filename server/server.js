// server/server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/mongodb.js";
import imageRouter from "./routes/imageRoutes.js";
import userRouter from "./routes/userRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import otpRoutes from "./routes/otpRoutes.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;



app.use(express.json());
// app.use("/api/auth", authRoutes);
app.use("/api/otp", otpRoutes);
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  })
);

app.get("/", (req, res) => {
  res.send(" Imagify Backend API is running...");
});

app.use("/api/user", userRouter);
app.use("/api/image", imageRouter);

const startServer = async () => {
  try {
    await connectDB();
    app.listen(port, () => {
      console.log(` Server started on PORT: ${port}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
