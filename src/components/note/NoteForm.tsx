"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import RichEditor from "@/components/diary/RichEditor";

export default function NoteForm({ id }: { id?: string }) {
  const router = useRouter();
  const [ready, setReady] = useState(!id);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [f, setF] = useState({ title: "", subject: "", topic: "", chapter: "", tags: "" });
  const [content, setContent] = useState("");

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setF({ ...f, [k]: e.target.value });

  useEffect(() => {
    if (!id) return;
    (async () => {
      const res = await fetch(`/api/notes/${id}`);
      if (!res.ok) return router.replace("/dashboard/notes");
      const { note } = await res.json();
      setF({
        title: note.title,
        subject: note.subject,
        topic: note.topic,
        chapter: note.chapter,
        tags: note.tags.join(", "),
      });
      setContent(note.content);
      setReady(true);
    })();
  }, [id, router]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSaving(true);
    const res = await fetch(id ? `/api/notes/${id}` : "/api/notes", {
      method: id ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...f,
        content,
        tags: f.tags.split(",").map((t) => t.trim()).filter(Boolean),
      }),
    });
    setSaving(false);
    if (!res.ok) {
      const d = await res.json();
      return setError(d.error ?? d.errors?.[0]?.message ?? "Failed to save");
    }
    router.push("/dashboard/notes");
  }

  if (!ready) return <div className="skeleton h-96 w-full" />;

  return (
    <form onSubmit={onSubmit} className="space-y-3 max-w-3xl">
      <input value={f.title} onChange={set("title")} placeholder="Title" className="input input-bordered w-full text-lg" required />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <input value={f.subject} onChange={set("subject")} placeholder="Subject *" className="input input-bordered w-full" required />
        <input value={f.topic} onChange={set("topic")} placeholder="Topic" className="input input-bordered w-full" />
        <input value={f.chapter} onChange={set("chapter")} placeholder="Chapter" className="input input-bordered w-full" />
      </div>
      <input value={f.tags} onChange={set("tags")} placeholder="Tags (comma separated)" className="input input-bordered w-full" />
      <RichEditor value={content} onChange={setContent} />
      {error && <p className="text-error text-sm">{error}</p>}
      <button className="btn btn-primary" disabled={saving}>
        {saving ? <span className="loading loading-spinner" /> : "Save"}
      </button>
    </form>
  );
}