import express from "express";
import videoRouter from "./routes/video.routes.js";

const app = express();
app.use(express.json());

app.use("/api/v1/videos", videoRouter);

export default app;