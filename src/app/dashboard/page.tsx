import { Suspense } from "react";
import { auth } from "@/auth";

async function Welcome() {
  const session = await auth();
  return <h1 className="text-2xl font-bold">Welcome, {session?.user?.name}</h1>;
}

const stats = [
  { label: "Diary Entries", value: 0 },
  { label: "Notes", value: 0 },
  { label: "Upcoming Events", value: 0 },
  { label: "Pending Tasks", value: 0 },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <Suspense fallback={<div className="skeleton h-8 w-64" />}>
        <Welcome />
      </Suspense>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="stat bg-base-100 rounded-box shadow">
            <div className="stat-title">{s.label}</div>
            <div className="stat-value text-primary">{s.value}</div>
          </div>
        ))}
      </section>
    </div>
  );
}