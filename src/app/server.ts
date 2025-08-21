import express from "express";
import publicRouter from "../route/public.route";
import cors from "cors";


const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use(publicRouter)

export default app;
