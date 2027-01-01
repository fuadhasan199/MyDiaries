import { NextResponse } from "next/server";
import { requireUser } from "@/lib/session";
import { handleError } from "@/lib/http";
import { getProfile, updateProfile } from "@/controllers/profile.controller";

export async function GET() {
  try {
    return NextResponse.json({ profile: await getProfile(await requireUser()) });
  } catch (e) {
    return handleError(e);
  }
}

export async function PATCH(req: Request) {
  try {
    const userId = await requireUser();
    return NextResponse.json({ profile: await updateProfile(userId, await req.json()) });
  } catch (e) {
    return handleError(e);
  }
}