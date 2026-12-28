import { isValidObjectId } from "mongoose";
import { connectDB } from "@/lib/db";
import Note from "@/models/note";
import { HttpError } from "@/controllers/auth.controller";
import {
  createNoteSchema,
  updateNoteSchema,
  noteListQuerySchema,
} from "@/validators/note.validator";

const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const makeExcerpt = (html: string) =>
  html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, 160);

function assertId(id: string) {
  if (!isValidObjectId(id)) throw new HttpError(404, "Note not found");
}

export async function listNotes(userId: string, params: Record<string, string>) {
  const { page, limit, q, subject, view } = noteListQuerySchema.parse(params);
  await connectDB();

  const filter: Record<string, unknown> = { userId };
  if (view === "all") Object.assign(filter, { isArchived: false, isTrashed: false });
  if (view === "favourite") Object.assign(filter, { isFavourite: true, isTrashed: false });
  if (view === "archived") Object.assign(filter, { isArchived: true, isTrashed: false });
  if (view === "trash") filter.isTrashed = true;
  if (subject) filter.subject = subject;
  if (q) {
    const re = new RegExp(escapeRegex(q), "i");
    filter.$or = [{ title: re }, { subject: re }, { topic: re }, { tags: re }];
  }

  const [items, total, subjects] = await Promise.all([
    Note.find(filter)
      .select("-content")
      .sort({ updatedAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Note.countDocuments(filter),
    Note.distinct("subject", { userId, isTrashed: false }),
  ]);

  return { items, total, page, pages: Math.ceil(total / limit), subjects };
}

export async function createNote(userId: string, input: unknown) {
  const data = createNoteSchema.parse(input);
  await connectDB();
  return Note.create({ ...data, excerpt: makeExcerpt(data.content), userId });
}

export async function getNote(userId: string, id: string) {
  assertId(id);
  await connectDB();
  const note = await Note.findOne({ _id: id, userId }).lean();
  if (!note) throw new HttpError(404, "Note not found");
  return note;
}

export async function updateNote(userId: string, id: string, input: unknown) {
  assertId(id);
  const data = updateNoteSchema.parse(input);
  const patch: Record<string, unknown> = { ...data };
  if (data.content !== undefined) patch.excerpt = makeExcerpt(data.content);

  await connectDB();
  const note = await Note.findOneAndUpdate({ _id: id, userId }, patch, {
    new: true,
    runValidators: true,
  }).lean();
  if (!note) throw new HttpError(404, "Note not found");
  return note;
}

export async function duplicateNote(userId: string, id: string) {
  const src = await getNote(userId, id);
  return Note.create({
    userId,
    title: `${src.title} (Copy)`.slice(0, 150),
    subject: src.subject,
    topic: src.topic,
    chapter: src.chapter,
    content: src.content,
    excerpt: src.excerpt,
    tags: src.tags,
  });
}

export async function deleteNote(userId: string, id: string) {
  assertId(id);
  await connectDB();
  const res = await Note.deleteOne({ _id: id, userId });
  if (!res.deletedCount) throw new HttpError(404, "Note not found");
}