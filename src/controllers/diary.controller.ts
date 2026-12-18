New file: src/controllers/diary.controller.ts

ts
import { isValidObjectId } from "mongoose";
import { connectDB } from "@/lib/db";
import Diary from "@/models/diary";
import { HttpError } from "@/controllers/auth.controller";
import {
  createDiarySchema,
  updateDiarySchema,
  listQuerySchema,
} from "@/validators/diary.validator";

const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function assertId(id: string) {
  if (!isValidObjectId(id)) throw new HttpError(404, "Diary not found");
}

export async function listDiaries(userId: string, params: Record<string, string>) {
  const { page, limit, q, view } = listQuerySchema.parse(params);
  await connectDB();

  const filter: Record<string, unknown> = { userId };
  if (view === "all") Object.assign(filter, { isArchived: false, isTrashed: false });
  if (view === "favourite") Object.assign(filter, { isFavourite: true, isTrashed: false });
  if (view === "archived") Object.assign(filter, { isArchived: true, isTrashed: false });
  if (view === "trash") filter.isTrashed = true;

  if (q) {
    const re = new RegExp(escapeRegex(q), "i");
    filter.$or = [{ title: re }, { tags: re }];
  }

  const [items, total] = await Promise.all([
    Diary.find(filter)
      .select("-content") // list এ full content লাগে না
      .sort({ date: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Diary.countDocuments(filter),
  ]);

  return { items, total, page, pages: Math.ceil(total / limit) };
}

export async function createDiary(userId: string, input: unknown) {
  const data = createDiarySchema.parse(input);
  await connectDB();
  return Diary.create({ ...data, userId });
}

export async function getDiary(userId: string, id: string) {
  assertId(id);
  await connectDB();
  const diary = await Diary.findOne({ _id: id, userId }).lean();
  if (!diary) throw new HttpError(404, "Diary not found");
  return diary;
}

export async function updateDiary(userId: string, id: string, input: unknown) {
  assertId(id);
  const data = updateDiarySchema.parse(input);
  await connectDB();
  const diary = await Diary.findOneAndUpdate({ _id: id, userId }, data, {
    new: true,
    runValidators: true,
  }).lean();
  if (!diary) throw new HttpError(404, "Diary not found");
  return diary;
}

// permanent delete (trash/restore/favourite/archive হয় PATCH দিয়ে)
export async function deleteDiary(userId: string, id: string) {
  assertId(id);
  await connectDB();
  const res = await Diary.deleteOne({ _id: id, userId });
  if (!res.deletedCount) throw new HttpError(404, "Diary not found");
}