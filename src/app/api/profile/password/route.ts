import { NextResponse } from "next/server";
import { requireUser } from "@/lib/session";
import { handleError } from "@/lib/http";
import { changePassword } from "@/controllers/profile.controller";

export async function POST(req: Request) {
  try {
    const userId = await requireUser();
    await changePassword(userId, await req.json());
    return NextResponse.json({ ok: true });
  } catch (e) {
    return handleError(e);
  }
}