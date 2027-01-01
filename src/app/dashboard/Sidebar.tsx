"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/dashboard/diaries", label: "Diaries" },
  { href: "/dashboard/notes", label: "Notes" },
  { href: "/dashboard/calendar", label: "Calendar" },
  { href: "/dashboard/tasks", label: "Tasks" },
  { href: "/dashboard/profile", label: "My Profile" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const closeDrawer = () => {
    (document.getElementById("app-drawer") as HTMLInputElement).checked = false;
  };

  return (
    <ul className="menu w-full gap-1">
      {links.map((l) => (
        <li key={l.href}>
          <Link
            href={l.href}
            onClick={closeDrawer}
            className={pathname === l.href ? "menu-active" : ""}
          >
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}