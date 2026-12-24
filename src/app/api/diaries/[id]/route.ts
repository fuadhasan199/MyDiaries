import { NextResponse } from "next/server";
import { requireUser } from "@/lib/session";
import { handleError } from "@/lib/http";
import { getDiary, updateDiary, deleteDiary } from "@/controllers/diary.controller";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_req: Request, { params }: Ctx) {
  try {
    const userId = await requireUser();
    return NextResponse.json({ diary: await getDiary(userId, (await params).id) });
  } catch (e) {
    return handleError(e);
  }
}

export async function PATCH(req: Request, { params }: Ctx) {
  try {
    const userId = await requireUser();
    const diary = await updateDiary(userId, (await params).id, await req.json());
    return NextResponse.json({ diary });
  } catch (e) {
    return handleError(e);
  }
}

export async function DELETE(_req: Request, { params }: Ctx) {
  try {
    const userId = await requireUser();
    await deleteDiary(userId, (await params).id);
    return NextResponse.json({ ok: true });
  } catch (e) {
    return handleError(e);
  }
}