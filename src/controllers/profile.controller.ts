import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";

import { HttpError } from "@/controllers/auth.controller";
import { updateProfileSchema, changePasswordSchema } from "@/validators/profile.validator";
import User from "@/models/User";

export async function getProfile(userId: string) {
  await connectDB();
  const u = await User.findById(userId).select("fullName username email profilePicture createdAt").lean();
  if (!u) throw new HttpError(404, "User not found");
  return {
    fullName: u.fullName as string,
    username: u.username as string,
    email: u.email as string,
    profilePicture: (u.profilePicture as string) ?? "",
    createdAt: u.createdAt as Date,
  };
}

export async function updateProfile(userId: string, input: unknown) {
  const data = updateProfileSchema.parse(input);
  await connectDB();
  await User.findByIdAndUpdate(userId, data, { runValidators: true });
  return getProfile(userId);
}

export async function changePassword(userId: string, input: unknown) {
  const { currentPassword, newPassword } = changePasswordSchema.parse(input);
  await connectDB();
  const u = await User.findById(userId).select("+password");
  if (!u || !(await bcrypt.compare(currentPassword, u.password)))
    throw new HttpError(400, "Current password ভুল");
  u.password = await bcrypt.hash(newPassword, 12);
  await u.save();
}