"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import RichEditor from "./RichEditor";
import Image from "next/image";


export default function DiaryForm({ id }: { id?: string }) {
  const router = useRouter();
  const [ready, setReady] = useState(!id);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState("General");
  const [tags, setTags] = useState("");
  const [content, setContent] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!id) return;
    (async () => {
      const res = await fetch(`/api/diaries/${id}`);
      if (!res.ok) return router.replace("/dashboard/diaries");
      const { diary } = await res.json();
      setTitle(diary.title);
      setDate(diary.date.slice(0, 10));
      setCategory(diary.category);
      setTags(diary.tags.join(", "));
      setContent(diary.content);
      setImages(diary.images ?? []);
      setReady(true);
    })();
  }, [id, router]); 

 
async function onPick(e: React.ChangeEvent<HTMLInputElement>) {
  const files = Array.from(e.target.files ?? []);
  e.target.value = "";
  if (!files.length) return;
  if (images.length + files.length > 10) return setError("Max 10 images");
  setError("");
  setUploading(true);
  for (const file of files) {
    const fd = new FormData();
    fd.append("image", file);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const d = await res.json();
    if (!res.ok) {
      setError(d.error ?? "Upload failed");
      break;
    }
    setImages((prev) => [...prev, d.url]);
  }
  setUploading(false);
}






  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSaving(true);
    const res = await fetch(id ? `/api/diaries/${id}` : "/api/diaries", {
      method: id ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        content,
        images,
        category,
        date: date || undefined,
        tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
      }),
    });
    setSaving(false);
    if (!res.ok) {
      const d = await res.json();
      return setError(d.error ?? d.errors?.[0]?.message ?? "Failed to save");
    }
    router.push("/dashboard/diaries");
  }

  if (!ready) return <div className="skeleton h-96 w-full" />;

  return (
    <form onSubmit={onSubmit} className="space-y-3 max-w-3xl">
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" className="input input-bordered w-full text-lg" required />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="input input-bordered w-full" />
        <input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Category" className="input input-bordered w-full" />
        <input value={tags} onChange={(e) => setTags(e.target.value)} placeholder="Tags (comma separated)" className="input input-bordered w-full" />
      </div>
      <RichEditor value={content} onChange={setContent} /> 

<div className="space-y-2">
  <label className="btn btn-outline btn-sm">
    {uploading ? <span className="loading loading-spinner loading-xs" /> : "+ Add images"}
    <input type="file" accept="image/jpeg,image/png,image/webp" multiple hidden disabled={uploading} onChange={onPick} />
  </label>
  <div className="flex flex-wrap gap-2">
    {images.map((url) => (
      <div key={url} className="relative">
        <Image  src={url} height={80} width={80} alt="" className="object-cover rounded" />
        <button
          type="button"
          className="btn btn-circle btn-xs btn-error absolute -top-2 -right-2"
          onClick={() => setImages(images.filter((u) => u !== url))}
        >
          ✕
        </button>
      </div>
    ))}
  </div>
</div>

      {error && <p className="text-error text-sm">{error}</p>}
      <button className="btn btn-primary" disabled={saving}>
        {saving ? <span className="loading loading-spinner" /> : "Save"}
      </button>
    </form>
  );
}