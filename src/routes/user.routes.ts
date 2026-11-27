import { Router } from "express";
import {
  createUser,
  getUser,
  listUsers,
} from "../controllers/user.controller.js";

export const userRoutes = Router();

userRoutes.get("/", listUsers);
userRoutes.get("/:id", getUser);
userRoutes.post("/", createUser);
