import express from "express";
import videoRouter from "./routes/video.routes.js";
import userRouter from "./routes/user.routes.js";
import cookieParser from "cookie-parser";

const app = express();
app.use(express.json());
app.use(cookieParser());

app.use("/api/v1/videos", videoRouter);
app.use("/api/v1/users", userRouter);

export default app;