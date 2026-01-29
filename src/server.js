import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(express.json());

// ✅ ROOT ROUTE (FIXES Cannot GET /)
app.get("/", (req, res) => {
  res.send("Placement Drive API Running 🚀");
});

// Routes
import auth from "./routes/auth.js";
import user from "./routes/user.js";
import admin from "./routes/admin.js";

app.use("/api/auth", auth);
app.use("/api/users", user);
app.use("/api/admin", admin);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
