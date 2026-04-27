"use client";

import Link from "next/link";
import { useState } from "react";
import Logo from "@/components/Logo";
import Navbar from "@/components/Navbar";
import { useLanguage } from "@/components/LanguageProvider";

export default function Home() {
  const { t } = useLanguage();
  const [showWalkthrough, setShowWalkthrough] = useState(false);
  const telegramBotUrl = "https://t.me/halolworkbot";
  const telegramMiniAppUrl = "https://t.me/halolworkbot";

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-36 right-[-12rem] h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="absolute -left-20 top-1/3 h-80 w-80 rounded-full bg-teal-400/15 blur-3xl" />
      </div>

      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-14 px-6 pb-16 pt-10 sm:px-10 lg:px-14">
        <Navbar />

        <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-8">
            <Logo variant="full" className="mx-auto lg:mx-0" priority />
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-100 px-4 py-2 text-sm font-medium text-cyan-800 dark:border-cyan-300/35 dark:bg-cyan-400/10 dark:text-cyan-200">
              {t("landingTagline")}
            </span>
            <div className="space-y-4">
              <h1 className="font-[var(--font-heading)] text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
                {t("landingHeadline")}
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-300">
                {t("landingDescription")}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/onboarding"
                className="rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-[#053020] transition hover:bg-emerald-300"
              >
                {t("getStarted")}
              </Link>
              <Link
                href="/create-verification"
                className="rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-[#042635] transition hover:bg-cyan-300"
              >
                {t("landingLaunchVerification")}
              </Link>
              <button
                type="button"
                onClick={() => setShowWalkthrough(true)}
                className="rounded-full border border-cyan-500/40 bg-cyan-50 px-6 py-3 text-sm font-semibold text-cyan-800 transition hover:bg-cyan-100 dark:border-cyan-300/40 dark:bg-white/5 dark:text-cyan-100 dark:hover:bg-cyan-400/10"
              >
                {t("landingWatchWalkthrough")}
              </button>
              <a
                href={telegramBotUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-emerald-500/40 bg-emerald-100 px-6 py-3 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-200 dark:border-emerald-300/40 dark:bg-emerald-300/10 dark:text-emerald-100 dark:hover:bg-emerald-300/20"
              >
                Open in Telegram
              </a>
              <a
                href={telegramMiniAppUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-cyan-500/40 bg-cyan-50 px-6 py-3 text-sm font-semibold text-cyan-800 transition hover:bg-cyan-100 dark:border-cyan-300/40 dark:bg-white/5 dark:text-cyan-100 dark:hover:bg-cyan-400/10"
              >
                Launch Telegram Mini App
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_20px_80px_-30px_rgba(34,211,238,0.35)] dark:border-cyan-900/50 dark:bg-slate-900/70 dark:shadow-[0_20px_80px_-30px_rgba(34,211,238,0.45)]">
            <div className="mb-5 flex items-center justify-between text-sm">
              <span className="font-semibold text-slate-900 dark:text-slate-100">{t("landingMarketplacePulse")}</span>
              <span className="rounded-full bg-cyan-100 px-3 py-1 font-medium text-cyan-700 dark:bg-cyan-400/20 dark:text-cyan-200">
                {t("landingLive")}
              </span>
            </div>
            <div className="space-y-3 text-sm">
              {[
                t("landingPulseItem1"),
                t("landingPulseItem2"),
                t("landingPulseItem3"),
                t("landingPulseItem4"),
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/5"
                >
                  <span className="text-slate-700 dark:text-slate-200">{item}</span>
                  <span className="h-2.5 w-2.5 rounded-full bg-teal-300" />
                </div>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center text-sm">
              <div className="rounded-2xl border border-slate-200 bg-white p-3 dark:border-cyan-900/40 dark:bg-slate-900/70">
                <p className="font-[var(--font-heading)] text-2xl font-semibold text-slate-950 dark:text-white">12k</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{t("landingWorkersStat")}</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-3 dark:border-cyan-900/40 dark:bg-slate-900/70">
                <p className="font-[var(--font-heading)] text-2xl font-semibold text-slate-950 dark:text-white">8.4k</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{t("landingJobsPostedStat")}</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-3 dark:border-cyan-900/40 dark:bg-slate-900/70">
                <p className="font-[var(--font-heading)] text-2xl font-semibold text-slate-950 dark:text-white">31k</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{t("landingQrVerificationsStat")}</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {showWalkthrough && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm dark:bg-[#020617]/75">
          <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl shadow-cyan-500/10 dark:border-cyan-900/50 dark:bg-slate-900/80 dark:text-slate-100">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-[var(--font-heading)] text-2xl font-semibold">
                {t("landingIn3Steps")}
              </h2>
              <button
                type="button"
                onClick={() => setShowWalkthrough(false)}
                className="rounded-full border border-slate-300 px-3 py-1 text-xs font-medium text-slate-700 transition hover:bg-slate-100 dark:border-white/20 dark:text-slate-200 dark:hover:bg-white/10"
              >
                {t("commonClose")}
              </button>
            </div>
            <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
              <p className="rounded-2xl border border-slate-200 bg-white p-3 dark:border-white/10 dark:bg-white/5">{t("landingStep1")}</p>
              <p className="rounded-2xl border border-slate-200 bg-white p-3 dark:border-white/10 dark:bg-white/5">{t("landingStep2")}</p>
              <p className="rounded-2xl border border-slate-200 bg-white p-3 dark:border-white/10 dark:bg-white/5">{t("landingStep3")}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
