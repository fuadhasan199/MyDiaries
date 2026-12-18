import { NextResponse } from "next/server";
import { requireUser } from "@/lib/session";
import { handleError } from "@/lib/http";
import { listDiaries, createDiary } from "@/controllers/diary.controller";

export async function GET(req: Request) {
  try {
    const userId = await requireUser();
    const params = Object.fromEntries(new URL(req.url).searchParams);
    return NextResponse.json(await listDiaries(userId, params));
  } catch (e) {
    return handleError(e);
  }
}

export async function POST(req: Request) {
  try {
    const userId = await requireUser();
    const diary = await createDiary(userId, await req.json());
    return NextResponse.json({ diary }, { status: 201 });
  } catch (e) {
    return handleError(e);
  }
} 