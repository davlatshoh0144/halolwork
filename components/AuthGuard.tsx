"use client";

import Link from "next/link";
import { ReactNode, useEffect, useState } from "react";
import { getCurrentUser, type AuthUser } from "@/lib/authRepository";

export default function AuthGuard({ children }: { children: ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadUser() {
      const currentUser = await getCurrentUser();
      if (!isMounted) return;
      setUser(currentUser);
      setIsLoading(false);
    }

    void loadUser();

    return () => {
      isMounted = false;
    };
  }, []);

  if (isLoading) {
    return (
      <section className="rounded-3xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-cyan-900/50 dark:bg-slate-900/70 dark:text-slate-300">
        Checking authentication...
      </section>
    );
  }

  if (!user) {
    return (
      <section className="rounded-3xl border border-amber-400/40 bg-amber-300/10 p-6">
        <p className="text-sm text-amber-800 dark:text-amber-100">
          Please log in to continue
        </p>
        <Link
          href="/login"
          className="mt-4 inline-flex rounded-full border border-cyan-500/40 bg-cyan-100 px-4 py-2 text-sm font-semibold text-cyan-800 transition hover:bg-cyan-200 dark:border-cyan-200/50 dark:bg-cyan-100/10 dark:text-cyan-100 dark:hover:bg-cyan-100/20"
        >
          Login
        </Link>
      </section>
    );
  }

  return <>{children}</>;
}
