import { Suspense } from "react";
import UserMenu from "./UserMenu";
import Sidebar from "./Sidebar";


export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="drawer lg:drawer-open">
      <input id="app-drawer" type="checkbox" className="drawer-toggle" />

      <div className="drawer-content flex flex-col min-h-screen">
        <nav className="navbar bg-base-100 border-b border-base-300 px-4">
          <label htmlFor="app-drawer" className="btn btn-ghost btn-square lg:hidden">☰</label>
          <span className="flex-1 font-semibold px-2 lg:hidden">MyDiaries</span>
          <div className="flex-1 hidden lg:block" />
          <Suspense fallback={<span className="loading loading-spinner" />}>
            <UserMenu />
          </Suspense>
        </nav>
        <main className="p-4 md:p-6 flex-1">{children}</main>
      </div>

      <div className="drawer-side z-20">
        <label htmlFor="app-drawer" aria-label="close sidebar" className="drawer-overlay" />
        <aside className="w-64 min-h-full bg-base-100 border-r border-base-300">
          <div className="p-4 text-xl font-bold">MyDiaries</div>
            <Suspense fallback={<span className="loading loading-spinner" />}>
           <Sidebar /> 
           </Suspense>
        </aside>
      </div>
    </div>
  );
}