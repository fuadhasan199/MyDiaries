import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { HttpError } from "@/controllers/auth.controller";

export function handleError(e: unknown) {
  if (e instanceof ZodError) return NextResponse.json({ errors: e.issues }, { status: 400 });
  if (e instanceof HttpError) return NextResponse.json({ error: e.message }, { status: e.status });
  console.error(e);
  return NextResponse.json({ error: "Server error" }, { status: 500 });
}