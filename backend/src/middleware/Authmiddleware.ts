import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { CustomError } from "../services/errors"; // Ensure CustomError is imported

export interface AuthRequest extends Request {
  user?: any;
}

export function authMiddleware(req: AuthRequest, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) return next(new CustomError("No token provided", 401)); // Use CustomError and pass to next

  // Ensure JWT_SECRET is defined at runtime
  if (!process.env.JWT_SECRET) {
    return next(new CustomError("Server configuration error: JWT_SECRET is not defined", 500)); // Use CustomError and pass to next
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    next(new CustomError("Invalid or expired token", 401)); // Use CustomError and pass to next
  }
}