import { Request, Response, NextFunction } from "express";
import { registerUser, loginUser } from "./auth.service";


export const register = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = await registerUser(req.body);

    res.status(201).json({
      message: "User registered successfully",
      user,
    });

  } catch (error) {
    next(error);
  }
};


export const login = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = await loginUser(req.body);

    res.status(200).json({
      message: "Login successful",
      user,
    });

  } catch (error) {
    next(error);
  }
};