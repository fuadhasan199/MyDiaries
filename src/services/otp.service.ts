import crypto from "crypto";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";

import { sendOtpMail } from "@/lib/mail";
import User from "@/models/User";

const TTL = 5 * 60 * 1000;
const COOLDOWN = 60 * 1000;
const MAX_ATTEMPTS = 5;

const findUser = (identifier: string) =>
  User.findOne({ $or: [{ email: identifier }, { username: identifier }] }).select(
    "+password +otpHash +otpExpires +otpAttempts"
  );

export async function issueLoginOtp(rawId: string, password: string) {
  await connectDB();
  const user = await findUser(rawId.toLowerCase().trim());
  if (!user || user.isBlocked || !(await bcrypt.compare(password, user.password)))
    return { error: "Data mismatch Please try again" };

  if (user.otpExpires && user.otpExpires.getTime() - TTL + COOLDOWN > Date.now())
    return { error: "১ মিনিট পরে আবার চেষ্টা করো" };

  const otp = String(crypto.randomInt(100000, 1000000));
  user.otpHash = await bcrypt.hash(otp, 8);
  user.otpExpires = new Date(Date.now() + TTL);
  user.otpAttempts = 0;
  await user.save();

  try {
    await sendOtpMail(user.email, otp);
  } catch (e) {
    console.error(e);
    return { error: "Email পাঠানো যায়নি" };
  }
  return { email: user.email.replace(/^(.).*(@.*)$/, "$1***$2") };
}

export async function consumeLoginOtp(rawId: string, otp: string) {
  await connectDB();
  const user = await findUser(rawId.toLowerCase().trim());
  if (!user || user.isBlocked || !user.otpHash || !user.otpExpires) return null;

  if (user.otpExpires < new Date() || user.otpAttempts >= MAX_ATTEMPTS) {
    user.otpHash = undefined;
    user.otpExpires = undefined;
    await user.save();
    return null;
  }
  if (!(await bcrypt.compare(otp, user.otpHash))) {
    user.otpAttempts += 1;
    await user.save();
    return null;
  }
  user.otpHash = undefined;
  user.otpExpires = undefined;
  user.otpAttempts = 0;
  await user.save();
  return user;
}