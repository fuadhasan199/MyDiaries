"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

type Item = {
  _id: string; title: string; subject: string; excerpt: string;
  tags: string[]; isFavourite: boolean; createdAt: string; updatedAt: string;
};

const views = ["all", "favourite", "archived", "trash"] as const;
const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB");

export default function NotesPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [subjects, setSubjects] = useState<string[]>([]);
  const [view, setView] = useState<(typeof views)[number]>("all");
  const [subject, setSubject] = useState("");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const qs = new URLSearchParams({ view, page: String(page), q, subject });
    const res = await fetch(`/api/notes?${qs}`);
    if (res.ok) {
      const d = await res.json();
      setItems(d.items);
      setPages(d.pages);
      setSubjects(d.subjects);
    }
    setLoading(false);
  }, [view, page, q, subject]);

  useEffect(() => {
    const t = setTimeout(load, 300);
    return () => clearTimeout(t);
  }, [load]);

  async function patch(id: string, body: object) {
    await fetch(`/api/notes/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    load();
  }

  async function duplicate(id: string) {
    await fetch(`/api/notes/${id}/duplicate`, { method: "POST" });
    load();
  }

  async function remove(id: string) {
    if (!confirm("Permanently delete?")) return;
    await fetch(`/api/notes/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-bold">Notes</h1>
        <Link href="/dashboard/notes/new" className="btn btn-primary btn-sm">+ New</Link>
      </div>

      <div className="flex flex-wrap gap-2 items-center">
        <div role="tablist" className="tabs tabs-box">
          {views.map((v) => (
            <button key={v} role="tab" className={`tab capitalize ${view === v ? "tab-active" : ""}`}
              onClick={() => { setView(v); setPage(1); }}>
              {v}
            </button>
          ))}
        </div>
        <select value={subject} onChange={(e) => { setSubject(e.target.value); setPage(1); }}
          className="select select-bordered select-sm">
          <option value="">All subjects</option>
          {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <input value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }}
          placeholder="Search title, subject, tag"
          className="input input-bordered input-sm w-full sm:w-64" />
      </div>

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((n) => <div key={n} className="skeleton h-44" />)}
        </div>
      ) : items.length === 0 ? (
        <p className="opacity-60">কিছু নেই।</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((n) => (
            <div key={n._id} className="card bg-base-100 shadow">
              <div className="card-body p-4 gap-2">
                <div className="flex justify-between items-start gap-2">
                  <h2 className="card-title text-base">{n.title}</h2>
                  <span className="badge badge-primary badge-sm shrink-0">{n.subject}</span>
                </div>
                <p className="text-sm opacity-70 line-clamp-3">{n.excerpt || "—"}</p>
                <p className="text-xs opacity-60">
                  Created {fmt(n.createdAt)} · Updated {fmt(n.updatedAt)}
                </p>
                <div className="flex gap-1 flex-wrap">
                  {n.tags.map((t) => <span key={t} className="badge badge-sm badge-outline">{t}</span>)}
                </div>
                <div className="card-actions justify-between items-center">
                  <Link href={`/dashboard/notes/${n._id}`} className="btn btn-xs btn-primary">Read More</Link>
                  <div className="flex gap-1 flex-wrap justify-end">
                    {view === "trash" ? (
                      <>
                        <button className="btn btn-xs" onClick={() => patch(n._id, { isTrashed: false })}>Restore</button>
                        <button className="btn btn-xs btn-error" onClick={() => remove(n._id)}>Delete</button>
                      </>
                    ) : (
                      <>
                        <button className="btn btn-xs btn-ghost" onClick={() => patch(n._id, { isFavourite: !n.isFavourite })}>
                          {n.isFavourite ? "★" : "☆"}
                        </button>
                        <Link href={`/dashboard/notes/${n._id}/edit`} className="btn btn-xs">Edit</Link>
                        <button className="btn btn-xs btn-ghost" onClick={() => duplicate(n._id)}>Copy</button>
                        <button className="btn btn-xs btn-ghost" onClick={() => patch(n._id, { isArchived: view !== "archived" })}>
                          {view === "archived" ? "Unarchive" : "Archive"}
                        </button>
                        <button className="btn btn-xs btn-ghost" onClick={() => patch(n._id, { isTrashed: true })}>Trash</button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {pages > 1 && (
        <div className="join">
          <button className="join-item btn btn-sm" disabled={page <= 1} onClick={() => setPage(page - 1)}>«</button>
          <button className="join-item btn btn-sm">{page} / {pages}</button>
          <button className="join-item btn btn-sm" disabled={page >= pages} onClick={() => setPage(page + 1)}>»</button>
        </div>
      )}
    </div>
  );
}