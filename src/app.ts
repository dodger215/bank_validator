import express from "express";
import type { Application } from "express";
import bankVerfierRouter from "./router/bank_verfier.js";

const app: Application = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", bankVerfierRouter);

app.get("/", (req, res) => {
  res.json({ message: "API is running" });
});

export default app;