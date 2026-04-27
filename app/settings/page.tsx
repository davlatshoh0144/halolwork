"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import ThemeToggle from "@/components/ThemeToggle";
import { getCurrentUser, signOut, type AuthUser } from "@/lib/authRepository";
import { getCurrentSubscription, type SubscriptionState } from "@/lib/subscription";
import { initializeTelegramMiniAppUser, type TelegramMiniAppUser } from "@/lib/telegram";

export default function SettingsPage() {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [subscription, setSubscription] = useState<SubscriptionState | null>(null);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [telegramUser, setTelegramUser] = useState<TelegramMiniAppUser | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadSettingsState() {
      try {
        const currentUser = await getCurrentUser();
        if (!isMounted) return;
        setUser(currentUser);
        setTelegramUser(initializeTelegramMiniAppUser());

        const currentSubscription = await getCurrentSubscription(currentUser?.id);
        if (!isMounted) return;
        setSubscription(currentSubscription);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    void loadSettingsState();

    return () => {
      isMounted = false;
    };
  }, []);

  async function handleLogout() {
    await signOut();
    setUser(null);
    router.push("/login");
  }

  function handleClearLocalDemoData() {
    if (typeof window === "undefined") return;

    const keysToRemove: string[] = [];
    for (let index = 0; index < window.localStorage.length; index += 1) {
      const key = window.localStorage.key(index);
      if (!key) continue;
      if (key.startsWith("halolwork")) {
        keysToRemove.push(key);
      }
    }

    keysToRemove.forEach((key) => window.localStorage.removeItem(key));
    setMessage("Local demo data cleared.");
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 right-[-10rem] h-80 w-80 rounded-full bg-cyan-400/15 blur-3xl" />
      </div>

      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-16 pt-8 sm:px-8">
        <Navbar />

        <section className="space-y-2">
          <h1 className="font-[var(--font-heading)] text-3xl font-semibold sm:text-4xl">Settings</h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 sm:text-base">
            Manage your account and app preferences.
          </p>
        </section>

        {isLoading && (
          <section className="rounded-3xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-cyan-900/50 dark:bg-slate-900/70 dark:text-slate-300">
            Loading settings...
          </section>
        )}

        {!isLoading && (
          <section className="grid gap-4 md:grid-cols-2">
            <article className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-cyan-900/50 dark:bg-slate-900/70">
              <h2 className="text-lg font-semibold">Account</h2>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">
                {user ? `Email: ${user.email}` : "Not logged in"}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {user ? (
                  <button
                    type="button"
                    onClick={() => void handleLogout()}
                    className="rounded-full border border-rose-400/40 bg-rose-100 px-4 py-2 text-sm font-semibold text-rose-700 transition hover:bg-rose-200 dark:border-rose-300/40 dark:bg-rose-200/10 dark:text-rose-100"
                  >
                    Logout
                  </button>
                ) : (
                  <Link
                    href="/login"
                    className="rounded-full border border-cyan-500/40 bg-cyan-100 px-4 py-2 text-sm font-semibold text-cyan-800 transition hover:bg-cyan-200 dark:border-cyan-200/50 dark:bg-cyan-100/10 dark:text-cyan-100"
                  >
                    Login
                  </Link>
                )}
              </div>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-cyan-900/50 dark:bg-slate-900/70">
              <h2 className="text-lg font-semibold">Language</h2>
              <div className="mt-3">
                <LanguageSwitcher />
              </div>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-cyan-900/50 dark:bg-slate-900/70">
              <h2 className="text-lg font-semibold">Theme</h2>
              <div className="mt-3">
                <ThemeToggle />
              </div>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-cyan-900/50 dark:bg-slate-900/70">
              <h2 className="text-lg font-semibold">Subscription</h2>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">
                Plan: {subscription?.planId ?? "free"}
              </p>
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">
                Status: {subscription?.status ?? "demo"}
              </p>
              <Link
                href="/billing"
                className="mt-3 inline-flex rounded-full border border-cyan-500/40 bg-cyan-100 px-4 py-2 text-sm font-semibold text-cyan-800 transition hover:bg-cyan-200 dark:border-cyan-200/50 dark:bg-cyan-100/10 dark:text-cyan-100 dark:hover:bg-cyan-100/20"
              >
                Open Billing
              </Link>
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href="https://t.me/halolworkbot"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex rounded-full border border-cyan-500/40 bg-cyan-100 px-4 py-2 text-sm font-semibold text-cyan-800 transition hover:bg-cyan-200 dark:border-cyan-200/50 dark:bg-cyan-100/10 dark:text-cyan-100 dark:hover:bg-cyan-100/20"
                >
                  Open in Telegram
                </a>
                <span className="inline-flex rounded-full border border-emerald-500/30 bg-emerald-100 px-3 py-2 text-xs font-semibold text-emerald-700 dark:border-emerald-300/40 dark:bg-emerald-300/10 dark:text-emerald-100">
                  {telegramUser ? "Telegram connected" : "Telegram not connected"}
                </span>
              </div>
              {telegramUser?.username && (
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  Connected account: @{telegramUser.username}
                </p>
              )}
            </article>

            <article className="rounded-3xl border border-rose-300/40 bg-rose-50 p-5 md:col-span-2 dark:border-rose-900/40 dark:bg-rose-900/10">
              <h2 className="text-lg font-semibold text-rose-800 dark:text-rose-100">Danger Zone</h2>
              <p className="mt-2 text-sm text-rose-700 dark:text-rose-200">
                This removes only HalolWork local demo data from your browser.
              </p>
              <button
                type="button"
                onClick={handleClearLocalDemoData}
                className="mt-3 rounded-full border border-rose-400/40 bg-rose-100 px-4 py-2 text-sm font-semibold text-rose-700 transition hover:bg-rose-200 dark:border-rose-300/40 dark:bg-rose-200/10 dark:text-rose-100"
              >
                Clear local demo data
              </button>
            </article>
          </section>
        )}

        {message && (
          <p className="rounded-2xl border border-cyan-300/40 bg-cyan-100/40 px-4 py-3 text-sm text-cyan-800 dark:border-cyan-700/40 dark:bg-cyan-900/20 dark:text-cyan-100">
            {message}
          </p>
        )}
      </main>
    </div>
  );
}
