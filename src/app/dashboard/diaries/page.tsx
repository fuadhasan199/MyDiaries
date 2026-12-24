"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

type Item = {
  _id: string;
  title: string;
  date: string;
  category: string;
  tags: string[];
  isFavourite: boolean;
};

const views = ["all", "favourite", "archived", "trash"] as const;

export default function DiariesPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [view, setView] = useState<(typeof views)[number]>("all");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch(`/api/diaries?view=${view}&page=${page}&q=${encodeURIComponent(q)}`);
    if (res.ok) {
      const d = await res.json();
      setItems(d.items);
      setPages(d.pages);
    }
    setLoading(false);
  }, [view, page, q]);

  useEffect(() => {
    const t = setTimeout(load, 300);
    return () => clearTimeout(t);
  }, [load]);

  async function patch(id: string, body: object) {
    await fetch(`/api/diaries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    load();
  }

  async function remove(id: string) {
    if (!confirm("Permanently delete?")) return;
    await fetch(`/api/diaries/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-bold">Diaries</h1>
        <Link href="/dashboard/diaries/new" className="btn btn-primary btn-sm">+ New</Link>
      </div>

      <div className="flex flex-wrap gap-2 items-center">
        <div role="tablist" className="tabs tabs-box">
          {views.map((v) => (
            <button
              key={v}
              role="tab"
              className={`tab capitalize ${view === v ? "tab-active" : ""}`}
              onClick={() => { setView(v); setPage(1); }}
            >
              {v}
            </button>
          ))}
        </div>
        <input
          value={q}
          onChange={(e) => { setQ(e.target.value); setPage(1); }}
          placeholder="Search title or tag"
          className="input input-bordered input-sm w-full sm:w-64"
        />
      </div>

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((n) => <div key={n} className="skeleton h-32" />)}
        </div>
      ) : items.length === 0 ? (
        <p className="opacity-60">কিছু নেই।</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((d) => (
            <div key={d._id} className="card bg-base-100 shadow">
              <div className="card-body p-4">
                <Link href={`/dashboard/diaries/${d._id}`} className="card-title hover:underline">
                  {d.title}
                </Link>
                <p className="text-xs opacity-60">
                  {new Date(d.date).toLocaleDateString("en-GB")} · {d.category}
                </p>
                <div className="flex gap-1 flex-wrap">
                  {d.tags.map((t) => <span key={t} className="badge badge-sm badge-outline">{t}</span>)}
                </div>
                <div className="card-actions justify-end">
                  {view === "trash" ? (
                    <>
                      <button className="btn btn-xs" onClick={() => patch(d._id, { isTrashed: false })}>Restore</button>
                      <button className="btn btn-xs btn-error" onClick={() => remove(d._id)}>Delete</button>
                    </>
                  ) : (
                    <>
                      <button className="btn btn-xs btn-ghost" onClick={() => patch(d._id, { isFavourite: !d.isFavourite })}>
                        {d.isFavourite ? "★" : "☆"}
                      </button>
                      <button className="btn btn-xs btn-ghost" onClick={() => patch(d._id, { isArchived: view !== "archived" })}>
                        {view === "archived" ? "Unarchive" : "Archive"}
                      </button>
                      <Link href={`/dashboard/diaries/${d._id}/edit`} className="btn btn-xs">Edit</Link>
                      <button className="btn btn-xs btn-ghost" onClick={() => patch(d._id, { isTrashed: true })}>Trash</button>
                    </>
                  )}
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