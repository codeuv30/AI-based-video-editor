import express from "express";
import videoRouter from "./routes/video.routes.js";
import userRouter from "./routes/user.routes.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import aiRouter from "./routes/ai.routes.js"

const app = express();

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));


app.use(express.json());
app.use(cookieParser());

app.use("/api/v1/videos", videoRouter);
app.use("/api/v1/users", userRouter);
app.use("/api/v1/ai", aiRouter);

export default app;