import express from "express";
import videoRouter from "./routes/video.routes.js";
import userRouter from "./routes/user.routes.js";
import projectRouter from "./routes/project.routes.js"
import cookieParser from "cookie-parser";
import cors from "cors";
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());
app.use(express.static(path.join(__dirname, '../public')));

app.use("/api/v1/videos", videoRouter);
app.use("/api/v1/users", userRouter);
app.use("/api/v1/projects", projectRouter);

export default app;