import express from "express";
import {register,login,profile} from "../controllers/auth.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { forgetPassword,resetPassword } from "../controllers/auth.controller.js";
import { validate } from "../middleware/validate.middleware.js";
import { registerSchema,loginSchema,resetPasswordSchema , forgetPasswordSchema} from "../validators/auth.schema.js";
import { authRateLimit } from "../middleware/ratelimit.middleware.js";
const router  = express.Router();

router.post("/register",authRateLimit,validate(registerSchema),register);
router.post("/login",authRateLimit,validate(loginSchema),login);
router.get("/profile",authMiddleware,profile);
router.get("/forget-password",authRateLimit,validate(forgetPasswordSchema),forgetPassword);
router.post("/reset-password",authRateLimit,validate(resetPasswordSchema),resetPassword);
export default router;
