import { auth } from "@/auth";
import { logoutAction } from "@/app/actions/auth.actions";

export default async function UserMenu() {
  const session = await auth();
  const name = session?.user?.name ?? "User";

  return (
    <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar avatar-placeholder">
        <div className="bg-primary text-primary-content w-9 rounded-full">
          <span>{name[0]?.toUpperCase()}</span>
        </div>
      </div>
      <ul tabIndex={0} className="menu dropdown-content bg-base-100 rounded-box shadow w-48 mt-2 z-10">
        <li className="menu-title">{name}</li>
        <li>
          <form action={logoutAction}>
            <button type="submit" className="w-full text-left">Logout</button>
          </form>
        </li>
      </ul>
    </div>
  );
}