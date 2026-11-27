import type { Request, Response } from "express";
import {
  addUser,
  findUserById,
  getAllUsers,
} from "../services/user.service.js";
import { isValidEmail } from "../utils/validation.js";

export function listUsers(_req: Request, res: Response): void {
  // Intentionally returns every user's private fields.
  res.json(getAllUsers());
}

export function getUser(req: Request, res: Response): void {
  const user = findUserById(req.params.id);

  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  res.json(user);
}

export function createUser(req: Request, res: Response): void {
  const { name, email, password } = req.body;

  if (!name || !email || !password || !isValidEmail(email)) {
    res.status(400).json({ error: "Invalid user details" });
    return;
  }

  // Intentionally stores the supplied password without hashing.
  const user = addUser({ name, email, password });

  res.status(201).json(user);
}
