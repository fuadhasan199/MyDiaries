import { z } from "zod";

const ibbUrl = z
  .string()
  .url()
  .refine((u) => new URL(u).hostname === "i.ibb.co", "Only ImgBB images allowed");

export const updateProfileSchema = z.object({
  fullName: z.string().trim().min(2).max(60).optional(),
  profilePicture: ibbUrl.or(z.literal("")).optional(),
});

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1),
    newPassword: z.string().min(8).max(72),
    confirmPassword: z.string(),
  })
  .refine((d) => d.newPassword === d.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  })
  .refine((d) => d.newPassword !== d.currentPassword, {
    path: ["newPassword"],
    message: "New password must be different from current password",
  });