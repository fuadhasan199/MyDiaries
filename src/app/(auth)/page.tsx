import { auth } from "@/auth";
import { logoutAction } from "@/app/actions/auth.actions";

export default async function DashboardPage() {
  const session = await auth();
  return (
    <main className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Welcome, {session?.user?.name}</h1>
      <form action={logoutAction}>
        <button className="btn btn-outline btn-sm">Logout</button>
      </form>
    </main>
  );
}