import express from "express";
import cors from "cors";

import auth from "./routes/auth";
import drive from "./routes/drive";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", auth);
app.use("/api/drives", drive);

export default app;

