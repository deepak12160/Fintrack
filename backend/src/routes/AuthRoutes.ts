import { Router, Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

// Custom interface to extend Express Request with user information
export interface AuthenticatedRequest extends Request {
  user?: string | jwt.JwtPayload;
}

const router = Router();

// Middleware
export const authMiddleware = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith("Bearer ") ? authHeader.split(" ")[1] : null;

  if (!token) {
    return res.status(401).json({ message: "Authorization token missing or invalid format" });
  }

  try {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      console.error("JWT_SECRET environment variable is not defined.");
      return res.status(500).json({ message: "Internal server error" });
    }

    const decoded = jwt.verify(token, secret);
    req.user = decoded;
    next();
  } catch {
    return res.status(403).json({ message: "Invalid or expired token" });
  }
};

// Protected route
router.get("/protected", authMiddleware, (req: AuthenticatedRequest, res: Response) => {
  res.json({ message: "You are authorized ✅" });
});

export default router;