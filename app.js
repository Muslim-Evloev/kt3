import express from "express";
import path from "path";
import fileUpload from "express-fileupload";
import authRoutes from "./src/routes/authRoutes.js";
import profileRoutes from "./src/routes/profileRoutes.js";
import bikeRoutes from "./src/routes/bikeRoutes.js";
import { fileURLToPath } from "url";

import connectDB from "./src/config/db.js";
connectDB();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 6000;
const app = express();
app.use(express.json());
app.use(fileUpload({}));
app.use('/uploads', express.static(path.resolve(__dirname, "uploads")));

app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/bikes", bikeRoutes);

app.listen(PORT, () => {
    console.log("Сервер успешно запущен на порту: " + PORT);
});
