
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

type Profile = {
  fullName: string;
  username: string;
  email: string;
  profilePicture: string;
  createdAt: string;
};

type Msg = { type: "success" | "error"; text: string } | null;

const errText = (d: { error?: string; errors?: { message: string }[] }) =>
  d.error ?? d.errors?.[0]?.message ?? "কিছু ভুল হয়েছে";

export default function ProfilePage() {
  const fileRef = useRef<HTMLInputElement>(null);

  const [p, setP] = useState<Profile | null>(null);
  const [name, setName] = useState("");
  const [msg, setMsg] = useState<Msg>(null);
  const [busy, setBusy] = useState(false);

  const [pw, setPw] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [pwMsg, setPwMsg] = useState<Msg>(null);
  const [pwBusy, setPwBusy] = useState(false);

  useEffect(() => {
    (async () => {
      const res = await fetch("/api/profile");
      if (!res.ok) return;
      const { profile } = await res.json();
      setP(profile);
      setName(profile.fullName);
    })();
  }, []);

  async function patchProfile(body: object, okText: string) {
    setBusy(true);
    setMsg(null);

    const res = await fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const d = await res.json();
    setBusy(false);

    if (!res.ok) return setMsg({ type: "error", text: errText(d) });

    setP(d.profile);
    setMsg({ type: "success", text: okText });
  }

  async function onPick(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setBusy(true);
    setMsg(null);

    const fd = new FormData();
    fd.append("image", file);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: fd,
    });

    const d = await res.json();
    setBusy(false);

    if (!res.ok) return setMsg({ type: "error", text: errText(d) });

    patchProfile({ profilePicture: d.url }, "ছবি আপডেট হয়েছে");
  }

  async function changePw(e: React.FormEvent) {
    e.preventDefault();

    setPwBusy(true);
    setPwMsg(null);

    const res = await fetch("/api/profile/password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pw),
    });

    const d = await res.json();
    setPwBusy(false);

    if (!res.ok) return setPwMsg({ type: "error", text: errText(d) });

    setPw({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });

    setPwMsg({ type: "success", text: "Password বদলানো হয়েছে" });
  }

  if (!p) {
    return (
      <div className="mx-auto max-w-3xl space-y-5">
        <div className="skeleton h-40 w-full rounded-2xl" />
        <div className="skeleton h-72 w-full rounded-2xl" />
      </div>
    );
  }

  const setPwField =
    (k: keyof typeof pw) => (e: React.ChangeEvent<HTMLInputElement>) =>
      setPw({ ...pw, [k]: e.target.value });

  return (
    <div className="mx-auto max-w-3xl space-y-7 pb-10">

      {/* Page heading */}
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">
          Account settings
        </h1>
        <p className="text-sm text-base-content/60">
          Manage your profile information and account security.
        </p>
      </div>

      {/* Profile section */}
      <section className="overflow-hidden rounded-2xl border border-base-300 bg-base-100">

        {/* Cover */}
        <div className="h-32 bg-base-200" />

        <div className="px-5 pb-6 sm:px-7">

          {/* Avatar and actions */}
          <div className="-mt-12 flex flex-wrap items-end justify-between gap-4">
            <div className="avatar">
              <div className="size-24 overflow-hidden rounded-full border-4 border-base-100 bg-base-200">
                {p.profilePicture ? (
                  <Image
                    src={p.profilePicture}
                    alt={p.fullName}
                    width={96}
                    height={96}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="grid h-full w-full place-items-center bg-primary text-3xl font-bold text-primary-content">
                    {p.fullName[0]?.toUpperCase()}
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-2 pb-1">
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                disabled={busy}
                className="btn btn-sm btn-outline rounded-lg"
              >
                {busy ? (
                  <span className="loading loading-spinner loading-xs" />
                ) : (
                  "Change photo"
                )}
              </button>

              {p.profilePicture && (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() =>
                    patchProfile(
                      { profilePicture: "" },
                      "ছবি সরানো হয়েছে"
                    )
                  }
                  className="btn btn-sm btn-ghost rounded-lg text-error"
                >
                  Remove
                </button>
              )}

              <input
                ref={fileRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                hidden
                onChange={onPick}
              />
            </div>
          </div>

          {/* User information */}
          <div className="mt-4 border-b border-base-300 pb-5">
            <h2 className="text-xl font-bold">{p.fullName}</h2>
            <p className="mt-1 text-sm text-base-content/60">
              @{p.username}
            </p>
            <p className="mt-2 text-xs text-base-content/50">
              Member since{" "}
              {new Date(p.createdAt).toLocaleDateString("en-GB")}
            </p>
          </div>

          {/* Personal information */}
          <div className="mt-5 space-y-4">
            <div>
              <h3 className="font-semibold">Personal information</h3>
              <p className="mt-1 text-sm text-base-content/60">
                Update your personal details here.
              </p>
            </div>

            <form
              className="grid gap-4 sm:grid-cols-2"
              onSubmit={(e) => {
                e.preventDefault();
                patchProfile({ fullName: name }, "নাম আপডেট হয়েছে");
              }}
            >
              <label className="form-control gap-2">
                <span className="text-sm font-medium">Full name</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="input input-bordered w-full rounded-lg"
                  placeholder="Your full name"
                  required
                  disabled={busy}
                />
              </label>

              <label className="form-control gap-2">
                <span className="text-sm font-medium">Email address</span>
                <input
                  value={p.email}
                  className="input input-bordered w-full rounded-lg bg-base-200/50"
                  disabled
                />
                <span className="text-xs text-base-content/50">
                  Email address cannot be changed.
                </span>
              </label>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={busy || name === p.fullName}
                  className="btn btn-primary btn-sm min-w-28 rounded-lg"
                >
                  {busy ? (
                    <span className="loading loading-spinner loading-xs" />
                  ) : (
                    "Save changes"
                  )}
                </button>
              </div>
            </form>

            {msg && (
              <div
                className={`alert rounded-lg py-3 text-sm ${
                  msg.type === "success"
                    ? "alert-success"
                    : "alert-error"
                }`}
              >
                {msg.text}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Password section */}
      <section className="rounded-2xl border border-base-300 bg-base-100 p-5 sm:p-7">

        <div className="mb-6 flex items-start gap-3">
          <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-base-200">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>

          <div>
            <h2 className="font-semibold">Password & security</h2>
            <p className="mt-1 text-sm text-base-content/60">
              Keep your account secure with a strong password.
            </p>
          </div>
        </div>

        <form onSubmit={changePw} className="space-y-4">

          <label className="form-control gap-2">
            <span className="text-sm font-medium">Current password</span>
            <input
              type="password"
              value={pw.currentPassword}
              onChange={setPwField("currentPassword")}
              placeholder="Enter current password"
              className="input input-bordered w-full rounded-lg"
              required
              disabled={pwBusy}
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="form-control gap-2">
              <span className="text-sm font-medium">New password</span>
              <input
                type="password"
                value={pw.newPassword}
                onChange={setPwField("newPassword")}
                placeholder="Minimum 8 characters"
                className="input input-bordered w-full rounded-lg"
                required
                disabled={pwBusy}
              />
            </label>

            <label className="form-control gap-2">
              <span className="text-sm font-medium">Confirm password</span>
              <input
                type="password"
                value={pw.confirmPassword}
                onChange={setPwField("confirmPassword")}
                placeholder="Re-enter new password"
                className="input input-bordered w-full rounded-lg"
                required
                disabled={pwBusy}
              />
            </label>
          </div>

          {pwMsg && (
            <div
              className={`alert rounded-lg py-3 text-sm ${
                pwMsg.type === "success"
                  ? "alert-success"
                  : "alert-error"
              }`}
            >
              {pwMsg.text}
            </div>
          )}

          <div className="border-t border-base-300 pt-4">
            <button
              type="submit"
              disabled={pwBusy}
              className="btn btn-primary btn-sm min-w-36 rounded-lg"
            >
              {pwBusy ? (
                <>
                  <span className="loading loading-spinner loading-xs" />
                  Updating...
                </>
              ) : (
                "Update password"
              )}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
