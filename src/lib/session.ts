import { auth } from "@/auth";
import { connectDB } from "@/lib/db";

import { HttpError } from "@/controllers/auth.controller";
import User from "@/models/User";

export async function requireUser() {
  const session = await auth();
  if (!session?.user?.id) throw new HttpError(401, "Unauthorized");

  await connectDB();
  const u = await User.findById(session.user.id).select("isBlocked").lean();
  if (!u || u.isBlocked) throw new HttpError(403, "Forbidden");

  return session.user.id;
}