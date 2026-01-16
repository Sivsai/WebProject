import express from "express";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { require } from "../middleware/role.middleware.js";
import { getAllUsers } from "../controllers/admin.controller.js";
const router  = express.Router();


router.get(
  "/users",
  authMiddleware,
  require("admin"),
  getAllUsers
);
export default router;