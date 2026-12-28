import { NextResponse } from "next/server";
import { requireUser } from "@/lib/session";
import { handleError } from "@/lib/http";
import { getNote, updateNote, deleteNote } from "@/controllers/note.controller";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_req: Request, { params }: Ctx) {
  try {
    const userId = await requireUser();
    return NextResponse.json({ note: await getNote(userId, (await params).id) });
  } catch (e) {
    return handleError(e);
  }
}

export async function PATCH(req: Request, { params }: Ctx) {
  try {
    const userId = await requireUser();
    return NextResponse.json({ note: await updateNote(userId, (await params).id, await req.json()) });
  } catch (e) {
    return handleError(e);
  }
}

export async function DELETE(_req: Request, { params }: Ctx) {
  try {
    const userId = await requireUser();
    await deleteNote(userId, (await params).id);
    return NextResponse.json({ ok: true });
  } catch (e) {
    return handleError(e);
  }
}