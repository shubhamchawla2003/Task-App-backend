import express from "express";
import dotenv from "dotenv";
import noteRoute from "./routes/noteRoute.js";
import mongoose from "mongoose";
import cors from "cors";

const app = express();

app.use(cors());

dotenv.config();

const PORT = process.env.PORT ;


app.use(express.json());

//database connection

try {
    mongoose.connect(process.env.MONGO_URL);
    console.log("Database connected successfully");
} catch (error) {
    console.log("Database connection failed", error);
}

app.use("/api/notes", noteRoute);

app.listen(PORT, () => {
  console.log("Backend server is running on :" + PORT);
});