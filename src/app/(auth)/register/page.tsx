
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const body = Object.fromEntries(new FormData(e.currentTarget));

      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(
          data.error ??
            data.errors?.[0]?.message ??
            "Something went wrong"
        );
        return;
      }

      router.push("/login");
    } catch {
      setError("Unable to connect. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-[100svh] flex items-center justify-center bg-gradient-to-br from-base-200 via-base-100 to-primary/10 px-4 py-8">

      <div className="w-full max-w-md">

        {/* Brand */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary text-primary-content text-3xl font-bold shadow-lg mb-4">
            M
          </div>

          <h1 className="text-3xl font-bold tracking-tight">
            My<span className="text-primary">Diaries</span>
          </h1>

          <p className="text-base-content/60 mt-2 text-sm">
            Create your personal space for thoughts and notes.
          </p>
        </div>

        {/* Register Card */}
        <form
          onSubmit={onSubmit}
          className="card bg-base-100 shadow-xl border border-base-300/50 rounded-3xl p-6 sm:p-8 space-y-5"
        >
          <div>
            <h2 className="text-2xl font-bold">Create Account</h2>
            <p className="text-sm text-base-content/60 mt-1">
              Join MyDiaries and start your journey.
            </p>
          </div>

          {/* Full Name */}
          <div className="space-y-2">
            <label htmlFor="fullName" className="text-sm font-semibold">
              Full Name
            </label>

            <input
              id="fullName"
              name="fullName"
              type="text"
              placeholder="Enter your full name"
              autoComplete="name"
              className="input input-bordered w-full h-12 rounded-xl focus:outline-primary"
              required
            />
          </div>

          {/* Username */}
          <div className="space-y-2">
            <label htmlFor="username" className="text-sm font-semibold">
              Username
            </label>

            <input
              id="username"
              name="username"
              type="text"
              placeholder="Choose a username"
              autoComplete="username"
              className="input input-bordered w-full h-12 rounded-xl focus:outline-primary"
              required
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-semibold">
              Email Address
            </label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              autoComplete="email"
              className="input input-bordered w-full h-12 rounded-xl focus:outline-primary"
              required
            />
          </div>

          {/* Password */}
          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-semibold">
              Password
            </label>

            <input
              id="password"
              name="password"
              type="password"
              placeholder="Minimum 8 characters"
              autoComplete="new-password"
              minLength={8}
              className="input input-bordered w-full h-12 rounded-xl focus:outline-primary"
              required
            />
          </div>

          {/* Confirm Password */}
          <div className="space-y-2">
            <label htmlFor="confirmPassword" className="text-sm font-semibold">
              Confirm Password
            </label>

            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              placeholder="Re-enter your password"
              autoComplete="new-password"
              minLength={8}
              className="input input-bordered w-full h-12 rounded-xl focus:outline-primary"
              required
            />
          </div>

          {/* WhatsApp */}
          <div className="space-y-2">
            <label htmlFor="whatsappNumber" className="text-sm font-semibold">
              WhatsApp Number
              <span className="text-base-content/40 font-normal ml-2">
                (Optional)
              </span>
            </label>

            <input
              id="whatsappNumber"
              name="whatsappNumber"
              type="tel"
              placeholder="8801XXXXXXXXX"
              autoComplete="tel"
              inputMode="tel"
              className="input input-bordered w-full h-12 rounded-xl focus:outline-primary"
            />

            <p className="text-xs text-base-content/50">
              Use international format without + or spaces.
            </p>
          </div>

          {/* Error */}
          {error && (
            <div
              role="alert"
              aria-live="polite"
              className="text-error text-sm bg-error/10 border border-error/20 rounded-xl px-4 py-3"
            >
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary w-full h-12 min-h-12 rounded-xl text-base font-semibold shadow-md"
          >
            {loading ? (
              <>
                <span className="loading loading-spinner loading-sm"></span>
                Creating Account...
              </>
            ) : (
              "Create My Account"
            )}
          </button>

          {/* Login Link */}
          <div className="text-center text-sm pt-2">
            <span className="text-base-content/60">
              Already have an account?
            </span>{" "}
            <Link
              href="/login"
              className="text-primary font-semibold hover:underline"
            >
              Login
            </Link>
          </div>
        </form>

        {/* Footer */}
        <p className="text-center text-xs text-base-content/40 mt-6">
          © 2026 MyDiaries. All rights reserved.
        </p>

      </div>
    </main>
  );
}
