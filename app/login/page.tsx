"use client";

import Navbar from "@/components/Navbar";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn, signUp } from "@/lib/authRepository";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleAuth(action: "signin" | "signup") {
    if (!email.trim() || !password) {
      setErrorMessage("Email and password are required.");
      setMessage("");
      return;
    }

    setErrorMessage("");
    setMessage("");
    setIsLoading(true);

    try {
      if (action === "signin") {
        await signIn(email, password);
        setMessage("Logged in successfully.");
        router.push("/");
      } else {
        await signUp(email, password);
        setMessage("Sign up successful. You can now use the app.");
      }
    } catch (error) {
      const fallback = action === "signin" ? "Could not log in." : "Could not sign up.";
      setErrorMessage(error instanceof Error ? error.message : fallback);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 right-[-10rem] h-80 w-80 rounded-full bg-cyan-400/15 blur-3xl" />
      </div>

      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-16 pt-8 sm:px-8">
        <Navbar />

        <section className="space-y-2">
          <h1 className="font-[var(--font-heading)] text-3xl font-semibold sm:text-4xl">
            Login
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 sm:text-base">
            Sign in or create an account with email and password.
          </p>
        </section>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            void handleAuth("signin");
          }}
          className="max-w-xl rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_20px_80px_-30px_rgba(34,211,238,0.35)] dark:border-cyan-900/50 dark:bg-slate-900/70 dark:shadow-[0_20px_80px_-30px_rgba(34,211,238,0.45)]"
        >
          <div className="grid gap-4">
            <label className="flex flex-col gap-2 text-sm">
              <span className="text-slate-600 dark:text-slate-300">Email</span>
              <input
                required
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-300/70 focus:ring-2 focus:ring-cyan-300/30 dark:border-cyan-900/60 dark:bg-slate-900 dark:text-slate-100"
                placeholder="you@example.com"
              />
            </label>

            <label className="flex flex-col gap-2 text-sm">
              <span className="text-slate-600 dark:text-slate-300">Password</span>
              <input
                required
                minLength={6}
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-300/70 focus:ring-2 focus:ring-cyan-300/30 dark:border-cyan-900/60 dark:bg-slate-900 dark:text-slate-100"
                placeholder="Your password"
              />
            </label>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={isLoading}
              className="rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-[#042635] transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? "Please wait..." : "Login"}
            </button>
            <button
              type="button"
              disabled={isLoading}
              onClick={() => void handleAuth("signup")}
              className="rounded-full border border-cyan-500/40 bg-cyan-100 px-6 py-3 text-sm font-semibold text-cyan-800 transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:opacity-60 dark:border-cyan-200/50 dark:bg-cyan-100/10 dark:text-cyan-100 dark:hover:bg-cyan-100/20"
            >
              Signup
            </button>
          </div>

          {message && (
            <p className="mt-4 rounded-2xl border border-emerald-300/40 bg-emerald-500/15 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-100">
              {message}
            </p>
          )}

          {errorMessage && (
            <p className="mt-4 rounded-2xl border border-rose-300/40 bg-rose-500/15 px-4 py-3 text-sm text-rose-700 dark:text-rose-100">
              {errorMessage}
            </p>
          )}
        </form>
      </main>
    </div>
  );
}
