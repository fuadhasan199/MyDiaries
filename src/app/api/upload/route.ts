import { NextResponse } from "next/server";
import { requireUser } from "@/lib/session";
import { handleError } from "@/lib/http";
import { HttpError } from "@/controllers/auth.controller";

const MAX = 2 * 1024 * 1024;
const TYPES = ["image/jpeg", "image/png", "image/webp"];

export async function POST(req: Request) {
  try {
    await requireUser();
    const file = (await req.formData()).get("image");
    if (!(file instanceof File)) throw new HttpError(400, "No image");
    if (!TYPES.includes(file.type)) throw new HttpError(400, "Only jpg/png/webp");
    if (file.size > MAX) throw new HttpError(400, "Max 2MB");

    const body = new FormData();
    body.append("image", file);
    const res = await fetch(`https://api.imgbb.com/1/upload?key=${process.env.IMGBB_API_KEY}`, {
      method: "POST",
      body,
    });
    const json = await res.json();
    if (!res.ok || !json.success) throw new HttpError(502, "Upload failed");

    return NextResponse.json({ url: json.data.url });
  } catch (e) {
    return handleError(e);
  }
}