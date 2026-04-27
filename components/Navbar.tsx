"use client";

import Link from "next/link";
import Logo from "@/components/Logo";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import ThemeToggle from "@/components/ThemeToggle";
import { useLanguage } from "@/components/LanguageProvider";
import { useEffect, useState } from "react";
import {
  getCurrentUser,
  signOut,
  type AuthUser,
} from "@/lib/authRepository";
import { getRoleForUser } from "@/lib/roles";

type NavLabelKey =
  | "feed"
  | "workers"
  | "jobs"
  | "postJob"
  | "createVerification"
  | "pricing";

const navItems: Array<{ href: string; key?: NavLabelKey; label?: string }> = [
  { href: "/feed", key: "feed" },
  { href: "/workers", key: "workers" },
  { href: "/jobs", key: "jobs" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/billing", label: "Billing" },
  { href: "/settings", label: "Settings" },
  { href: "/post-job", key: "postJob" },
  { href: "/create-verification", key: "createVerification" },
  { href: "/pricing", key: "pricing" },
];

export default function Navbar() {
  const { t } = useLanguage();
  const [user, setUser] = useState<AuthUser | null>(null);
  const isAdmin = getRoleForUser(user) === "admin";

  useEffect(() => {
    let isMounted = true;

    async function loadCurrentUser() {
      const currentUser = await getCurrentUser();
      if (!isMounted) return;
      setUser(currentUser);
    }

    void loadCurrentUser();

    return () => {
      isMounted = false;
    };
  }, []);

  async function handleLogout() {
    await signOut();
    setUser(null);
  }

  return (
    <header className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link href="/" className="group inline-flex items-center gap-2.5">
          <Logo variant="icon" priority className="h-9 w-9 border-0" />
          <span className="font-[var(--font-heading)] text-lg font-bold tracking-normal text-slate-900 transition group-hover:text-cyan-700 dark:text-slate-100 dark:group-hover:text-cyan-100">
            HalolWork
          </span>
        </Link>

        <div className="flex flex-wrap items-center justify-end gap-2">
          <ThemeToggle />
          <LanguageSwitcher />
          {user ? (
            <>
              <span className="rounded-full border border-slate-300/80 bg-white/70 px-4 py-2 text-sm text-slate-700 dark:border-white/15 dark:bg-white/5 dark:text-slate-200">
                {user.email}
              </span>
              <button
                type="button"
                onClick={() => void handleLogout()}
                className="rounded-full border border-rose-400/40 bg-rose-100 px-5 py-2 text-sm font-medium text-rose-700 transition hover:bg-rose-200 dark:border-rose-300/40 dark:bg-rose-200/10 dark:text-rose-100"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="rounded-full border border-cyan-500/30 px-5 py-2 text-sm font-medium text-cyan-700 transition hover:bg-cyan-400/10 dark:border-cyan-300/40 dark:text-cyan-100"
            >
              Login
            </Link>
          )}
          <Link
            href="/demo"
            className="rounded-full border border-cyan-500/30 px-5 py-2 text-sm font-medium text-cyan-700 transition hover:bg-cyan-400/10 dark:border-cyan-300/40 dark:text-cyan-100"
          >
            {t("requestDemo")}
          </Link>
        </div>
      </div>

      <nav className="flex flex-wrap gap-2">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-full border border-slate-300/80 bg-white/70 px-4 py-2 text-sm text-slate-700 transition hover:border-cyan-500/50 hover:bg-cyan-400/10 hover:text-cyan-700 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-cyan-300/50 dark:hover:text-cyan-100"
          >
            {item.label ?? t(item.key as NavLabelKey)}
          </Link>
        ))}
        <Link
          href="/chat"
          className="rounded-full border border-slate-300/80 bg-white/70 px-4 py-2 text-sm text-slate-700 transition hover:border-cyan-500/50 hover:bg-cyan-400/10 hover:text-cyan-700 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-cyan-300/50 dark:hover:text-cyan-100"
        >
          Chat
        </Link>
        {isAdmin && (
          <Link
            href="/admin"
            className="rounded-full border border-slate-300/80 bg-white/70 px-4 py-2 text-sm text-slate-700 transition hover:border-cyan-500/50 hover:bg-cyan-400/10 hover:text-cyan-700 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-cyan-300/50 dark:hover:text-cyan-100"
          >
            Admin
          </Link>
        )}
      </nav>
    </header>
  );
}
