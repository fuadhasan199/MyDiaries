import { HttpError, registerUser } from "@/controllers/auth.controller";
import { NextResponse } from "next/server";
import { ZodError } from "zod";


export async function POST(req: Request) {
  try {
    const user = await registerUser(await req.json());
    return NextResponse.json({ user }, { status: 201 });
  } catch (e) {
    if (e instanceof ZodError) return NextResponse.json({ errors: e.issues }, { status: 400 });
    if (e instanceof HttpError) return NextResponse.json({ error: e.message }, { status: e.status });
    console.error(e);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}