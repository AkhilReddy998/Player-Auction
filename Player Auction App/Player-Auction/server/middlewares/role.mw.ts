// middlewares/role.middleware.ts

import { Request, Response, NextFunction } from "express";

interface AuthRequest extends Request {
  user?: any;
}

export const requireRole = (role: string) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    const user = req?.user;

    if (!user) {
      return res
        .status(401)
        .json({ message: "Access denied. No token provided." });
    }

    if (user.role !== role) {
      return res
        .status(403)
        .json({ message: "Access denied. Insufficient permissions." });
    }

    next();
  };
};
