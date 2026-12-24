"use client";

import { useParams } from "next/navigation";
import DiaryForm from "@/components/diary/DiaryForm";

export default function EditDiaryPage() {
  const { id } = useParams<{ id: string }>();
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Edit Diary</h1>
      <DiaryForm id={id} />
    </div>
  );
}