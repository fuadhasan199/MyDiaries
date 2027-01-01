
"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { loginAction, requestOtpAction } from "@/app/actions/auth.actions";

export default function LoginPage() {
  const [step, setStep] = useState<"creds" | "otp">("creds");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [masked, setMasked] = useState("");
  const [error, setError] = useState("");
  const [pending, start] = useTransition();

  const sendOtp = () =>
    start(async () => {
      setError("");
      const res = await requestOtpAction(identifier, password);

      if ("error" in res) return setError(res.error as string);

      setMasked(res.email as string);
      setStep("otp");
    });

  const verify = () =>
    start(async () => {
      setError("");
      const err = await loginAction(identifier, otp);
      if (err) setError(err);
    });

  return (
    <main className="min-h-screen flex items-center justify-center bg-base-200/60 px-4 py-10">
      <div className="w-full max-w-md">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            step === "creds" ? sendOtp() : verify();
          }}
          className="rounded-2xl border border-base-300 bg-base-100 p-7 shadow-xl sm:p-9"
        >
          {/* Header */}
          <div className="mb-8">
            <Link href="/" className="text-xl font-bold tracking-tight">
              My<span className="text-primary">Diaries</span>
            </Link>

            <div className="mt-8 space-y-2">
              <h1 className="text-3xl font-bold tracking-tight">
                {step === "creds" ? "Welcome back" : "Verify your identity"}
              </h1>

              <p className="text-sm leading-6 text-base-content/60">
                {step === "creds"
                  ? "Sign in to continue to your personal diary."
                  : `We've sent a 6-digit verification code to ${masked}`}
              </p>
            </div>
          </div>

          {/* Credentials */}
          {step === "creds" ? (
            <div className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-medium" htmlFor="identifier">
                  Username or Email
                </label>
                <input
                  id="identifier"
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="Enter your username or email"
                  className="input input-bordered h-12 w-full rounded-lg"
                  required
                  disabled={pending}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium" htmlFor="password">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="input input-bordered h-12 w-full rounded-lg"
                  required
                  disabled={pending}
                />
              </div>
            </div>
          ) : (
            /* OTP */
            <div className="space-y-3">
              <label className="text-sm font-medium" htmlFor="otp">
                Verification code
              </label>

              <input
                id="otp"
                type="text"
                value={otp}
                onChange={(e) =>
                  setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                }
                placeholder="000000"
                inputMode="numeric"
                autoComplete="one-time-code"
                autoFocus
                className="input input-bordered h-14 w-full rounded-lg text-center text-2xl font-semibold tracking-[0.5em]"
                required
                disabled={pending}
              />

              <p className="text-xs text-base-content/50">
                Enter the 6-digit code sent to your email address.
              </p>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="mt-5 rounded-lg border border-error/20 bg-error/5 px-4 py-3">
              <p className="text-sm text-error">{error}</p>
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={pending || (step === "otp" && otp.length !== 6)}
            className="btn btn-primary mt-7 h-12 w-full rounded-lg text-sm font-semibold"
          >
            {pending ? (
              <>
                <span className="loading loading-spinner loading-sm" />
                Please wait...
              </>
            ) : step === "creds" ? (
              "Send verification code"
            ) : (
              "Verify & Login"
            )}
          </button>

          {/* Back */}
          {step === "otp" && (
            <button
              type="button"
              disabled={pending}
              onClick={() => {
                setStep("creds");
                setOtp("");
                setError("");
              }}
              className="btn btn-ghost mt-2 h-11 w-full rounded-lg"
            >
              ← Back to login
            </button>
          )}

          {/* Footer */}
          <div className="mt-7 border-t border-base-300 pt-5 text-center">
            <p className="text-sm text-base-content/60">
              Don't have an account?{" "}
              <Link
                href="/register"
                className="font-semibold text-primary hover:underline"
              >
                Create account
              </Link>
            </p>
          </div>
        </form>

        <p className="mt-6 text-center text-xs text-base-content/40">
          © {new Date().getFullYear()} MyDiaries. All rights reserved.
        </p>
      </div>
    </main>
  );
}
