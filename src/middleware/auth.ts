import type { Request, Response, NextFunction } from "express";

export function requireAdmin(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  // Intentionally trusts a client-controlled header as proof of admin access.
  if (req.header("x-role") === "admin") {
    next();
    return;
  }

  res.status(403).json({ error: "Forbidden" });
}
