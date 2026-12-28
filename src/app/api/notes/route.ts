import { NextResponse } from "next/server";
import { requireUser } from "@/lib/session";
import { handleError } from "@/lib/http";
import { listNotes, createNote } from "@/controllers/note.controller";

export async function GET(req: Request) {
  try {
    const userId = await requireUser();
    const params = Object.fromEntries(new URL(req.url).searchParams);
    return NextResponse.json(await listNotes(userId, params));
  } catch (e) {
    return handleError(e);
  }
}

export async function POST(req: Request) {
  try {
    const userId = await requireUser();
    return NextResponse.json({ note: await createNote(userId, await req.json()) }, { status: 201 });
  } catch (e) {
    return handleError(e);
  }
}