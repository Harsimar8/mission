import { Router } from "express";
import { register,login } from "./auth.controller";
import {validate} from "../middleware/validation.middleware";
import { registerSchema, loginSchema } from "../validations/auth.schema";

const router = Router();

router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);

export default router;