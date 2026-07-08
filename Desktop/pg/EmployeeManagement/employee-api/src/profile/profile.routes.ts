import { Router } from "express";
import {
  profile,
  updateProfile,
  changePassword,
  uploadAvatar
} from "./profile.controller";

import { upload } from "../middleware/upload.middleware";
import { authMiddleware } from "../middleware/auth.middleware";
import { validate } from "../middleware/validation.middleware";
import { updateProfileSchema , changePasswordSchema} from "../validations/auth.schema";

const router = Router();

router.get("/", authMiddleware, profile);
router.patch(
  "/",
  authMiddleware,
  validate(updateProfileSchema),
  updateProfile
);

router.patch(
  "/change-password",
  authMiddleware,
  validate(changePasswordSchema),
  changePassword
);

router.post(
  "/avatar",
  upload.single("avatar"),
  (req, res) => {
    console.log("Content-Type:", req.headers["content-type"]);
    console.log("Body:", req.body);
    console.log("File:", req.file);

    res.json({
      body: req.body,
      file: req.file,
    });
  }
);

export default router;