import { Response, NextFunction } from "express";
import { AuthRequest } from "../middleware/auth.middleware";
import { getProfile,updateUserProfile,changeUserPassword , updateAvatar} from "./profile.service";


export const profile = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = await getProfile(req.user!.userId);

    res.status(200).json({
      user,
    });

  } catch (error) {
    next(error);
  }
};


export const updateProfile = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = await updateUserProfile(
      req.user!.userId,
      req.body
    );

    res.status(200).json({
      message: "Profile updated successfully",
      user,
    });

  } catch (error) {
    next(error);
  }
};

export const changePassword = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    await changeUserPassword(
      req.user!.userId,
      req.body.currentPassword,
      req.body.newPassword
    );

    res.status(200).json({
      message: "Password changed successfully",
    });

  } catch (error) {
    next(error);
  }
};

export const uploadAvatar = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!req.file) {
      throw new Error("Please upload an image.");
    }

    const user = await updateAvatar(
      req.user!.userId,
      req.file.filename
    );

    res.status(200).json({
      message: "Avatar uploaded successfully",
      user,
    });

  } catch (error) {
    next(error);
  }
};