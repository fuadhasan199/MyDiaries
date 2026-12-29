import { Suspense } from "react";
import Link from "next/link";
import { auth } from "@/auth";
import { getDashboardData } from "@/controllers/dashboard.controller";

const fmt = (d: Date) => new Date(d).toLocaleDateString("en-GB");

async function DashboardContent() {
  const session = await auth();
  const data = await getDashboardData(session!.user.id);

  const stats = [
    { label: "Diary Entries", value: data.diaryCount },
    { label: "Notes", value: data.noteCount },
    { label: "Favourites", value: data.favouriteCount },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Welcome, {session?.user?.name}</h1>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="stat bg-base-100 rounded-box shadow">
            <div className="stat-title">{s.label}</div>
            <div className="stat-value text-primary">{s.value}</div>
          </div>
        ))}
      </section>

      <section className="grid md:grid-cols-2 gap-4">
        <div className="card bg-base-100 shadow">
          <div className="card-body p-4 gap-2">
            <h2 className="card-title text-base">📝 Notes</h2>
            <p className="text-sm opacity-70">শুধু লেখা (text) রাখতে চাইলে Notes এ রাখুন।</p>
            <div className="card-actions">
              <Link href="/dashboard/notes/new" className="btn btn-primary btn-sm">+ New Note</Link>
            </div>
          </div>
        </div>
        <div className="card bg-base-100 shadow">
          <div className="card-body p-4 gap-2">
            <h2 className="card-title text-base">📖 Diaries</h2>
            <p className="text-sm opacity-70">ছবিসহ কিছু রাখতে চাইলে Diaries এ রাখুন।</p>
            <div className="card-actions">
              <Link href="/dashboard/diaries/new" className="btn btn-primary btn-sm">+ New Diary</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="grid lg:grid-cols-3 gap-4">
        <div className="card bg-base-100 shadow">
          <div className="card-body p-4 gap-1">
            <h2 className="card-title text-base">Recent Diaries</h2>
            {data.recentDiaries.length === 0 ? (
              <p className="text-sm opacity-60">কিছু নেই।</p>
            ) : (
              data.recentDiaries.map((d) => (
                <Link key={d.id} href={`/dashboard/diaries/${d.id}`} className="flex justify-between gap-2 text-sm hover:underline">
                  <span className="truncate">{d.title}</span>
                  <span className="opacity-60 shrink-0">{fmt(d.date)}</span>
                </Link>
              ))
            )}
          </div>
        </div>

        <div className="card bg-base-100 shadow">
          <div className="card-body p-4 gap-1">
            <h2 className="card-title text-base">Recent Notes</h2>
            {data.recentNotes.length === 0 ? (
              <p className="text-sm opacity-60">কিছু নেই।</p>
            ) : (
              data.recentNotes.map((n) => (
                <Link key={n.id} href={`/dashboard/notes/${n.id}`} className="flex justify-between gap-2 text-sm hover:underline">
                  <span className="truncate">{n.title}</span>
                  <span className="badge badge-sm badge-outline shrink-0">{n.subject}</span>
                </Link>
              ))
            )}
          </div>
        </div>

        <div className="card bg-base-100 shadow">
          <div className="card-body p-4 gap-1">
            <h2 className="card-title text-base">Favourite Notes</h2>
            {data.favouriteNotes.length === 0 ? (
              <p className="text-sm opacity-60">কিছু নেই।</p>
            ) : (
              data.favouriteNotes.map((n) => (
                <Link key={n.id} href={`/dashboard/notes/${n.id}`} className="flex justify-between gap-2 text-sm hover:underline">
                  <span className="truncate">★ {n.title}</span>
                  <span className="badge badge-sm badge-outline shrink-0">{n.subject}</span>
                </Link>
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-4">
          <div className="skeleton h-8 w-64" />
          <div className="grid sm:grid-cols-3 gap-4">
            {[1, 2, 3].map((n) => <div key={n} className="skeleton h-24" />)}
          </div>
        </div>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}