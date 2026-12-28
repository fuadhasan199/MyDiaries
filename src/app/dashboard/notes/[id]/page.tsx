"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import DOMPurify from "isomorphic-dompurify";
import AiAssistant from "@/components/note/AiAssistant";

type Note = {
  title: string; subject: string; topic: string; chapter: string;
  content: string; tags: string[]; createdAt: string; updatedAt: string;
};

export default function ViewNotePage() {
  const { id } = useParams<{ id: string }>();
  const [note, setNote] = useState<Note | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    (async () => {
      const res = await fetch(`/api/notes/${id}`);
      if (!res.ok) return setNotFound(true);
      setNote((await res.json()).note);
    })();
  }, [id]);

  if (notFound) return <p>Note not found.</p>;
  if (!note) return <div className="skeleton h-64 w-full" />;

  const meta = [note.subject, note.topic, note.chapter].filter(Boolean).join(" › ");

  return (
    <article className="max-w-3xl space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h1 className="text-2xl font-bold">{note.title}</h1>
        <Link href={`/dashboard/notes/${id}/edit`} className="btn btn-sm btn-outline">Edit</Link>
      </div>
      <p className="text-sm opacity-60">
        {meta} · Updated {new Date(note.updatedAt).toLocaleDateString("en-GB")}
      </p>
      <div className="flex gap-1 flex-wrap">
        {note.tags.map((t) => <span key={t} className="badge badge-outline">{t}</span>)}
      </div>
      <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(note.content) }} />
      <AiAssistant note={note} />
    </article>
  );
}