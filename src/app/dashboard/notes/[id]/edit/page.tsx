"use client";

import { useParams } from "next/navigation";
import NoteForm from "@/components/note/NoteForm";

export default function EditNotePage() {
  const { id } = useParams<{ id: string }>();
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Edit Note</h1>
      <NoteForm id={id} />
    </div>
  );
}