"use client";

import Navbar from "@/components/Navbar";
import Link from "next/link";
import { plans } from "@/lib/plans";
import {
  getCurrentSubscription,
  setCurrentPlan,
  type PlanId,
  type SubscriptionStatus,
} from "@/lib/subscription";
import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { getCurrentUser, type AuthUser } from "@/lib/authRepository";

export default function PricingPage() {
  const { t } = useLanguage();
  const telegramBotUrl = "https://t.me/halolworkbot";
  const telegramMiniAppUrl = "https://t.me/halolworkbot";
  const [currentPlan, setPlanState] = useState<PlanId>("free");
  const [subscriptionStatus, setSubscriptionStatus] = useState<SubscriptionStatus>("demo");
  const [user, setUser] = useState<AuthUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadUserAndPlan() {
      try {
        const currentUser = await getCurrentUser();
        if (!isMounted) return;
        setUser(currentUser);

        const subscription = await getCurrentSubscription(currentUser?.id);
        if (!isMounted) return;
        setPlanState(subscription.planId);
        setSubscriptionStatus(subscription.status);
      } finally {
        if (isMounted) {
          setAuthLoading(false);
        }
      }
    }

    void loadUserAndPlan();

    return () => {
      isMounted = false;
    };
  }, []);

  async function handleChoosePlan(planId: PlanId) {
    if (!user) {
      setMessage("Please log in to continue");
      return;
    }

    await setCurrentPlan(planId, user.id);
    const subscription = await getCurrentSubscription(user.id);
    setPlanState(subscription.planId);
    setSubscriptionStatus(subscription.status);
    setMessage("");
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 right-[-12rem] h-80 w-80 rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="absolute left-[-8rem] top-1/2 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl" />
      </div>

      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-16 pt-8 sm:px-8">
        <Navbar />

        <section className="space-y-2">
          <h1 className="font-[var(--font-heading)] text-3xl font-semibold sm:text-4xl">
            {t("pricingTitle")}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 sm:text-base">
            {t("pricingSubtitle")}
          </p>
          <p className="text-xs text-cyan-700 dark:text-cyan-200">
            Billing status: {subscriptionStatus}
          </p>
          <div className="pt-2 flex flex-wrap gap-2">
            <a
              href={telegramBotUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex rounded-full border border-emerald-500/40 bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-200 dark:border-emerald-300/40 dark:bg-emerald-300/10 dark:text-emerald-100 dark:hover:bg-emerald-300/20"
            >
              Open in Telegram
            </a>
            <a
              href={telegramMiniAppUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex rounded-full border border-cyan-500/40 bg-cyan-100 px-4 py-2 text-sm font-semibold text-cyan-800 transition hover:bg-cyan-200 dark:border-cyan-200/50 dark:bg-cyan-100/10 dark:text-cyan-100 dark:hover:bg-cyan-100/20"
            >
              Launch Telegram Mini App
            </a>
          </div>
        </section>

        {!authLoading && !user && (
          <section className="rounded-3xl border border-amber-400/40 bg-amber-300/10 p-5">
            <p className="text-sm text-amber-800 dark:text-amber-100">Please log in to continue</p>
            <Link
              href="/login"
              className="mt-3 inline-flex rounded-full border border-cyan-500/40 bg-cyan-100 px-4 py-2 text-sm font-semibold text-cyan-800 transition hover:bg-cyan-200 dark:border-cyan-200/50 dark:bg-cyan-100/10 dark:text-cyan-100 dark:hover:bg-cyan-100/20"
            >
              Login
            </Link>
          </section>
        )}

        {message && (
          <p className="rounded-2xl border border-amber-400/40 bg-amber-300/10 px-4 py-3 text-sm text-amber-700 dark:text-amber-200">
            {message}
          </p>
        )}

        <section className="grid gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.id}
              className={`rounded-3xl border bg-white p-6 shadow-[0_20px_80px_-30px_rgba(34,211,238,0.35)] dark:bg-slate-900/70 dark:shadow-[0_20px_80px_-30px_rgba(34,211,238,0.45)] ${
                plan.id === "pro"
                  ? "border-cyan-500/40 dark:border-cyan-900/60"
                  : "border-slate-200 dark:border-cyan-900/50"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-[var(--font-heading)] text-2xl font-semibold text-cyan-800 dark:text-cyan-100">
                  {plan.id === "free"
                    ? t("planFreeName")
                    : plan.id === "pro"
                      ? t("planProName")
                      : t("planBusinessName")}
                </h2>
                {plan.id === "pro" && (
                  <span className="rounded-full border border-cyan-500/40 bg-cyan-100 px-3 py-1 text-xs font-semibold text-cyan-700 dark:border-cyan-300/40 dark:bg-cyan-400/10 dark:text-cyan-200">
                    {t("pricingPopular")}
                  </span>
                )}
              </div>
              <p className="mt-4 text-2xl font-bold text-slate-900 dark:text-slate-100">{plan.price}</p>
              <ul className="mt-6 space-y-2">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 dark:border-cyan-900/60 dark:bg-slate-900 dark:text-slate-200"
                  >
                    {feature === "Create profile"
                      ? t("planFeatureCreateProfile")
                      : feature === "View jobs"
                        ? t("planFeatureViewJobs")
                        : feature === "3 QR verifications per month"
                          ? t("planFeatureThreeQr")
                          : feature === "Unlimited posts"
                            ? t("planFeatureUnlimitedPosts")
                            : feature === "Unlimited QR verifications"
                              ? t("planFeatureUnlimitedQr")
                              : feature === "Higher visibility"
                                ? t("planFeatureHigherVisibility")
                                : feature === "Trust badge"
                                  ? t("planFeatureTrustBadge")
                                  : feature === "For teams/agencies"
                                    ? t("planFeatureForTeams")
                                    : feature === "Multiple workers"
                                      ? t("planFeatureMultipleWorkers")
                                      : feature === "Advanced analytics"
                                        ? t("planFeatureAdvancedAnalytics")
                                        : feature === "Priority verification"
                                          ? t("planFeaturePriorityVerification")
                                          : feature}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => void handleChoosePlan(plan.id)}
                disabled={authLoading}
                className="mt-6 w-full rounded-full border border-cyan-500/40 bg-cyan-400/15 px-4 py-2.5 text-sm font-semibold text-cyan-800 transition hover:bg-cyan-400/25 dark:border-cyan-300/40 dark:text-cyan-100 dark:hover:bg-cyan-400/20"
              >
                {t("pricingChoosePlan")}
              </button>
              {currentPlan === plan.id && (
                <p className="mt-3 rounded-full border border-emerald-300/40 bg-emerald-400/10 px-3 py-1 text-center text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  {t("pricingCurrentPlan")}
                </p>
              )}
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
