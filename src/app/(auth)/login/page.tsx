"use client";

import { useActionState } from "react";
import Link from "next/link";
import { loginAction } from "@/app/actions/auth.actions";

export default function LoginPage() {
  const [error, action, pending] = useActionState(loginAction, undefined);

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
            Your personal space for thoughts and notes.
          </p>
        </div>

        {/* Login Card */}
        <form
          action={action}
          className="card bg-base-100 shadow-xl border border-base-300/50 rounded-3xl p-6 sm:p-8 space-y-5"
        >
          <div>
            <h2 className="text-2xl font-bold">Welcome Back!</h2>
            <p className="text-sm text-base-content/60 mt-1">
              Login to continue to your account.
            </p>
          </div>

          {/* Username / Email */}
          <div className="space-y-2">
            <label htmlFor="identifier" className="text-sm font-semibold">
              Username or Email
            </label>

            <input
              id="identifier"
              name="identifier"
              type="text"
              placeholder="Enter username or email"
              autoComplete="username"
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
              placeholder="Enter your password"
              autoComplete="current-password"
              className="input input-bordered w-full h-12 rounded-xl focus:outline-primary"
              required
            />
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

          {/* Login Button */}
          <button
            type="submit"
            disabled={pending}
            className="btn btn-primary w-full h-12 min-h-12 rounded-xl text-base font-semibold shadow-md"
          >
            {pending ? (
              <>
                <span className="loading loading-spinner loading-sm"></span>
                Logging in...
              </>
            ) : (
              "Login to MyDiaries"
            )}
          </button>

          {/* Register */}
          <div className="text-center text-sm pt-2">
            <span className="text-base-content/60">
              `Don't have an account?``
            </span>{" "}
            <Link
              href="/register"
              className="text-primary font-semibold hover:underline"
            >
              Create Account
            </Link>
          </div>
        </form>

        {/* Footer */}
        <p className="text-center text-xs text-base-content/40 mt-6">
          © {new Date().getFullYear()} MyDiaries. All rights reserved.
        </p>

      </div>
    </main>
  );
}