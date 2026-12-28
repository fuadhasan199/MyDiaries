import { NextResponse } from "next/server";
import { requireUser } from "@/lib/session";
import { handleError } from "@/lib/http";
import { duplicateNote } from "@/controllers/note.controller";

export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const userId = await requireUser();
    return NextResponse.json({ note: await duplicateNote(userId, (await params).id) }, { status: 201 });
  } catch (e) {
    return handleError(e);
  }
}