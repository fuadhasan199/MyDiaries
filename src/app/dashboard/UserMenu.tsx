import Image from "next/image";
import Link from "next/link";
import { auth } from "@/auth";
import { connectDB } from "@/lib/db";

import { logoutAction } from "@/app/actions/auth.actions";
import User from "@/models/User";

export default async function UserMenu() {
  const session = await auth();
  await connectDB();
  const u = await User.findById(session?.user?.id).select("fullName profilePicture").lean();
  const name = (u?.fullName as string) ?? "User";
  const pic = (u?.profilePicture as string) ?? "";

  return (
    <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar avatar-placeholder">
        {pic ? (
          <Image src={pic} alt="" width={36} height={36} className="rounded-full object-cover" />
        ) : (
          <div className="bg-primary text-primary-content w-9 rounded-full">
            <span>{name[0]?.toUpperCase()}</span>
          </div>
        )}
      </div>
      <ul tabIndex={0} className="menu dropdown-content bg-base-100 rounded-box shadow w-48 mt-2 z-10">
        <li className="menu-title">{name}</li>
        <li><Link href="/dashboard/profile">My Profile</Link></li>
        <li>
          <form action={logoutAction}>
            <button type="submit" className="w-full text-left">Logout</button>
          </form>
        </li>
      </ul>
    </div>
  );
}