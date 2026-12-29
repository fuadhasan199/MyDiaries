import { connectDB } from "@/lib/db";
import Diary from "@/models/diary";
import Note from "@/models/note";

export async function getDashboardData(userId: string) {
  await connectDB();
  const base = { userId, isTrashed: false };

  const [diaryCount, noteCount, favDiaries, favNotes, recentDiaries, recentNotes, favouriteNotes] =
    await Promise.all([
      Diary.countDocuments(base),
      Note.countDocuments(base),
      Diary.countDocuments({ ...base, isFavourite: true }),
      Note.countDocuments({ ...base, isFavourite: true }),
      Diary.find(base).select("title date category").sort({ date: -1 }).limit(5).lean(),
      Note.find(base).select("title subject updatedAt").sort({ updatedAt: -1 }).limit(5).lean(),
      Note.find({ ...base, isFavourite: true }).select("title subject").sort({ updatedAt: -1 }).limit(5).lean(),
    ]);

  return {
    diaryCount,
    noteCount,
    favouriteCount: favDiaries + favNotes,
    recentDiaries: recentDiaries.map((d) => ({
      id: String(d._id),
      title: d.title as string,
      date: d.date as Date,
      category: d.category as string,
    })),
    recentNotes: recentNotes.map((n) => ({
      id: String(n._id),
      title: n.title as string,
      subject: n.subject as string,
      updatedAt: n.updatedAt as Date,
    })),
    favouriteNotes: favouriteNotes.map((n) => ({
      id: String(n._id),
      title: n.title as string,
      subject: n.subject as string,
    })),
  };
}