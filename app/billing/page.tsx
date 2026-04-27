"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import { plans } from "@/lib/plans";
import { getCurrentUser, type AuthUser } from "@/lib/authRepository";
import {
  getCurrentSubscription,
  getMonthlyVerificationCount,
  setCurrentPlan,
  type PlanId,
  type SubscriptionState,
} from "@/lib/subscription";

export default function BillingPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [user, setUser] = useState<AuthUser | null>(null);
  const [subscription, setSubscription] = useState<SubscriptionState | null>(null);
  const [monthlyUsage, setMonthlyUsage] = useState(0);

  useEffect(() => {
    let isMounted = true;

    async function loadBillingState() {
      try {
        const currentUser = await getCurrentUser();
        if (!isMounted) return;
        setUser(currentUser);

        if (!currentUser) return;

        const [nextSubscription, usage] = await Promise.all([
          getCurrentSubscription(currentUser.id),
          getMonthlyVerificationCount(currentUser.id),
        ]);

        if (!isMounted) return;
        setSubscription(nextSubscription);
        setMonthlyUsage(usage);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    void loadBillingState();

    return () => {
      isMounted = false;
    };
  }, []);

  async function handleUpgrade(planId: PlanId) {
    if (!user) {
      setMessage("Please log in to continue");
      return;
    }

    await setCurrentPlan(planId, user.id);
    const nextSubscription = await getCurrentSubscription(user.id);
    setSubscription(nextSubscription);
    setMessage(`Demo plan updated to ${planId}.`);
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 right-[-10rem] h-80 w-80 rounded-full bg-cyan-400/15 blur-3xl" />
      </div>

      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-16 pt-8 sm:px-8">
        <Navbar />

        <section className="space-y-2">
          <h1 className="font-[var(--font-heading)] text-3xl font-semibold sm:text-4xl">Billing</h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 sm:text-base">
            Subscription summary and monthly verification usage.
          </p>
        </section>

        {isLoading && (
          <section className="rounded-3xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-cyan-900/50 dark:bg-slate-900/70 dark:text-slate-300">
            Loading billing...
          </section>
        )}

        {!isLoading && !user && (
          <section className="rounded-3xl border border-amber-400/40 bg-amber-300/10 p-6">
            <p className="text-sm text-amber-800 dark:text-amber-100">Please log in to continue</p>
            <Link
              href="/login"
              className="mt-4 inline-flex rounded-full border border-cyan-500/40 bg-cyan-100 px-4 py-2 text-sm font-semibold text-cyan-800 transition hover:bg-cyan-200 dark:border-cyan-200/50 dark:bg-cyan-100/10 dark:text-cyan-100 dark:hover:bg-cyan-100/20"
            >
              Login
            </Link>
          </section>
        )}

        {!isLoading && user && subscription && (
          <section className="space-y-4">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-cyan-900/50 dark:bg-slate-900/70">
              <p className="text-sm text-slate-700 dark:text-slate-200">
                Current plan: <span className="font-semibold">{subscription.planId}</span>
              </p>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">
                Monthly QR usage:{" "}
                <span className="font-semibold">
                  {monthlyUsage}
                  {subscription.planId === "free" ? " / 3" : " / unlimited"}
                </span>
              </p>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">
                Billing status: <span className="font-semibold">Demo mode</span>
              </p>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">
                Subscription state: <span className="font-semibold">{subscription.status}</span>
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {plans.map((plan) => (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => void handleUpgrade(plan.id)}
                  className="rounded-3xl border border-cyan-500/30 bg-white p-5 text-left transition hover:bg-cyan-50 dark:border-cyan-300/30 dark:bg-slate-900/70 dark:hover:bg-cyan-900/20"
                >
                  <p className="text-lg font-semibold text-cyan-800 dark:text-cyan-100">{plan.name}</p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{plan.price}</p>
                  <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                    {subscription.planId === plan.id ? "Current plan" : "Upgrade (demo)"}
                  </p>
                </button>
              ))}
            </div>

            {message && (
              <p className="rounded-2xl border border-cyan-300/40 bg-cyan-100/40 px-4 py-3 text-sm text-cyan-800 dark:border-cyan-700/40 dark:bg-cyan-900/20 dark:text-cyan-100">
                {message}
              </p>
            )}
          </section>
        )}
      </main>
    </div>
  );
}
