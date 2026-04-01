import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { pool } from "./db/connection";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Health route
app.get("/api/health", (req, res) => {
  res.json({ status: "OK" });
});

// Check DB connection
pool.connect()
  .then(() => console.log("Database ready"))
  .catch(err => console.error("DB Error:", err));

const PORT = process.env.PORT || 5000;

// Check JWT
if (!process.env.JWT_SECRET) {
  console.error("❌ JWT_SECRET not set");
  process.exit(1);
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});