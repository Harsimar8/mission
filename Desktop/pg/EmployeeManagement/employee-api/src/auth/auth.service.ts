import prisma from "../prisma/prisma";
import { hashPassword } from "../utils/bcrypt";
import { comparePassword } from "../utils/bcrypt";
import { generateToken } from "../utils/jwt";

interface RegisterUserData {
  name: string;
  email: string;
  password: string;
}

export const registerUser = async (data: RegisterUserData) => {
  const { name, email, password } = data;

  // Check if email already exists
  const existingUser = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (existingUser) {
    throw new Error("Email already exists");
  }
   const hashedPassword = await hashPassword(password);
  // Create user
  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
    },
  });

  return user;
};

interface LoginUserData {
  email: string;
  password: string;
}

export const loginUser = async (data: LoginUserData) => {
  const { email, password } = data;

  // Find user by email
  const user = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (!user) {
    throw new Error("Invalid email or password");
  }

  // Compare passwords
  const isPasswordValid = await comparePassword(password, user.password);

  if (!isPasswordValid) {
    throw new Error("Invalid email or password");
  }

  const token = generateToken(user.id);

return {
  token,
  user: {
    id: user.id,
    name: user.name,
    email: user.email,
  },
};
};