"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Sign-in is not connected yet. Please contact your administrator.");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl shadow-slate-300/50 lg:min-h-[640px] lg:grid-cols-2">
        <section className="relative flex min-h-32 items-center overflow-hidden bg-slate-950 p-6 text-white lg:min-h-0 lg:flex-col lg:items-stretch lg:justify-between lg:p-12">
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 top-1/2 h-48 w-48 -translate-y-1/2 text-blue-300/20 lg:right-[-5rem] lg:h-[32rem] lg:w-[32rem]"
            fill="none"
            viewBox="0 0 320 380"
          >
            <path
              d="M160 16 293 67v105c0 91-50 160-133 191C77 332 27 263 27 172V67L160 16Z"
              fill="currentColor"
            />
            <path
              d="M160 48 263 88v83c0 70-39 127-103 157-64-30-103-87-103-157V88l103-40Z"
              stroke="white"
              strokeOpacity=".2"
              strokeWidth="3"
            />
            <path
              d="m112 187 33 33 66-70"
              stroke="white"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeOpacity=".25"
              strokeWidth="10"
            />
          </svg>
          <div
            aria-hidden="true"
            className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl"
          />

          <div className="relative z-10 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500">
              <svg
                aria-hidden="true"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.8}
                  d="M12 3 5 6v5c0 4.5 2.9 8.3 7 10 4.1-1.7 7-5.5 7-10V6l-7-3Z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.8}
                  d="m9 12 2 2 4-4"
                />
              </svg>
            </div>
            <span className="text-lg font-semibold tracking-wide">COD SHIELD</span>
          </div>

          <div className="relative z-10 hidden max-w-md lg:block">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
              Your workspace, protected
            </p>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight">
              A safer place to get things done.
            </h1>
            <p className="mt-5 text-base leading-7 text-slate-300">
              Sign in to access your workspace and continue where you left off.
            </p>
          </div>

          <p className="relative z-10 hidden text-sm text-slate-400 lg:block">
            Secure access for your team.
          </p>
        </section>

        <section className="flex items-center justify-center px-6 py-12 sm:px-12 lg:px-14">
          <div className="w-full max-w-sm">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight">Welcome back</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Enter your details to sign in to your account.
              </p>
            </div>

            <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Email address
                </label>
                <input
                  autoComplete="email"
                  className="block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  id="email"
                  name="email"
                  placeholder="yourname@.com"
                  required
                  type="email"
                />
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="text-sm font-medium text-slate-700"
                  >
                    Password
                  </label>
                  <button
                    className="text-sm font-medium text-blue-700 hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    onClick={() =>
                      setMessage("Password")
                    }
                    type="button"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <input
                    autoComplete="current-password"
                    className="block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 pr-16 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                    id="password"
                    name="password"
                    placeholder="Enter your password"
                    required
                    type={showPassword ? "text" : "password"}
                  />
                  <button
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute inset-y-0 right-0 px-4 text-sm font-medium text-slate-500 hover:text-slate-800 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-blue-600"
                    onClick={() => setShowPassword((visible) => !visible)}
                    type="button"
                  >
                    {showPassword ? "Hide" : "show"}
                  </button>
                </div>
              </div>

              <label className="flex items-center gap-2.5 text-sm text-slate-600">
                <input
                  className="h-4 w-4 rounded border-slate-300 accent-blue-600 focus:ring-blue-500"
                  name="remember"
                  type="checkbox"
                />
                Remember me
              </label>

              <button
                className="flex w-full justify-center rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                type="submit"
              >
                Sign in
              </button>

              {message && (
                <p
                  aria-live="polite"
                  className="rounded-lg bg-blue-50 px-4 py-3 text-sm text-blue-800"
                  role="status"
                >
                  {message}
                </p>
              )}
            </form>

            <div className="my-7 flex items-center gap-4">
              <div className="h-px flex-1 bg-slate-200" />
              <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Or continue with
              </span>
              <div className="h-px flex-1 bg-slate-200" />
            </div>

            <button
              className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              onClick={() => setMessage("Google sign-in is not configured yet.")}
              type="button"
            >
              <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09Z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09A6.05 6.05 0 0 1 5.49 12c0-.72.13-1.43.35-2.09V7.07H2.18A11 11 0 0 0 1 12c0 1.78.43 3.45 1.18 4.93l3.66-2.84Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z"
                />
              </svg>
              Continue with Google
            </button>

            <p className="mt-7 text-center text-sm text-slate-600">
              Don&apos;t have an account?
            </p>
            <Link
              className="mt-3 flex w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              href="/signup"
            >
              Create an account
            </Link>

            <p className="mt-8 text-center text-xs leading-5 text-slate-500">
              By signing in, you agree to your organization&apos;s security policies.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}