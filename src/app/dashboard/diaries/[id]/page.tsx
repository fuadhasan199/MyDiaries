"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import DOMPurify from "isomorphic-dompurify";

type Diary = { title: string; content: string; date: string; category: string; tags: string[] };

export default function ViewDiaryPage() {
  const { id } = useParams<{ id: string }>();
  const [diary, setDiary] = useState<Diary | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    (async () => {
      const res = await fetch(`/api/diaries/${id}`);
      if (!res.ok) return setNotFound(true);
      setDiary((await res.json()).diary);
    })();
  }, [id]);

  if (notFound) return <p>Diary not found.</p>;
  if (!diary) return <div className="skeleton h-64 w-full" />;

  return (
    <article className="max-w-3xl space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h1 className="text-2xl font-bold">{diary.title}</h1>
        <Link href={`/dashboard/diaries/${id}/edit`} className="btn btn-sm btn-outline">Edit</Link>
      </div>
      <p className="text-sm opacity-60">
        {new Date(diary.date).toLocaleDateString("en-GB")} · {diary.category}
      </p>
      <div className="flex gap-1 flex-wrap">
        {diary.tags.map((t) => <span key={t} className="badge badge-outline">{t}</span>)}
      </div>
      <div
        className="prose max-w-none"
        dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(diary.content) }}
      />
    </article>
  );
}