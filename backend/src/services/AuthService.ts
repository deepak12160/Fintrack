import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { pool } from "../db/connection"; // Corrected import path for consistency
import { CustomError } from "./errors";

export async function signup(email: string, password: string) {
  // Check if user already exists
  const existingUser = await pool.query("SELECT id FROM users WHERE email=$1", [email]);
  if (existingUser.rows.length > 0) {
    throw new CustomError("Email already registered", 409); // 409 Conflict
  }

  const hashed = await bcrypt.hash(password, 10);

  try {
    const result = await pool.query(
      "INSERT INTO users (email, password) VALUES ($1, $2) RETURNING id, email",
      [email, hashed]
    );
    return result.rows[0];
  } catch (error) {
    // Handle potential database errors during insert
    throw new CustomError("Failed to create user", 500);
  }
}

export async function login(email: string, password: string) {
  const result = await pool.query(
    "SELECT * FROM users WHERE email=$1",
    [email]
  );

  const user = result.rows[0];
  if (!user) throw new CustomError("Invalid credentials", 401); // 401 Unauthorized

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) throw new CustomError("Invalid credentials", 401);

  // Ensure JWT_SECRET is defined at runtime
  if (!process.env.JWT_SECRET) {
    throw new CustomError("Server configuration error: JWT_SECRET is not defined", 500);
  }

  const token = jwt.sign(
    { id: user.id },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  return token;
}

// Example service function to fetch user by ID
export async function getUserById(id: number) {
  const result = await pool.query("SELECT id, email FROM users WHERE id=$1", [id]);
  const user = result.rows[0];
  if (!user) {
    throw new CustomError("User not found", 404);
  }
  return user;
}