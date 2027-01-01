"use server";

import { AuthError } from "next-auth";
import { signIn, signOut } from "@/auth";
import { issueLoginOtp } from "@/services/otp.service";

export async function requestOtpAction(identifier: string, password: string) {
  return issueLoginOtp(identifier, password);
}

export async function loginAction(identifier: string, otp: string) {
  try {
    await signIn("credentials", { identifier, otp, redirectTo: "/dashboard" });
  } catch (e) {
    if (e instanceof AuthError) return "Code ভুল বা মেয়াদ শেষ";
    throw e; // redirect rethrow
  }
}

export async function logoutAction() {
  await signOut({ redirectTo: "/login" });
}