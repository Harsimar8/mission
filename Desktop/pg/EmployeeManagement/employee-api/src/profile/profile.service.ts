import prisma from "../prisma/prisma";
import { comparePassword, hashPassword } from "../utils/bcrypt";

export const getProfile = async (userId: number) => {
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
    },
  });

  if (!user) {
    throw new Error("User not found");
  }

  return user;
};


interface UpdateProfileData {
  name?: string;
  email?: string;
  
}

export const updateUserProfile = async (
  userId: number,
  data: UpdateProfileData
) => {

  const updatedUser = await prisma.user.update({
    where: {
      id: userId,
    },
    data,
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
    },
  });

  return updatedUser;
};

export const changeUserPassword = async (
  userId: number,
  currentPassword: string,
  newPassword: string
) => {

  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
  });

  if (!user) {
    throw new Error("User not found");
  }

  const isPasswordCorrect = await comparePassword(
    currentPassword,
    user.password
  );

  if (!isPasswordCorrect) {
    throw new Error("Current password is incorrect");
  }

  const hashedPassword = await hashPassword(newPassword);

  await prisma.user.update({
    where: {
      id: userId,
    },
    data: {
      password: hashedPassword,
    },
  });
};

export const updateAvatar = async (
  userId: number,
  filename: string
) => {

  return prisma.user.update({
    where: {
      id: userId,
    },

    data: {
      avatar: `/uploads/avatars/${filename}`,
    },

    select: {
      id: true,
      name: true,
      email: true,
      avatar: true,
      createdAt: true,
    },
  });

};